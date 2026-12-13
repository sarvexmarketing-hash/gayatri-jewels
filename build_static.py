#!/usr/bin/env python3
"""
Builds the static `public/` directory for Vercel deployment from the saved site
and the transformations in `server.py`.
"""

import json
import os
import re
import shutil

import server

ROOT_DIR = server.ROOT_DIR
PUBLIC_DIR = os.path.join(ROOT_DIR, "public")


def main():
    if os.path.exists(PUBLIC_DIR):
        shutil.rmtree(PUBLIC_DIR)
    os.makedirs(PUBLIC_DIR, exist_ok=True)

    # 1. Copy main site assets from web.giva.co/ -> public/
    for entry in os.listdir(server.MAIN_SITE_DIR):
        src = os.path.join(server.MAIN_SITE_DIR, entry)
        dst = os.path.join(PUBLIC_DIR, entry)
        if entry == "index.html":
            continue
        if os.path.isdir(src):
            shutil.copytree(src, dst, dirs_exist_ok=True)
        else:
            shutil.copy2(src, dst)

    # Patch product-form.js brand string and shift pink CSS colors to violet
    pf_path = os.path.join(PUBLIC_DIR, "cdn/shop/t/234/assets/product-form.js")
    if os.path.isfile(pf_path):
        with open(pf_path, "r", encoding="utf-8", errors="replace") as f:
            pf = f.read()
        pf = pf.replace('"GIVA Jewelry"', '"Gayathri Jewels"')
        with open(pf_path, "w", encoding="utf-8") as f:
            f.write(pf)

    for root_walk, _, files_walk in os.walk(os.path.join(PUBLIC_DIR, "cdn")):
        for fname in files_walk:
            if fname.endswith(".css"):
                cp = os.path.join(root_walk, fname)
                with open(cp, "r", encoding="utf-8", errors="replace") as f:
                    css = f.read()
                css_violet = server.replace_pink_with_violet(css)
                if css_violet != css:
                    with open(cp, "w", encoding="utf-8") as f:
                        f.write(css_violet)

    # 2. Copy third-party saved host directories under public/__host/<host>/
    host_root = os.path.join(PUBLIC_DIR, "__host")
    os.makedirs(host_root, exist_ok=True)
    for host in server.HOST_DIRS:
        shutil.copytree(os.path.join(ROOT_DIR, host), os.path.join(host_root, host), dirs_exist_ok=True)

    # Create .json copies of saved .html JSON responses for clean static MIME types
    for rel in (
        "asia-south1-giva-276409.cloudfunctions.net/getBestPriceCoupons.html",
        "prod-bifrost.giva-api.com/api/cart/home.html",
    ):
        src_html = os.path.join(host_root, rel)
        if os.path.isfile(src_html):
            shutil.copy2(src_html, src_html[:-5] + ".json")

    # 3. Write brand SVG assets under public/__brand/
    brand_dir = os.path.join(PUBLIC_DIR, "__brand")
    os.makedirs(brand_dir, exist_ok=True)
    with open(os.path.join(brand_dir, "logo.svg"), "wb") as f:
        f.write(server.BRAND_LOGO_SVG)
    with open(os.path.join(brand_dir, "favicon.svg"), "wb") as f:
        f.write(server.BRAND_FAVICON_SVG)
    with open(os.path.join(brand_dir, "world-of-gayathri.svg"), "wb") as f:
        f.write(server.WORLD_OF_GAYATHRI_SVG)
    with open(os.path.join(brand_dir, "giftcards.svg"), "wb") as f:
        f.write(server.GAYATHRI_GIFTCARDS_SVG)

    # 4. Write rewritten index.html and swap .webp banner overrides to .svg URLs
    html = server.CACHED_INDEX_BYTES.decode("utf-8")
    html = re.sub(
        r'/cdn/shop/files/Header_812b651b-980e-4b0e-9b5a-588eb2f90af6\.webp(?:\?[^"\'\s,]*)?',
        '/__brand/world-of-gayathri.svg',
        html,
    )
    html = re.sub(
        r'/cdn/shop/files/D\.GiftCards\.webp(?:\?[^"\'\s,]*)?',
        '/__brand/giftcards.svg',
        html,
    )

    # Add client-side cart POST handling so static Vercel hosting supports Add to Cart without 405
    static_cart_shim = """<script data-static-cart-shim="true">
(function() {
  var origFetch = window.fetch;
  if (!origFetch) return;
  var cartItems = [];
  window.fetch = function(input, init) {
    var urlStr = typeof input === "string" ? input : (input && input.url) || "";
    try {
      var parsed = new URL(urlStr, window.location.origin);
      if (parsed.origin === window.location.origin && /^\\/cart\\/(add|change|update|clear)(\\.js)?$/.test(parsed.pathname)) {
        var payload = {};
        if (init && typeof init.body === "string") {
          try { payload = JSON.parse(init.body); } catch (e) {}
        }
        if (parsed.pathname.indexOf("/cart/add") === 0) {
          var item = {
            id: payload.id || "local-item",
            quantity: Number(payload.quantity || 1),
            title: "Gayathri 1 Gram Gold Item",
            price: 0,
            line_price: 0
          };
          cartItems.push(item);
          return Promise.resolve(new Response(JSON.stringify(item), {
            status: 200,
            headers: { "Content-Type": "application/json" }
          }));
        }
        if (parsed.pathname.indexOf("/cart/clear") === 0) {
          cartItems = [];
        }
        return Promise.resolve(new Response(JSON.stringify({
          token: "local-cart-token",
          items: cartItems,
          item_count: cartItems.reduce(function(a, i) { return a + (i.quantity || 1); }, 0),
          total_price: 0,
          currency: "INR"
        }), { status: 200, headers: { "Content-Type": "application/json" } }));
      }
    } catch (e) {}
    return origFetch.apply(this, arguments);
  };
})();
</script>"""
    html = re.sub(r'(<head\b[^>]*>)', lambda m: m.group(1) + "\n" + static_cart_shim, html, count=1, flags=re.IGNORECASE)

    with open(os.path.join(PUBLIC_DIR, "index.html"), "w", encoding="utf-8") as f:
        f.write(html)

    # 5. Populate tiny transparent placeholders for un-archived images referenced in index.html
    img_paths = set(re.findall(r'(?:/cdn/shop/[^"\'\s<>?#,]+)', html))
    created_placeholders = 0
    for rel in img_paths:
        ext = os.path.splitext(rel)[1].lower()
        target = os.path.join(PUBLIC_DIR, rel.lstrip("/"))
        if not os.path.exists(target):
            os.makedirs(os.path.dirname(target), exist_ok=True)
            if ext in server.IMAGE_EXTS:
                with open(target, "wb") as f:
                    f.write(server.TRANSPARENT_PNG)
                created_placeholders += 1
            elif ext == ".svg":
                with open(target, "wb") as f:
                    f.write(server.TRANSPARENT_SVG)
                created_placeholders += 1

    # 6. Write __stub.json and styled 404.html
    with open(os.path.join(PUBLIC_DIR, "__stub.json"), "w", encoding="utf-8") as f:
        json.dump({}, f)

    fallback_404 = """<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Gayathri Jewels</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; margin: 0; background: #faf8fe; color: #211630; display: flex; align-items: center; justify-content: center; min-height: 100vh; }
    .card { background: #ffffff; border: 1.5px solid rgba(126,34,206,0.3); border-radius: 14px; padding: 36px 40px; max-width: 480px; text-align: center; box-shadow: 0 10px 32px rgba(76,29,149,0.1); }
    h1 { font-size: 20px; margin: 0 0 10px; color: #3b0764; font-family: Georgia, serif; }
    p { font-size: 14px; color: #4c3b63; line-height: 1.5; margin: 0 0 22px; }
    a.btn { display: inline-block; background: #4c1d95; color: #f3e8ff; border: 1px solid #a855f7; text-decoration: none; padding: 11px 22px; border-radius: 999px; font-weight: 600; font-size: 14px; }
    a.btn:hover { background: #6d28d9; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Page not included in snapshot</h1>
    <p>This route was not captured in the offline snapshot (the Gayathri Jewels homepage and its assets are live).</p>
    <a class="btn" href="/">Back to Gayathri Homepage</a>
  </div>
</body>
</html>"""
    with open(os.path.join(PUBLIC_DIR, "404.html"), "w", encoding="utf-8") as f:
        f.write(fallback_404)

    print(f"Built static public/ directory ({created_placeholders} missing image placeholders added).")


if __name__ == "__main__":
    main()
