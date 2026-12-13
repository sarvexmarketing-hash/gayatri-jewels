#!/usr/bin/env python3
"""
Local web server for the saved web.giva.co site snapshot.
Serves web.giva.co/ at /, maps saved third-party host folders under /__host/<host>/,
rewrites HTML/CSS references to load completely from localhost, and mocks cart/API endpoints.
"""

import argparse
import base64
import html as html_lib
import http.server
import json
import mimetypes
import os
import re
import socketserver
import threading
import urllib.parse

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
MAIN_SITE_DIR = os.path.join(ROOT_DIR, "web.giva.co")

# Register common web MIME types explicitly
EXTRA_MIME_TYPES = {
    ".webp": "image/webp",
    ".avif": "image/avif",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".ttf": "font/ttf",
    ".eot": "application/vnd.ms-fontobject",
    ".svg": "image/svg+xml",
    ".mjs": "application/javascript; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".ico": "image/x-icon",
}
for ext, mime in EXTRA_MIME_TYPES.items():
    mimetypes.add_type(mime, ext)

# 1x1 transparent PNG for missing lazy/mega-menu images in snapshot
TRANSPARENT_PNG = base64.b64decode(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="
)
TRANSPARENT_SVG = b'<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"></svg>'
IMAGE_EXTS = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif", ".ico"}

BRAND_LOGO_SVG = b'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 212 48" width="212" height="48" role="img" aria-label="Gayathri Jewels">
  <defs>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#8a5a05"/>
      <stop offset="45%" stop-color="#e5be53"/>
      <stop offset="100%" stop-color="#a6740a"/>
    </linearGradient>
  </defs>
  <g transform="translate(2, 5)">
    <polygon points="18,1 34,14 18,37 2,14" fill="#fff7e2" stroke="url(#goldGrad)" stroke-width="2.6" stroke-linejoin="round"/>
    <polyline points="2,14 34,14" fill="none" stroke="#8a5a05" stroke-width="1.6"/>
    <polygon points="18,6 26,14 18,30 10,14" fill="#5c101b"/>
    <circle cx="18" cy="14" r="3" fill="#f5d77f"/>
  </g>
  <text x="44" y="26" font-family="Georgia, 'Times New Roman', serif" font-size="24.5" font-weight="700" letter-spacing="2" fill="#4d0d16">GAYATHRI</text>
  <text x="46" y="42" font-family="'Figtree', 'Helvetica Neue', Arial, sans-serif" font-size="12" font-weight="800" letter-spacing="7.2" fill="#8a5a05">JEWELS</text>
</svg>'''

BRAND_FAVICON_SVG = b'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="16" fill="#5c101b"/>
  <rect x="4" y="4" width="56" height="56" rx="12" fill="none" stroke="#e5be53" stroke-width="2.5"/>
  <text x="32" y="43" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="34" font-weight="700" fill="#f5d77f">G</text>
</svg>'''

WORLD_OF_GAYATHRI_SVG = b'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 190" preserveAspectRatio="xMidYMid meet" role="img" aria-label="The World of Gayathri">
  <rect width="1440" height="190" fill="#fcf8f0"/>
  <line x1="220" y1="92" x2="430" y2="92" stroke="#c8962e" stroke-width="1.5" opacity="0.65"/>
  <polygon points="445,92 453,84 461,92 453,100" fill="#c8962e"/>
  <line x1="980" y1="92" x2="1220" y2="92" stroke="#c8962e" stroke-width="1.5" opacity="0.65"/>
  <polygon points="964,92 972,84 980,92 972,100" fill="#c8962e"/>
  <text x="720" y="102" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="48" font-weight="700" letter-spacing="1.5" fill="#5c101b">The World of Gayathri</text>
  <text x="720" y="140" text-anchor="middle" font-family="'Figtree', 'Helvetica Neue', Arial, sans-serif" font-size="14" font-weight="700" letter-spacing="4.5" fill="#9c6b08">1 GRAM GOLD &#x2022; TEMPLE &#x2022; BRIDAL COLLECTIONS</text>
</svg>'''

GAYATHRI_GIFTCARDS_SVG = b'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 460" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Gayathri 1 Gram Gold Gift Cards">
  <defs>
    <linearGradient id="bgMaroon" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#3d0911"/>
      <stop offset="55%" stop-color="#6e1522"/>
      <stop offset="100%" stop-color="#4d0d16"/>
    </linearGradient>
    <linearGradient id="cardGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#c8962e"/>
      <stop offset="50%" stop-color="#f3d98b"/>
      <stop offset="100%" stop-color="#a67c3f"/>
    </linearGradient>
    <linearGradient id="cardSilk" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fff9ec"/>
      <stop offset="100%" stop-color="#ecdcc0"/>
    </linearGradient>
  </defs>
  <rect x="24" y="16" width="1392" height="428" rx="28" fill="url(#bgMaroon)" stroke="#e5be53" stroke-width="2"/>
  <g transform="translate(110, 155) rotate(-3)">
    <rect width="340" height="205" rx="18" fill="url(#cardSilk)" stroke="#c8962e" stroke-width="2"/>
    <text x="170" y="76" text-anchor="middle" font-family="'Figtree', Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="3" fill="#5c101b">GAYATHRI</text>
    <text x="170" y="114" text-anchor="middle" font-family="Georgia, serif" font-size="26" font-weight="700" fill="#3d0911">GIFT CARD</text>
    <text x="170" y="156" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="22" fill="#8f6209">Bridal Edition</text>
  </g>
  <g transform="translate(340, 72) rotate(11)">
    <rect width="360" height="215" rx="18" fill="url(#cardGold)" stroke="#fff7e2" stroke-width="2"/>
    <text x="180" y="78" text-anchor="middle" font-family="'Figtree', Arial, sans-serif" font-size="24" font-weight="800" letter-spacing="3.5" fill="#2d080f">GAYATHRI</text>
    <text x="180" y="118" text-anchor="middle" font-family="Georgia, serif" font-size="28" font-weight="700" fill="#3d0911">GIFT CARD</text>
    <text x="180" y="162" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="24" fill="#4d0d16">1 Gram Gold</text>
  </g>
  <text x="860" y="145" font-family="'Figtree', Arial, sans-serif" font-size="30" font-weight="500" fill="#fbe7b2">Uncertain Gifting?</text>
  <text x="860" y="190" font-family="'Figtree', Arial, sans-serif" font-size="30" font-weight="500" fill="#fbe7b2">Go certain with</text>
  <text x="860" y="268" font-family="Georgia, serif" font-size="56" font-weight="700" letter-spacing="2" fill="#ffffff">GIFT CARDS</text>
  <rect x="860" y="302" width="236" height="58" rx="29" fill="#f5d77f"/>
  <text x="978" y="339" text-anchor="middle" font-family="'Figtree', Arial, sans-serif" font-size="22" font-weight="700" fill="#3d0911">Explore now</text>
</svg>'''

CUSTOM_UI_STYLE = """<style id="gayathri-custom-ui">
  :root {
    --gj-maroon: #5c101b;
    --gj-maroon-dark: #3d0911;
    --gj-gold: #c8962e;
    --gj-gold-bright: #e5be53;
    --gj-gold-deep: #8f6209;
    --gj-ivory: #fcf8f0;
    --gj-sandal: #f5ebd9;
    --gj-border: rgba(200, 150, 46, 0.34);
  }

  html, body {
    max-width: 100% !important;
    overflow-x: hidden !important;
  }

  body {
    background-color: var(--gj-ivory) !important;
    color: #2b1812;
  }

  body > *,
  .shopify-section,
  .utility-bar,
  .utility-bar__grid,
  .announcement-bar,
  .header-wrapper,
  header.header,
  main#MainContent {
    min-width: 0 !important;
    max-width: 100% !important;
    box-sizing: border-box;
  }

  img, video {
    max-width: 100%;
  }

  /* Traditional serif display headings in deep temple maroon */
  main h1, main h2, main .title, main .rich-text__heading {
    font-family: Georgia, "Times New Roman", serif !important;
    letter-spacing: 0.02em;
    color: var(--gj-maroon);
  }

  /* Soft champagne-gold announcement bar matching the clean homepage top strip */
  .announcement-bar-section,
  .announcement-bar,
  .utility-bar {
    background: linear-gradient(90deg, #f3e2be 0%, #ead09b 50%, #f3e2be 100%) !important;
    color: #3d0911 !important;
    border-bottom: 1px solid rgba(184, 134, 11, 0.35);
  }
  .announcement-bar__message,
  .announcement-bar__message span,
  .announcement-bar__link {
    color: #3d0911 !important;
    font-weight: 600;
    letter-spacing: 0.02em;
  }

  /* Clean ivory sticky header with 22K gold hairline */
  .header-wrapper {
    background: rgba(255, 253, 249, 0.96) !important;
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--gj-border) !important;
  }
  .header__menu-item,
  .header__icon,
  .header_pincode_box_subhead {
    color: #2b1812 !important;
  }
  .header__menu-item:hover {
    color: var(--gj-maroon) !important;
  }
  .header__heading-link {
    display: inline-flex !important;
    align-items: center;
    padding: 4px 0 !important;
  }
  .header__heading-logo-wrapper,
  .header__heading-logo {
    width: 215px !important;
    max-width: 215px !important;
    height: auto !important;
  }
  @media (min-width: 990px) {
    .header--middle-left:not(.header--has-menu),
    .header--top-left {
      grid-template-columns: auto auto minmax(200px, 1fr) auto !important;
      column-gap: 1.6rem !important;
    }
    .header__heading,
    .header__heading-link {
      width: auto !important;
      min-width: max-content !important;
      margin-left: 0 !important;
    }
    .header_pincode_box {
      margin: 0 !important;
    }
  }
  @media (max-width: 749px) {
    .announcement-bar__message {
      font-size: 1.2rem !important;
      line-height: 1.4 !important;
      padding: 6px 12px !important;
      white-space: normal !important;
    }
    header.header {
      padding: 8px 14px 6px !important;
      grid-template-columns: 32px auto 1fr !important;
      gap: 6px 8px !important;
    }
    .header__icon,
    .header__icon--cart .icon,
    .header__icon .icon {
      width: 24px !important;
      height: 24px !important;
    }
    .header__icons {
      gap: 12px !important;
    }
    .header__heading-logo-wrapper,
    .header__heading-logo {
      width: 165px !important;
      max-width: 165px !important;
    }
    .header_pincode_box {
      font-size: 1.2rem !important;
      padding: 4px 0 !important;
      margin: 0 !important;
    }
    .header_location_logo,
    #sdd-fast-delivery-logo {
      height: 14px !important;
      width: auto !important;
    }
    header .field__input,
    .search__input.field__input {
      height: 40px !important;
      min-height: 40px !important;
      font-size: 1.35rem !important;
    }
    .suggestions_list {
      font-size: 1.25rem !important;
    }
    .gold-silver-toggle-border {
      width: 92% !important;
      margin: 8px auto 10px !important;
    }
    .gold-silver-toggle label {
      font-size: 1.15rem !important;
      padding: 6px 4px !important;
    }
  }
  .search__input.field__input,
  header .field__input {
    border-radius: 8px !important;
    background: #ffffff !important;
    border: 1px solid rgba(200, 150, 46, 0.45) !important;
  }

  /* Store Switcher Tabs (1 Gram Gold | Bridal & Temple | Antique & Matte) */
  .gold-silver-toggle-border {
    background: linear-gradient(90deg, #b8860b 0%, #e5be53 50%, #9c6b08 100%) !important;
  }
  .gold-silver-toggle .slider {
    background: linear-gradient(135deg, #6e1522 0%, #4d0d16 100%) !important;
  }
  .collection-card-wrapper .card__inner {
    border: 1px solid rgba(200, 150, 46, 0.28);
    border-radius: 14px !important;
  }

  /* Alternating warm sandalwood section bands */
  #shopify-section-template--23960226005154__featured_collection_iVVqEr,
  #shopify-section-template--23960226005154__multicolumn_DchMeK,
  #shopify-section-template--23960226005154__featured_collection_qg4aCp {
    background: var(--gj-sandal) !important;
    padding-top: 18px;
    padding-bottom: 24px;
    border-top: 1px solid rgba(200, 150, 46, 0.25);
    border-bottom: 1px solid rgba(200, 150, 46, 0.25);
  }

  /* 1 Gram Gold boutique product cards */
  .product-card-wrapper .card {
    background: #fffdf9 !important;
    border: 1px solid rgba(200, 150, 46, 0.34) !important;
    border-radius: 16px !important;
    padding: 10px !important;
    position: relative;
    transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
  }
  .product-card-wrapper .card:hover {
    transform: translateY(-4px);
    box-shadow: 0 14px 32px rgba(143, 98, 9, 0.16) !important;
    border-color: var(--gj-gold) !important;
  }
  .product-card-wrapper .card__inner {
    border-radius: 12px !important;
    overflow: hidden;
    position: relative;
  }
  .gj-gold-tag {
    position: absolute;
    top: 8px;
    left: 8px;
    z-index: 3;
    background: linear-gradient(135deg, #8f6209 0%, #e5be53 55%, #b8860b 100%);
    color: #2d080f;
    font-size: 9.5px;
    font-weight: 800;
    letter-spacing: 0.08em;
    padding: 3px 8px;
    border-radius: 999px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.16);
    pointer-events: none;
  }
  .collection-card-wrapper .card {
    border-radius: 14px !important;
    transition: transform 0.22s ease;
  }
  .collection-card-wrapper .card:hover {
    transform: translateY(-3px);
  }

  /* Maroon + 22K Gold CTA buttons */
  .quick-add__submit,
  .product-card-wrapper .button--secondary,
  .collection__view-all .button {
    background: linear-gradient(135deg, #6e1522 0%, #4d0d16 100%) !important;
    color: #fff6e0 !important;
    border: 1px solid var(--gj-gold-bright) !important;
    border-radius: 999px !important;
    font-weight: 600 !important;
    letter-spacing: 0.03em;
    transition: background 0.2s ease, transform 0.15s ease, box-shadow 0.2s ease;
  }
  .quick-add__submit:hover,
  .product-card-wrapper .button--secondary:hover,
  .collection__view-all .button:hover {
    background: linear-gradient(135deg, #9c6b08 0%, #d4af37 100%) !important;
    color: #2d080f !important;
    transform: translateY(-1px);
    box-shadow: 0 6px 16px rgba(184, 134, 11, 0.28);
  }

  /* 1 Gram Gold quick filter pills */
  .gj-filter-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    justify-content: center;
    margin: 10px auto 22px;
    padding: 0 16px;
    max-width: 1200px;
  }
  .gj-filter-pill {
    appearance: none;
    background: #fffdf8;
    color: var(--gj-maroon);
    border: 1px solid rgba(200, 150, 46, 0.55);
    border-radius: 999px;
    padding: 8px 18px;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
  }
  .gj-filter-pill:hover {
    border-color: var(--gj-gold-deep);
    background: #faeed7;
  }
  .gj-filter-pill.is-active {
    background: linear-gradient(135deg, #5c101b 0%, #7a1927 100%);
    color: #fbe7b2;
    border-color: var(--gj-gold-bright);
    box-shadow: 0 6px 16px rgba(92, 16, 27, 0.2);
  }

  /* Toast notification */
  .gj-toast {
    position: fixed;
    bottom: 24px;
    right: 24px;
    background: #3d0911;
    color: #fff6e0;
    border: 1.5px solid var(--gj-gold-bright);
    padding: 12px 20px;
    border-radius: 12px;
    font-size: 13.5px;
    font-weight: 600;
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.28);
    z-index: 99999;
    opacity: 0;
    transform: translateY(12px);
    pointer-events: none;
    transition: opacity 0.22s ease, transform 0.22s ease;
  }
  .gj-toast.is-visible {
    opacity: 1;
    transform: translateY(0);
  }

  /* Regal maroon & gold footer */
  .footer,
  .shopify-section-group-footer-group {
    background: #2d080f !important;
    color: #f6ead7 !important;
    border-top: 2px solid var(--gj-gold);
  }
  .footer__content-top,
  .footer__content-bottom {
    background: transparent !important;
    border-color: rgba(229, 190, 83, 0.24) !important;
  }
  .footer-block__heading,
  .footer h2,
  .footer strong {
    color: #f5d77f !important;
  }
  .footer a,
  .footer p,
  .footer li,
  .footer small,
  .footer .copyright__content {
    color: #eddcc4 !important;
  }
  .footer a:hover {
    color: #f5d77f !important;
  }
  .footer .newsletter-form__field-wrapper .field__input {
    background: rgba(255, 255, 255, 0.08) !important;
    color: #ffffff !important;
    border: 1px solid rgba(229, 190, 83, 0.5) !important;
    border-radius: 10px !important;
  }
</style>"""

CUSTOM_UI_SCRIPT = """<script id="gayathri-custom-ui-js">
(function() {
  function initGayathriUI() {
    // 1. Update announcement messages, store switcher tabs, and nav labels for Gayathri 1 Gram Gold
    var msgs = document.querySelectorAll('.announcement-bar__message span');
    if (msgs.length >= 1) {
      msgs[0].textContent = 'Gayathri 1 Gram Gold: Flat 15% Off Bridal & Temple Sets — Code GOLD15';
    }
    if (msgs.length >= 2) {
      msgs[1].textContent = '24K Micro Gold Forming | 1-Year Polish Guarantee | Free Pan-India Shipping';
    }

    // Retheme metal switcher pills without navigating away to un-archived pages
    var tabLabels = {
      'silver-toggle': '1 Gram Gold',
      'gold-toggle': 'Bridal & Temple',
      'demifine-toggle': 'Antique & Matte'
    };
    Object.keys(tabLabels).forEach(function(id) {
      var lbl = document.querySelector('label[for="' + id + '"]');
      if (lbl) lbl.textContent = tabLabels[id];
      var inp = document.getElementById(id);
      if (inp) {
        var clone = inp.cloneNode(true);
        inp.parentNode.replaceChild(clone, inp);
        clone.addEventListener('change', function() {
          var targetId = id === 'gold-toggle'
            ? 'shopify-section-template--23960226005154__row_layout_LefDkw'
            : (id === 'demifine-toggle'
              ? 'shopify-section-template--23960226005154__featured_collection_iVVqEr'
              : 'shopify-section-template--23960226005154__slideshow_MxVdWg');
          var el = document.getElementById(targetId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    });

    // Update 9KT / Smart Purchase nav labels to 1 Gram Gold
    document.querySelectorAll('a, summary, span').forEach(function(el) {
      if (el.childNodes.length === 1 && el.childNodes[0].nodeType === 3) {
        var t = el.textContent.trim();
        if (t === 'Explore 9KT') el.textContent = '1g Temple Gold';
        else if (t === 'Smart Purchase Plan') el.textContent = '1g Gold Plan';
      }
    });

    // Keep the clean full-bleed hero slideshow & category strip immediately below it (no inserted ribbon)

    // 3. Add subtle "1G GOLD" foil tag on product card media
    document.querySelectorAll('.product-card-wrapper .card__inner').forEach(function(inner) {
      if (!inner.querySelector('.gj-gold-tag')) {
        var tag = document.createElement('span');
        tag.className = 'gj-gold-tag';
        tag.textContent = '1G GOLD';
        inner.appendChild(tag);
      }
    });

    // 4. Add interactive 1 Gram Gold Quick-Filter Pills above Bestsellers
    var bestsellers = document.getElementById('shopify-section-template--23960226005154__featured_collection_iVVqEr');
    if (bestsellers && !bestsellers.querySelector('.gj-filter-bar')) {
      var titleEl = bestsellers.querySelector('.collection__title, .title-wrapper-with-link, h2');
      var grid = bestsellers.querySelector('.product-grid, ul.grid');
      if (titleEl && grid) {
        var items = Array.prototype.slice.call(grid.children);
        var bar = document.createElement('div');
        bar.className = 'gj-filter-bar';
        var filters = [
          { id: 'all', label: 'All 1g Gold' },
          { id: 'under2000', label: 'Under ₹2,000' },
          { id: 'bridal_sets', label: 'Bridal & Sets' },
          { id: 'bangles_chains', label: 'Bangles & Chains' },
          { id: 'earrings_rings', label: 'Jhumkas & Rings' }
        ];
        filters.forEach(function(f, idx) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'gj-filter-pill' + (idx === 0 ? ' is-active' : '');
          btn.textContent = f.label;
          btn.addEventListener('click', function() {
            bar.querySelectorAll('.gj-filter-pill').forEach(function(b) { b.classList.remove('is-active'); });
            btn.classList.add('is-active');
            items.forEach(function(li) {
              var txt = (li.textContent || '').toLowerCase();
              var show = true;
              if (f.id === 'under2000') {
                var m = txt.match(/₹\s*([0-9,]+)/);
                var price = m ? parseInt(m[1].replace(/,/g, ''), 10) : 99999;
                show = price <= 2000;
              } else if (f.id === 'bridal_sets') {
                show = /set|pendant|necklace|anklet|bridal|haram/.test(txt);
              } else if (f.id === 'bangles_chains') {
                show = /bracelet|chain|bangle/.test(txt);
              } else if (f.id === 'earrings_rings') {
                show = /ring|earring|stud|jhumka|hoop|drop/.test(txt);
              }
              li.style.display = show ? '' : 'none';
            });
          });
          bar.appendChild(btn);
        });
        titleEl.insertAdjacentElement('afterend', bar);
      }
    }

    // 5. Toast feedback for Add to Cart clicks
    if (!document.querySelector('.gj-toast')) {
      var toast = document.createElement('div');
      toast.className = 'gj-toast';
      document.body.appendChild(toast);
      var timer = null;
      document.addEventListener('click', function(ev) {
        var btn = ev.target && ev.target.closest && ev.target.closest('.quick-add__submit, [name="add"]');
        if (!btn) return;
        var card = btn.closest('.product-card-wrapper');
        var name = card && card.querySelector('.card__heading');
        var label = name ? name.textContent.trim() : '1 Gram Gold piece';
        toast.textContent = 'Added to your Gayathri 1 Gram Gold bag: ' + label;
        toast.classList.add('is-visible');
        clearTimeout(timer);
        timer = setTimeout(function() { toast.classList.remove('is-visible'); }, 2600);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGayathriUI);
  } else {
    initGayathriUI();
  }
})();
</script>"""

HOST_DIRS = sorted(
    d
    for d in os.listdir(ROOT_DIR)
    if os.path.isdir(os.path.join(ROOT_DIR, d))
    and not d.startswith(".")
    and d not in ("web.giva.co", "_DataURI", "__pycache__", "public")
)

CLIENT_SHIM = """<script data-local-server-shim="true">
(function() {
  var LOCAL_HOSTS = __LOCAL_HOSTS_JSON__;
  var STUB_HOSTS = [
    "analytics.google.com", "www.google-analytics.com", "www.googletagmanager.com",
    "www.facebook.com", "connect.facebook.net", "bat.bing.com", "scripts.clarity.ms",
    "k.clarity.ms", "www.clarity.ms", "in1.clevertap-prod.com", "static.clevertap.com",
    "px.ads.linkedin.com", "px4.ads.linkedin.com", "snap.licdn.com",
    "monorail-edge.shopifysvc.com", "otlp-http-production.shopifysvc.com",
    "error-analytics-production.shopifysvc.com", "collector.entaice.com",
    "hits.gokwik.co", "gorum.auditzy.com", "rum.auditzy.com",
    "api.customfit.ai", "sdk.customfit.ai", "retail.googleapis.com",
    "conversions-gsf.simpshopifyapps.com", "api.givadiva.co", "prod.giva-api.com",
    "prod-bifrost.giva-api.com", "api.haptikapi.com", "a.quora.com", "q.quora.com",
    "analytics.twitter.com", "static.ads-twitter.com", "t.co", "track.omguk.com",
    "ad.doubleclick.net", "googleads.g.doubleclick.net", "15208670.fls.doubleclick.net",
    "adservice.google.com", "www.googleadservices.com", "www.google.com", "www.google.co.in",
    "banner.appsflyersdk.com", "websdk.appsflyer.com", "www.datadoghq-browser-agent.com",
    "shopify-gtm-suite.getelevar.com", "script.google.com"
  ];

  function rewriteUrl(raw) {
    if (typeof raw !== "string") return { url: raw, stub: false };
    var u = raw;
    if (u.indexOf("//") === 0) u = window.location.protocol + u;
    try {
      var parsed = new URL(u, window.location.origin);
      if (parsed.origin === window.location.origin) {
        return { url: raw, stub: false };
      }
      var host = parsed.hostname;
      if (host === "web.giva.co") {
        return { url: parsed.pathname + parsed.search + parsed.hash, stub: false };
      }
      if (LOCAL_HOSTS.indexOf(host) !== -1) {
        return { url: "/__host/" + host + parsed.pathname + parsed.search + parsed.hash, stub: false };
      }
      if (STUB_HOSTS.indexOf(host) !== -1 || host.indexOf("giva-api.com") !== -1) {
        return { url: "/__stub" + parsed.pathname, stub: true };
      }
    } catch (e) {}
    return { url: raw, stub: false };
  }

  var origFetch = window.fetch;
  if (origFetch) {
    window.fetch = function(input, init) {
      var urlStr = typeof input === "string" ? input : (input && input.url) || "";
      var info = rewriteUrl(urlStr);
      if (info.stub) {
        return Promise.resolve(new Response("{}", {
          status: 200,
          headers: { "Content-Type": "application/json" }
        }));
      }
      if (info.url !== urlStr) {
        if (typeof input === "string") {
          return origFetch.call(this, info.url, init);
        }
        try {
          return origFetch.call(this, new Request(info.url, input), init);
        } catch (e) {
          return origFetch.call(this, info.url, init);
        }
      }
      return origFetch.call(this, input, init);
    };
  }

  if (window.XMLHttpRequest) {
    var origOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function(method, url) {
      var args = Array.prototype.slice.call(arguments);
      if (typeof url === "string") {
        args[1] = rewriteUrl(url).url;
      }
      return origOpen.apply(this, args);
    };
  }

  if (navigator.sendBeacon) {
    var origBeacon = navigator.sendBeacon.bind(navigator);
    navigator.sendBeacon = function(url, data) {
      var info = rewriteUrl(url);
      if (info.stub) return true;
      return origBeacon(info.url, data);
    };
  }
})();
</script>"""


def apply_brand_rename(content: str) -> str:
    """Rebrand all visible storefront copy, metadata, and logo assets to Gayathri (1 Gram Gold)."""
    # Header logo <img> -> custom Gayathri 1 Gram Gold SVG wordmark
    content = re.sub(
        r'<img\b[^>]*logo__3\.png[^>]*>',
        '<img src="/__brand/logo.svg" alt="Gayathri 1 Gram Gold" width="215" height="49" loading="eager" class="header__heading-logo motion-reduce" style="max-width:215px;width:100%;height:auto;">',
        content,
        count=1,
    )
    # Favicon -> custom G monogram SVG
    content = re.sub(
        r'<link\b[^>]*rel=["\']icon["\'][^>]*>',
        '<link rel="icon" type="image/svg+xml" href="/__brand/favicon.svg">',
        content,
        count=1,
    )

    # Update email and JS/JSON-LD display names without breaking asset URLs/CSS classes
    content = content.replace("care@giva.co", "care@gayathri.co")
    content = content.replace('"GIVA Jewellery"', '"Gayathri 1 Gram Gold"')
    content = content.replace('"GIVA Jewelry"', '"Gayathri 1 Gram Gold"')
    content = content.replace('"GIVA"', '"Gayathri"')

    # Update <title> and <meta> tags to Gayathri 1 Gram Gold
    content = re.sub(
        r'<title>.*?</title>',
        '<title>Buy 1 Gram Gold Jewellery | Bridal, Temple &amp; Micro Gold Plated &ndash; Gayathri</title>',
        content,
        count=1,
        flags=re.DOTALL,
    )

    def _replace_meta(match):
        tag = match.group(0)
        tag = re.sub(r"GIVA Jewellery|GIVA Jewelry", "Gayathri 1 Gram Gold", tag, flags=re.IGNORECASE)
        tag = re.sub(r"\bGIVA\b", "Gayathri", tag, flags=re.IGNORECASE)
        tag = re.sub(r"925 Silver &amp; Certified Lab Grown Diamond Jewellery", "1 Gram Gold, Temple &amp; Bridal Jewellery", tag)
        return tag

    content = re.sub(r'<meta\b[^>]*>', _replace_meta, content)

    # Update visible HTML outside <script> and <style> blocks (preserving src/href/srcset URLs)
    parts = re.split(r'(<(?:script|style)\b[^>]*>.*?</(?:script|style)>)', content, flags=re.DOTALL | re.IGNORECASE)
    for i in range(0, len(parts), 2):
        # Split HTML tags vs text nodes so URLs in src/href/srcset are untouched
        tokens = re.split(r'(<[^>]+>)', parts[i])
        for j in range(len(tokens)):
            tok = tokens[j]
            if tok.startswith('<'):
                # Only update alt/title/aria-label attributes, never src/href/srcset
                tok = re.sub(
                    r'(\b(?:alt|title|aria-label)=["\'])([^"\']*)(["\'])',
                    lambda m: m.group(1) + re.sub(r'\bGIVA(?:\s+Jewellery|\s+Jewelry)?\b', 'Gayathri', m.group(2), flags=re.IGNORECASE) + m.group(3),
                    tok,
                )
                tokens[j] = tok
            else:
                tok = tok.replace("GIVA Jewellery - 925 Sterling Silver Jewellery | Lab-Grown Diamonds", "Gayathri - 1 Gram Gold, Bridal & Temple Jewellery")
                tok = tok.replace("You are now on the GIVA’s Silver Store", "You are now on Gayathri’s 1 Gram Gold Store")
                tok = re.sub(r"GIVA Jewellery[’']s", "Gayathri’s", tok)
                tok = re.sub(r'GIVA Jewellery|GIVA Jewelry', 'Gayathri', tok)
                tok = re.sub(r"GIVA[’']s", "Gayathri’s", tok)
                tok = re.sub(r'\bGIVA\b', 'Gayathri', tok)
                tok = re.sub(r'\bGiva\b', 'Gayathri', tok)
                tokens[j] = tok
        parts[i] = "".join(tokens)
    return "".join(parts)


def build_rewritten_index() -> bytes:
    index_path = os.path.join(MAIN_SITE_DIR, "index.html")
    with open(index_path, "r", encoding="utf-8", errors="replace") as f:
        content = f.read()

    # Apply Gayatri Jewls branding before URL rewriting
    content = apply_brand_rename(content)

    # Remove CustomFit anti-flicker preinit hiding so page displays immediately
    content = content.replace(
        ".customfit-invisible-preinit-block{opacity:0 !important}",
        ".customfit-invisible-preinit-block{opacity:1 !important}",
    )
    content = content.replace(
        'c.className = c.className + " customfit-invisible-preinit-block"',
        'c.className = c.className',
    )

    # Keep local links pointing locally rather than rewriting to external giva.co
    content = content.replace(
        "window.rewriteLinksToCustom = true;",
        "window.rewriteLinksToCustom = false;",
    )

    # Rewrite web.giva.co URLs to root-relative paths
    content = re.sub(r'(?:https?:)?//web\.giva\.co/', '/', content)
    content = re.sub(r'(?:https?:)?//web\.giva\.co(?=["\'\s<>?#])', '', content)

    # Rewrite all locally cached third-party hosts to /__host/<host>/
    for host in sorted(HOST_DIRS, key=len, reverse=True):
        escaped = re.escape(host)
        content = re.sub(rf'(?:https?:)?//{escaped}/', f'/__host/{host}/', content)

    # Remove SRI integrity attributes so local HTTP serving never triggers integrity mismatches
    content = re.sub(r'\s+integrity=["\'][^"\']*["\']', '', content)

    # Inject local fetch/XHR/sendBeacon shim right after <head>
    shim = CLIENT_SHIM.replace("__LOCAL_HOSTS_JSON__", json.dumps(HOST_DIRS))
    content = re.sub(r'(<head\b[^>]*>)', lambda m: m.group(1) + "\n" + shim, content, count=1, flags=re.IGNORECASE)

    # Inject bespoke Gayatri Jewls UI styling and interactive enhancements
    content = re.sub(r'(</head>)', lambda m: CUSTOM_UI_STYLE + "\n" + m.group(1), content, count=1, flags=re.IGNORECASE)
    content = re.sub(r'(</body>)', lambda m: CUSTOM_UI_SCRIPT + "\n" + m.group(1), content, count=1, flags=re.IGNORECASE)

    return content.encode("utf-8")


CACHED_INDEX_BYTES = build_rewritten_index()

CART_LOCK = threading.Lock()
CART_PATH = os.path.join(MAIN_SITE_DIR, "cart.js")
if os.path.isfile(CART_PATH):
    with open(CART_PATH, "r", encoding="utf-8", errors="replace") as f:
        CART_STATE = json.load(f)
else:
    CART_STATE = {
        "token": "local-cart-token",
        "note": None,
        "attributes": {},
        "original_total_price": 0,
        "total_price": 0,
        "total_discount": 0,
        "total_weight": 0.0,
        "item_count": 0,
        "items": [],
        "requires_shipping": False,
        "currency": "INR",
        "items_subtotal_price": 0,
        "cart_level_discount_applications": [],
    }


def safe_resolve(base_dir: str, rel_path: str):
    rel_clean = urllib.parse.unquote(rel_path).lstrip("/")
    candidate = os.path.realpath(os.path.join(base_dir, rel_clean))
    base_real = os.path.realpath(base_dir)
    if candidate != base_real and not candidate.startswith(base_real + os.sep):
        return None
    return candidate


def find_local_file(base_dir: str, rel_path: str):
    resolved = safe_resolve(base_dir, rel_path)
    if not resolved:
        return None
    if os.path.isdir(resolved):
        idx = os.path.join(resolved, "index.html")
        if os.path.isfile(idx):
            return idx
        return None
    if os.path.isfile(resolved):
        return resolved
    # Saved API responses often have .html appended when extensionless
    if not os.path.splitext(resolved)[1] and os.path.isfile(resolved + ".html"):
        return resolved + ".html"
    return None


def guess_mime(file_path: str, body: bytes) -> str:
    ext = os.path.splitext(file_path)[1].lower()
    if ext == ".html":
        stripped = body.lstrip()[:1]
        if stripped in (b"{", b"["):
            return "application/json; charset=utf-8"
    if ext in EXTRA_MIME_TYPES:
        return EXTRA_MIME_TYPES[ext]
    guessed, _ = mimetypes.guess_type(file_path)
    return guessed or "application/octet-stream"


class GivaSiteHandler(http.server.BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, format, *args):
        # Concise request logging
        print(f"[{self.log_date_time_string()}] {format % args}")

    def send_bytes(self, status: int, content_type: str, body: bytes, extra_headers=None):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-cache")
        self.send_header("Access-Control-Allow-Origin", "*")
        if extra_headers:
            for k, v in extra_headers.items():
                self.send_header(k, v)
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def send_json(self, status: int, data):
        body = json.dumps(data).encode("utf-8")
        self.send_bytes(status, "application/json; charset=utf-8", body)

    def handle_special_api(self, path: str, body_bytes: bytes = b"") -> bool:
        if path in ("/__stub", "/sf_private_access_tokens") or path.startswith("/__stub/"):
            self.send_json(200, {})
            return True
        if path == "/cart.js":
            with CART_LOCK:
                self.send_json(200, CART_STATE)
            return True
        if path in ("/cart/add", "/cart/add.js"):
            with CART_LOCK:
                try:
                    payload = json.loads(body_bytes.decode("utf-8")) if body_bytes else {}
                except Exception:
                    payload = {}
                item_id = payload.get("id") or "local-item"
                qty = int(payload.get("quantity") or 1)
                item = {
                    "id": item_id,
                    "quantity": qty,
                    "title": f"Gayathri 1 Gram Gold Item ({item_id})",
                    "price": 0,
                    "line_price": 0,
                }
                CART_STATE["items"].append(item)
                CART_STATE["item_count"] = sum(i.get("quantity", 1) for i in CART_STATE["items"])
                self.send_json(200, item)
            return True
        if path in ("/cart/change.js", "/cart/update.js", "/cart/clear.js"):
            with CART_LOCK:
                if path == "/cart/clear.js":
                    CART_STATE["items"] = []
                    CART_STATE["item_count"] = 0
                self.send_json(200, CART_STATE)
            return True
        return False

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "*")
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_POST(self):
        parsed = urllib.parse.urlsplit(self.path)
        length = int(self.headers.get("Content-Length", "0") or 0)
        body = self.rfile.read(length) if length > 0 else b""
        if self.handle_special_api(parsed.path, body):
            return
        self.send_json(200, {"ok": True})

    def do_HEAD(self):
        self.do_GET()

    def do_GET(self):
        parsed = urllib.parse.urlsplit(self.path)
        path = parsed.path or "/"

        if self.handle_special_api(path):
            return

        if path == "/__brand/logo.svg":
            self.send_bytes(200, "image/svg+xml; charset=utf-8", BRAND_LOGO_SVG)
            return
        if path == "/__brand/favicon.svg":
            self.send_bytes(200, "image/svg+xml; charset=utf-8", BRAND_FAVICON_SVG)
            return
        if path == "/cdn/shop/files/Header_812b651b-980e-4b0e-9b5a-588eb2f90af6.webp":
            self.send_bytes(200, "image/svg+xml; charset=utf-8", WORLD_OF_GAYATHRI_SVG)
            return
        if path == "/cdn/shop/files/D.GiftCards.webp":
            self.send_bytes(200, "image/svg+xml; charset=utf-8", GAYATHRI_GIFTCARDS_SVG)
            return

        if path in ("/", "/index.html"):
            self.send_bytes(200, "text/html; charset=utf-8", CACHED_INDEX_BYTES)
            return

        target_file = None
        if path.startswith("/__host/"):
            rest = path[len("/__host/"):]
            parts = rest.split("/", 1)
            host = parts[0]
            subpath = parts[1] if len(parts) > 1 else ""
            if host in HOST_DIRS:
                target_file = find_local_file(os.path.join(ROOT_DIR, host), subpath)
        else:
            target_file = find_local_file(MAIN_SITE_DIR, path)

        if target_file:
            with open(target_file, "rb") as f:
                data = f.read()
            mime = guess_mime(target_file, data)
            if target_file.endswith("product-form.js"):
                data = data.replace(b'"GIVA Jewelry"', b'"Gayathri 1 Gram Gold"')
            self.send_bytes(200, mime, data)
            return

        # Graceful fallback for missing image assets in snapshot
        ext = os.path.splitext(urllib.parse.unquote(path))[1].lower()
        if ext in IMAGE_EXTS:
            self.send_bytes(200, "image/png", TRANSPARENT_PNG)
            return
        if ext == ".svg":
            self.send_bytes(200, "image/svg+xml", TRANSPARENT_SVG)
            return
        if ext in (".js", ".mjs"):
            self.send_bytes(200, "application/javascript; charset=utf-8", b"/* asset not in snapshot */")
            return
        if ext == ".css":
            self.send_bytes(200, "text/css; charset=utf-8", b"/* stylesheet not in snapshot */")
            return

        # Friendly fallback page for un-archived navigation routes (collections/products/pages)
        safe_route = html_lib.escape(path)
        fallback = f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Gayathri 1 Gram Gold Local Snapshot</title>
  <style>
    body {{ font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; margin: 0; background: #fcf8f0; color: #2b1812; display: flex; align-items: center; justify-content: center; min-height: 100vh; }}
    .card {{ background: #fffdf9; border: 1.5px solid rgba(200,150,46,0.4); border-radius: 14px; padding: 36px 40px; max-width: 480px; text-align: center; box-shadow: 0 10px 32px rgba(92,16,27,0.08); }}
    h1 {{ font-size: 20px; margin: 0 0 10px; color: #5c101b; font-family: Georgia, serif; }}
    p {{ font-size: 14px; color: #5c4536; line-height: 1.5; margin: 0 0 22px; }}
    code {{ background: #f5ebd9; padding: 2px 6px; border-radius: 4px; font-size: 13px; color: #5c101b; }}
    a.btn {{ display: inline-block; background: #5c101b; color: #fbe7b2; border: 1px solid #e5be53; text-decoration: none; padding: 11px 22px; border-radius: 999px; font-weight: 600; font-size: 14px; }}
    a.btn:hover {{ background: #7a1927; }}
  </style>
</head>
<body>
  <div class="card">
    <h1>Page not included in local snapshot</h1>
    <p>The route <code>{safe_route}</code> was not saved in this offline snapshot (only the Gayathri 1 Gram Gold homepage and its assets are stored locally).</p>
    <a class="btn" href="/">Back to Gayathri Homepage</a>
  </div>
</body>
</html>""".encode("utf-8")
        self.send_bytes(404, "text/html; charset=utf-8", fallback)


class ReusableThreadingHTTPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


def main():
    parser = argparse.ArgumentParser(description="Serve the saved web.giva.co website locally.")
    parser.add_argument("--host", default="127.0.0.1", help="Host interface to bind (default: 127.0.0.1)")
    parser.add_argument("--port", type=int, default=int(os.environ.get("PORT", 8080)), help="Port to listen on (default: 8080)")
    args = parser.parse_args()

    server = ReusableThreadingHTTPServer((args.host, args.port), GivaSiteHandler)
    print(f"Serving Gayathri 1 Gram Gold website at http://{args.host}:{args.port}/")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server.")
        server.server_close()


if __name__ == "__main__":
    main()
