/* clarity-js v0.8.78: https://github.com/microsoft/clarity (License: MIT) */
var ClarityWebMcp = function(t) {
    "use strict";
    var e, n, o, r;

    function c() {
        var t, e, n = [];
        for (t = 0; t < arguments.length; t++) n[t] = arguments[t];
        e = window.clarity("time"), window.clarity("queue", function(t, e, n) {
            if (n || 2 === arguments.length)
                for (var o, r = 0, c = e.length; r < c; r++) !o && r in e || (o || (o = Array.prototype.slice.call(e, 0, r)), o[r] = e[r]);
            return t.concat(o || Array.prototype.slice.call(e))
        }([e, 54], n, !0))
    }

    function i() {
        var t, i, a, f, l, u, d, _, p;
        if ("undefined" != typeof window && "undefined" != typeof document && (t = window.clarity, !r && "function" == typeof t)) {
            i = [], f = 0;
            try {
                if ("function" != typeof(a = t("measure", (function(t) {
                        try {
                            if (! function(t, o) {
                                    if ("string" != typeof o || o.length > n || 0 === o.length) return !1;
                                    var r = e[o];
                                    return c(t, "number" == typeof r ? r : o), !0
                                }("toolactivated" === t.type ? 1 : 2, t.toolName)) return;
                            ++f === o && (s(), c(3))
                        } catch (t) {
                            s()
                        }
                    })))) return;
                if (t("register", (function() {
                        s(), r = !1
                    })), r = !0, "function" == typeof(null == (l = document.modelContext) ? void 0 : l.addEventListener))
                    for (u = 0, d = ["toolactivated", "toolcancel"]; u < d.length; u++)(p = "on".concat(_ = d[u]) in l ? l : window).addEventListener(_, a), i.push([p, _])
            } catch (t) {
                s()
            }
        }

        function s() {
            var t, e, n, o, r;
            if (a)
                for (t = 0, e = i; t < e.length; t++) o = (n = e[t])[0], r = n[1], o.removeEventListener(r, a);
            i.length = 0
        }
    }
    return e = {
        __proto__: null,
        add_to_cart: 1,
        browse_store: 2,
        cancel_cart: 3,
        get_cart: 4,
        get_product: 5,
        get_ucp_profile: 6,
        manage_orders: 7,
        proceed_to_checkout: 8,
        search_catalog: 9,
        search_shop_policies_and_faqs: 10,
        show_variant: 11,
        update_cart_lines: 12
    }, n = 128, o = 100, r = !1, i(), t.start = i, t
}({});