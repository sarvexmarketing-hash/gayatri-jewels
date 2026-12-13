// Offer popup lead capture: shows a coupon to logged-out visitors in exchange
// for a mobile number. Markup lives in snippets/offer-popup.liquid.
(function(root) {
    const KEYS = {
        arrival: 'giva_offer_arrival',
        dismissed: 'giva_offer_dismissed_at',
        claimed: 'giva_offer_claimed_at',
        pending: 'giva_offer_pending_leads',
    };
    const DAY_MS = 24 * 60 * 60 * 1000;
    const RETRY_DELAYS_MS = [2000, 10000, 30000];
    const MAX_PENDING_LEADS = 5;
    const MAX_PENDING_AGE_MS = 7 * DAY_MS;

    // Returns the 10-digit Indian mobile number, or null when the input is not one.
    function normalizePhone(raw) {
        const value = String(raw == null ? '' : raw).trim();
        if (!value || /[^\d\s()+.-]/.test(value)) return null;

        let digits = value.replace(/\D/g, '');
        if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
        else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);

        return /^[6-9]\d{9}$/.test(digits) ? digits : null;
    }

    // Keeps what the visitor types (or autofills) as at most 10 digits, dropping a +91 or 0 prefix.
    function cleanPhoneInput(raw) {
        let digits = String(raw == null ? '' : raw).replace(/\D/g, '');
        if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
        else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
        return digits.slice(0, 10);
    }

    // Which message a cleaned number needs: 'length' when short, 'start' when it can't be a mobile.
    function phoneError(digits) {
        if (!/^\d{10}$/.test(digits || '')) return 'length';
        return /^[6-9]/.test(digits) ? null : 'start';
    }

    function isWithinDays(timestamp, days, now) {
        const ts = Number(timestamp);
        if (!ts || Number.isNaN(ts)) return false;
        // A timestamp from the future means the device clock moved; don't pause forever on it.
        if (ts > now + DAY_MS) return false;
        return now - ts < days * DAY_MS;
    }

    // Decides whether the popup may show, and how long is left on the arrival timer.
    function evaluate(state) {
        if (state.loggedIn) return {
            show: false,
            reason: 'logged_in'
        };
        if (!state.mobile) return {
            show: false,
            reason: 'desktop'
        };
        if (isWithinDays(state.claimedAt, state.claimDays, state.now)) return {
            show: false,
            reason: 'claimed'
        };
        if (isWithinDays(state.dismissedAt, state.dismissDays, state.now)) return {
            show: false,
            reason: 'dismissed'
        };

        const arrival = Number(state.arrival) || state.now;
        return {
            show: true,
            waitMs: Math.max(0, arrival + state.delayMs - state.now)
        };
    }

    function parseUtm(search) {
        const utm = {};
        new URLSearchParams(search || '').forEach((value, key) => {
            if (key.toLowerCase().startsWith('utm_') && value) utm[key.toLowerCase()] = value;
        });
        return utm;
    }

    // Drops stale leads and keeps only the most recent few.
    function pruneQueue(queue, now) {
        return (Array.isArray(queue) ? queue : [])
            .filter((lead) => lead && lead.phone && now - Date.parse(lead.created_at) < MAX_PENDING_AGE_MS)
            .slice(-MAX_PENDING_LEADS);
    }

    const logic = {
        KEYS,
        normalizePhone,
        cleanPhoneInput,
        phoneError,
        isWithinDays,
        evaluate,
        parseUtm,
        pruneQueue
    };

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = logic;
        return;
    }

    root.GivaOfferPopup = logic;
    if (!root.customElements || root.customElements.get('offer-popup')) return;

    // Same sources as getCurrentPincode() in clevertap-events.js: the pincode already set on the site.
    // Blank when the visitor hasn't set one; nothing is asked for or looked up here.
    function sitePincode() {
        const pin = String(readStore('localStorage', 'sddPincode') || readStore('localStorage', 'cartPincode') || '').trim();
        return /^\d{6}$/.test(pin) ? pin : '';
    }

    function readStore(store, key) {
        try {
            return root[store].getItem(key);
        } catch (e) {
            return null;
        }
    }

    function writeStore(store, key, value) {
        try {
            root[store].setItem(key, value);
        } catch (e) {
            // Storage can be unavailable (private mode, blocked site data); the popup still works.
        }
    }

    class OfferPopup extends HTMLElement {
        connectedCallback() {
            if (this.initialized) return;
            this.initialized = true;

            this.code = this.dataset.code || '';
            this.endpoint = this.dataset.endpoint || '';
            this.delayMs = (Number(this.dataset.delay) || 0) * 1000;
            this.dismissDays = Number(this.dataset.dismissDays) || 3;
            this.claimDays = Number(this.dataset.claimDays) || 30;
            this.forced = new URLSearchParams(window.location.search).get('offer_popup') === 'show';

            this.overlay = this.querySelector('.offer-popup__overlay');
            this.dialog = this.querySelector('.offer-popup__dialog');
            this.body = this.querySelector('.offer-popup__sheet');
            this.closeRow = this.querySelector('.offer-popup__close-row');
            this.closeBtn = this.querySelector('.offer-popup__close');
            this.form = this.querySelector('.offer-popup__form');
            this.phoneField = this.querySelector('.offer-popup__field');
            this.phoneInput = this.querySelector('[name="offer_popup_phone"]');
            this.phoneMessage = this.querySelector('.offer-popup__message');
            this.revealBtn = this.querySelector('.offer-popup__reveal');
            this.codeEl = this.querySelector('.offer-popup__code');
            this.copyBtn = this.querySelector('.offer-popup__copy');
            this.copyLabel = this.querySelector('.offer-popup__copy-label');
            this.copyStatus = this.querySelector('.offer-popup__copy-status');
            this.claimLink = this.querySelector('.offer-popup__claim');

            this.close = this.close.bind(this);
            this.syncViewport = this.syncViewport.bind(this);

            this.overlay.addEventListener('click', this.close);
            this.closeBtn.addEventListener('click', this.close);
            this.form.addEventListener('submit', this.onSubmit.bind(this));
            this.copyBtn.addEventListener('click', this.copyCode.bind(this));
            this.claimLink.addEventListener('click', () => this.track('popup_claim_clicked'));
            this.addEventListener('keydown', this.onKeydown.bind(this));
            // Keep the page behind from scrolling without touching overflow on html/body.
            this.addEventListener('wheel', this.containScroll.bind(this), {
                passive: false
            });
            this.addEventListener('touchmove', this.containScroll.bind(this), {
                passive: false
            });

            this.phoneInput.addEventListener('input', this.onPhoneInput.bind(this));
            this.phoneInput.addEventListener('focus', () => {
                // Let the keyboard finish opening before bringing the field and button into view.
                setTimeout(() => this.revealBtn.scrollIntoView({
                    block: 'nearest'
                }), 300);
            });

            this.flushQueue();
            this.schedule();
            window.addEventListener('pageshow', (event) => {
                if (event.persisted) this.schedule();
            });
            // A page first loaded at desktop width (or a rotated tablet) gets the timer once it narrows to mobile.
            window.matchMedia('(max-width: 749px)').addEventListener('change', () => this.schedule());
        }

        readState() {
            return {
                now: Date.now(),
                arrival: this.forced ? 1 : readStore('sessionStorage', KEYS.arrival),
                dismissedAt: this.forced ? null : readStore('localStorage', KEYS.dismissed),
                claimedAt: this.forced ? null : readStore('localStorage', KEYS.claimed),
                delayMs: this.delayMs,
                dismissDays: this.dismissDays,
                claimDays: this.claimDays,
                loggedIn: Boolean(window.__st && window.__st.cid),
                mobile: this.deviceType() === 'mobile',
            };
        }

        schedule() {
            clearTimeout(this.timer);
            if (this.hasShown) return;

            const result = evaluate(this.readState());
            if (!result.show) return;
            this.timer = setTimeout(() => this.tryOpen(), result.waitMs);
        }

        tryOpen() {
            if (this.hasShown) return;

            if (document.hidden) {
                document.addEventListener('visibilitychange', () => this.schedule(), {
                    once: true
                });
                return;
            }

            // Re-check right before showing: the visitor may have logged in or dismissed it in another tab.
            const result = evaluate(this.readState());
            if (!result.show) return;
            if (result.waitMs > 0) {
                this.schedule();
                return;
            }
            this.open();
        }

        open() {
            this.hasShown = true;
            this.lastFocused = document.activeElement;
            this.removeAttribute('hidden');
            this.syncViewport();
            if (window.visualViewport) {
                window.visualViewport.addEventListener('resize', this.syncViewport);
                window.visualViewport.addEventListener('scroll', this.syncViewport);
            }

            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    this.classList.add('is-open');
                    this.dialog.focus({
                        preventScroll: true
                    });
                });
            });

            this.track('popup_shown');
        }

        close() {
            if (!this.classList.contains('is-open')) return;

            if (!this.revealed) {
                writeStore('localStorage', KEYS.dismissed, String(Date.now()));
                this.track('popup_dismissed');
            }

            this.classList.remove('is-open');
            if (window.visualViewport) {
                window.visualViewport.removeEventListener('resize', this.syncViewport);
                window.visualViewport.removeEventListener('scroll', this.syncViewport);
            }
            setTimeout(() => this.setAttribute('hidden', ''), 300);

            if (this.lastFocused && typeof this.lastFocused.focus === 'function') {
                this.lastFocused.focus({
                    preventScroll: true
                });
            }
        }

        // Pins the popup to the visible area so it stays usable while the keyboard is open.
        syncViewport() {
            const viewport = window.visualViewport;
            if (!viewport) return;
            this.style.top = `${viewport.offsetTop}px`;
            this.style.height = `${viewport.height}px`;
            // When the whole sheet no longer fits (keyboard open), the phone step drops the ticket.
            // The full height is only measured while the ticket is showing, so the class can't flip back and forth.
            if (!this.classList.contains('is-compact')) {
                this.fullHeight = this.closeRow.offsetHeight + this.body.scrollHeight;
            }
            this.classList.toggle('is-compact', viewport.height < this.fullHeight);
        }

        containScroll(event) {
            const insideBody = this.body.contains(event.target);
            const bodyScrolls = this.body.scrollHeight > this.body.clientHeight;
            if (!insideBody || !bodyScrolls) event.preventDefault();
        }

        onKeydown(event) {
            if (event.key === 'Escape') {
                this.close();
                return;
            }
            if (event.key !== 'Tab') return;

            const focusable = Array.from(this.dialog.querySelectorAll('button, input, a[href]')).filter(
                (el) => !el.disabled && el.offsetParent !== null
            );
            if (!focusable.length) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && (document.activeElement === first || document.activeElement === this.dialog)) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }

        // Typing clears any error and shows the tick once the number is valid.
        onPhoneInput() {
            const digits = cleanPhoneInput(this.phoneInput.value);
            if (this.phoneInput.value !== digits) this.phoneInput.value = digits;

            this.setPhoneMessage('');
            this.phoneField.classList.toggle('is-valid', !phoneError(digits));
            this.revealBtn.classList.toggle('is-idle', !digits);
        }

        // Shows the error under the field, or the hint when error is empty.
        setPhoneMessage(error) {
            const message = this.phoneMessage;
            message.textContent = error ? message.dataset[`error${error[0].toUpperCase()}${error.slice(1)}`] : message.dataset.hint;
            message.classList.toggle('is-error', Boolean(error));
            this.phoneField.classList.toggle('is-invalid', Boolean(error));
            this.phoneInput.setAttribute('aria-invalid', error ? 'true' : 'false');
        }

        setStep(step) {
            this.dataset.step = step;
            this.body.scrollTop = 0;
        }

        onSubmit(event) {
            event.preventDefault();
            if (this.revealed) return;

            const digits = cleanPhoneInput(this.phoneInput.value);
            const error = phoneError(digits);
            if (error) {
                this.phoneField.classList.remove('is-valid');
                this.setPhoneMessage(error);
                this.phoneInput.focus();
                return;
            }

            this.reveal({
                phone: normalizePhone(digits)
            });
        }

        reveal(details) {
            this.revealed = true;
            this.revealBtn.disabled = true;
            writeStore('localStorage', KEYS.claimed, String(Date.now()));

            this.codeEl.textContent = this.code;
            this.phoneInput.blur();
            this.setStep('revealed');
            this.copyBtn.focus({
                preventScroll: true
            });

            this.track('popup_revealed');

            // The coupon is already on screen; saving the lead must never block or undo that.
            this.enqueueLead({
                phone: details.phone,
                coupon_code: this.code,
                created_at: new Date().toISOString(),
                page_url: window.location.href,
                page_type: this.dataset.pageType,
                utm: parseUtm(window.location.search),
                device_type: this.deviceType(),
                pincode: sitePincode(),
            });
        }

        deviceType() {
            return window.matchMedia('(max-width: 749px)').matches ? 'mobile' : 'desktop';
        }

        readQueue() {
            try {
                return pruneQueue(JSON.parse(readStore('localStorage', KEYS.pending) || '[]'), Date.now());
            } catch (e) {
                return [];
            }
        }

        writeQueue(queue) {
            writeStore('localStorage', KEYS.pending, JSON.stringify(queue));
        }

        enqueueLead(lead) {
            if (!this.endpoint) {
                console.warn('Offer popup: no lead endpoint is set, so this lead was not saved.');
                return;
            }
            this.writeQueue(pruneQueue(this.readQueue().concat(lead), Date.now()));
            this.flushQueue();
        }

        async flushQueue(attempt = 0) {
            if (!this.endpoint || this.flushing) return;
            this.flushing = true;

            let failed = false;
            for (const lead of this.readQueue()) {
                let drop = false;
                try {
                    const response = await fetch(this.endpoint, {
                        method: 'POST',
                        // text/plain keeps this a simple request (no CORS preflight), which Apps Script endpoints require.
                        headers: {
                            'Content-Type': 'text/plain;charset=utf-8'
                        },
                        body: JSON.stringify(lead),
                        keepalive: true,
                    });
                    // A rejected payload will never succeed on retry; anything else is worth another try.
                    const rejected = response.status >= 400 && response.status < 500 && ![408, 429].includes(response.status);
                    drop = response.ok || rejected;
                } catch (e) {
                    drop = false;
                }

                if (drop) {
                    this.writeQueue(this.readQueue().filter((item) => item.created_at !== lead.created_at));
                } else {
                    failed = true;
                }
            }

            this.flushing = false;
            // Out of retries here means the lead stays queued and is sent on the next page load.
            if (failed && attempt < RETRY_DELAYS_MS.length) {
                setTimeout(() => this.flushQueue(attempt + 1), RETRY_DELAYS_MS[attempt]);
            }
        }

        async copyCode() {
            let copied = false;
            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(this.code);
                    copied = true;
                }
            } catch (e) {
                copied = false;
            }
            if (!copied) copied = this.legacyCopy();

            this.track('popup_code_copied', {
                copied
            });

            if (copied) {
                this.copyBtn.classList.add('is-copied');
                this.copyLabel.textContent = this.copyLabel.dataset.copiedLabel;
                this.copyStatus.textContent = '';
                clearTimeout(this.copyTimer);
                this.copyTimer = setTimeout(() => {
                    this.copyBtn.classList.remove('is-copied');
                    this.copyLabel.textContent = '';
                }, 2000);
                return;
            }

            // Clipboard is blocked (some in-app browsers): select the code so it can be copied by hand.
            const range = document.createRange();
            range.selectNodeContents(this.codeEl);
            const selection = window.getSelection();
            selection.removeAllRanges();
            selection.addRange(range);
            this.copyStatus.textContent = this.copyBtn.dataset.manualHint;
        }

        legacyCopy() {
            const helper = document.createElement('textarea');
            helper.value = this.code;
            helper.setAttribute('readonly', '');
            helper.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
            this.dialog.appendChild(helper);
            helper.select();
            let copied = false;
            try {
                copied = document.execCommand('copy');
            } catch (e) {
                copied = false;
            }
            helper.remove();
            return copied;
        }

        track(name, extra) {
            const props = Object.assign({
                    page_type: this.dataset.pageType,
                    page_url: window.location.href,
                    device_type: this.deviceType(),
                    coupon_code: this.code,
                },
                extra
            );

            try {
                if (window.clevertap && window.clevertap.event) window.clevertap.event.push(name, props);
            } catch (e) {
                console.log(e);
            }
            try {
                window.dataLayer = window.dataLayer || [];
                window.dataLayer.push(Object.assign({
                    event: name
                }, props));
            } catch (e) {
                console.log(e);
            }
        }
    }

    root.customElements.define('offer-popup', OfferPopup);
})(typeof window !== 'undefined' ? window : globalThis);