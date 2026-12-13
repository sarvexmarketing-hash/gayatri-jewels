import {
    t
} from "./chunk.document_DMcRsBXN.esm.js";
import {
    t as e
} from "./chunk.window_CAbVMZox.esm.js";
import "./chunk.init_CDxPKraB.esm.js";
import {
    S as n,
    T as r,
    _ as o,
    g as i,
    i as s,
    j as a,
    k as c,
    l as u,
    r as d,
    t as l,
    w as p
} from "./chunk.register_ByoCu61X.esm.js";
import {
    n as m
} from "./chunk.useUserRecognitionSignal_DuqHBBBf.esm.js";
import {
    i as f,
    n as _,
    r as h
} from "./chunk.storage_n5jjEbMM.esm.js";
import {
    t as y
} from "./chunk.hooks_llwQApgX.esm.js";
import {
    n as g
} from "./chunk.authorize_DINGMyE5.esm.js";
import {
    t as v
} from "./chunk.useEventListener_CuzH5KV0.esm.js";
const w = "signInWithShop:cartSyncTransferAttemptedAt",
    S = "signInWithShop:cartSyncNextRecognitionAt",
    b = "signInWithShop:cartSyncTransferCompletedAt";

function j({
    now: t = Date.now(),
    recognitionTtlSeconds: e
} = {}) {
    const {
        source: n,
        windowMs: r
    } = function(t) {
        if (!("number" == typeof t && Number.isFinite(t) && t > 0)) return {
            source: "default",
            windowMs: 3e5
        };
        const e = Math.round(1e3 * t);
        return e > 2592e6 ? {
            source: "server_clamped",
            windowMs: 2592e6
        } : {
            source: "server",
            windowMs: e
        }
    }(e), o = h(S, `${t+r}`);
    return o && _(b), {
        stored: o,
        windowMs: r,
        windowSource: n
    }
}

function k(t, e) {
    if (null === t || "" === t) return {
        status: "missing"
    };
    const n = Number(t);
    return !Number.isFinite(n) || n <= 0 ? {
        status: "invalid"
    } : n > e ? {
        status: "future"
    } : {
        status: "valid",
        timestamp: n
    }
}

function T({
    now: t = Date.now()
} = {}) {
    const {
        ok: e,
        value: n
    } = f(S), {
        ok: r,
        value: o
    } = f(w);
    if (!e || !r) return {
        reason: "read_storage_unavailable",
        shouldAttempt: !1
    };
    const i = function(t, e) {
        if (null === t || "" === t) return "missing";
        const n = Number(t);
        return !Number.isFinite(n) || n <= 0 || n - e > 2592e6 ? "invalid" : n > e ? "active" : "passed"
    }(n, t);
    let s;
    if ("active" === i) return {
        reason: "timestamp_within_ttl",
        shouldAttempt: !1,
        step: "completed"
    };
    if ("passed" === i) s = {
        reason: "timestamp_expired",
        shouldAttempt: !0,
        step: "completed"
    };
    else if ("invalid" === i) s = {
        reason: "timestamp_invalid",
        shouldAttempt: !0,
        step: "completed"
    };
    else if (function(t) {
            const {
                ok: e,
                value: n
            } = f(b);
            if (!e) return !1;
            const r = k(n, t);
            return "valid" === r.status && t - r.timestamp < 3e5
        }(t)) return {
        reason: "timestamp_within_ttl",
        shouldAttempt: !1,
        step: "completed"
    };
    const a = k(o, t);
    var c;
    return "missing" === a.status ? null !== (c = s) && void 0 !== c ? c : {
        reason: "no_prior_attempt",
        shouldAttempt: !0
    } : "invalid" === a.status ? {
        reason: "timestamp_invalid",
        shouldAttempt: !0,
        step: "attempted"
    } : "future" === a.status ? {
        reason: "timestamp_in_future",
        shouldAttempt: !0,
        step: "attempted"
    } : t - a.timestamp >= 3e5 ? {
        reason: "timestamp_expired",
        shouldAttempt: !0,
        step: "attempted"
    } : {
        reason: "timestamp_within_ttl",
        shouldAttempt: !1,
        step: "attempted"
    }
}
const A = "cart:update",
    z = new WeakMap;

function E(t) {
    const e = z.get(t);
    if (e) return e;
    let n = 0;
    t.addEventListener("submit", (({
        target: t
    }) => {
        t instanceof Element && t.closest("product-form-component") && (n += 1)
    }), !0), t.addEventListener(A, (t => {
        var e;
        "product-form-component" === (null === (e = t.detail) || void 0 === e || null === (e = e.data) || void 0 === e ? void 0 : e.source) && n > 0 && (n -= 1)
    }));
    const r = () => n > 0;
    return z.set(t, r), r
}
const I = "_su_rec",
    x = [I, "_su_rec_id"];

function C() {
    var t, n, r;
    const o = null === (t = e.Shopify) || void 0 === t || null === (t = t.SignInWithShop) || void 0 === t ? void 0 : t.User;
    return !0 === (null == o ? void 0 : o.redirectedFromShopSur) && !0 === (null == o ? void 0 : o.recognized) && ! function() {
        const t = e.performance;
        if ("function" != typeof(null == t ? void 0 : t.getEntriesByType)) return !1;
        const [n] = t.getEntriesByType("navigation");
        return "reload" === (null == n ? void 0 : n.type) || "back_forward" === (null == n ? void 0 : n.type)
    }() && new URLSearchParams(null !== (n = null === (r = e.location) || void 0 === r ? void 0 : r.search) && void 0 !== n ? n : "").has(I)
}

function D(t) {
    var e;
    if (null === t) return "null";
    if (Array.isArray(t)) return "Array";
    const n = null == t || null === (e = t.constructor) || void 0 === e ? void 0 : e.name;
    return "string" == typeof n && "" !== n ? n : typeof t
}

function M(t) {
    const e = {
        type: D(t),
        typeofValue: typeof t
    };
    if ("object" == typeof t && null !== t) {
        e.ownKeys = Object.keys(t).slice(0, 20), e.prototypeTag = Object.prototype.toString.call(t);
        const {
            code: n,
            name: r,
            status: o
        } = t;
        void 0 !== n && (e.code = String(n)), void 0 !== r && (e.name = String(r)), void 0 !== o && (e.status = String(o))
    }
    return e
}

function N(t) {
    if (t instanceof Error) return t;
    if ("string" == typeof t) return new Error(t);
    if ("object" == typeof t && null !== t) {
        const {
            message: e
        } = t;
        return "string" == typeof e && "" !== e ? new Error(e) : new Error(`Non-Error rejection (${D(t)})`)
    }
    return new Error(String(t))
}

function P(t, e) {
    return 429 === function(t) {
        if ("object" != typeof t || null === t) return;
        const {
            code: e,
            status: n
        } = t;
        for (const t of [n, e]) {
            const e = "string" == typeof t ? Number(t) : t;
            if ("number" == typeof e && Number.isFinite(e)) return e
        }
    }(t) || /too many requests|rate.?limit/i.test(e.message)
}

function U({
    cartUiHydration: o,
    onComplete: s,
    source: d
}) {
    const {
        notify: l
    } = i(), {
        recordCounter: p,
        recordHistogram: f
    } = u(), _ = m(), h = n(Date.now()).current, y = n(!1), w = n(null), S = !0 === o;
    r((() => {
        S && E(t)
    }), [S]);
    const b = c((t => {
        if (!S) return;
        w.current || (w.current =
            import ("./chunk.coordinator_AJx8OfPs.en.esm.js").then((({
                createCartUiHydrationCoordinator: t
            }) => t({
                recordCounter: p,
                reportError: (t, e) => l(N(t), e)
            }))).catch((() => {
                const e = {
                    outcome: "error",
                    phase: "load",
                    theme: "none",
                    trigger: t.trigger
                };
                p("shop_js_cart_sync_cart_ui_hydration", {
                    attributes: e
                })
            })));
        const e = w.current;
        (async () => {
            const n = await e;
            null == n || n(t)
        })()
    }), [S, l, p]);
    a((() => {
        S && C() && b({
            trigger: "su_rec"
        })
    }), [S, b]);
    const j = c((t => {
            if (["blocked", "completed"].includes(t.type)) {
                if (y.current || (f("shop_js_iframe_load_duration", {
                        value: Date.now() - h
                    }), y.current = !0), "blocked" === t.type) return p("shop_js_cart_sync_finalize_blocked"), void(null == s || s());
                if ("completed" === t.type) {
                    if ("boolean" == typeof t.recognized) return p("shop_js_cart_sync_finalize_skipped", {
                        attributes: {
                            recognized: t.recognized
                        }
                    }), null == s || s("number" == typeof t.recognition_ttl_seconds ? {
                        recognitionTtlSeconds: t.recognition_ttl_seconds
                    } : void 0), _({
                        recognized: t.recognized
                    }), void(!0 === t.cart_set && b({
                        trigger: "cart_set"
                    }));
                    p("shop_js_cart_sync_finalize_fetch");
                    const n = Date.now();
                    ! function({
                        onError: t,
                        onResolve: n
                    }) {
                        fetch(`${e.location.origin}/services/login_with_shop/buyer/finalize`).then((async e => {
                            try {
                                await n(e)
                            } catch (e) {
                                t(e, "resolve")
                            }
                        }), (e => t(e, "fetch")))
                    }({
                        onError: (t, e) => {
                            const n = N(t),
                                r = !(t instanceof Error),
                                o = "fetch" === e && P(t, n);
                            p("shop_js_cart_sync_finalize_error", {
                                attributes: {
                                    phase: e,
                                    rateLimited: o,
                                    nonErrorRejection: r
                                }
                            }), o || "fetch" === e && r || l(n, {
                                metadata: {
                                    cartSyncFinalize: {
                                        phase: e,
                                        ...M(t)
                                    }
                                }
                            })
                        },
                        onResolve: async t => {
                            const {
                                status: e
                            } = t;
                            if (f("shop_js_fetch_duration", {
                                    attributes: {
                                        action: "shop_user_recognition_finalize"
                                    },
                                    value: Date.now() - n
                                }), p("shop_js_cart_sync_finalize_resolve", {
                                    attributes: {
                                        status: e
                                    }
                                }), 200 === e) {
                                const e = await t.json().catch((() => null)),
                                    n = "number" == typeof(null == e ? void 0 : e.recognition_ttl_seconds) ? e.recognition_ttl_seconds : void 0;
                                null == s || s(void 0 === n ? void 0 : {
                                    recognitionTtlSeconds: n
                                }), _({
                                    recognized: !0 === (null == e ? void 0 : e.recognized)
                                })
                            }
                        }
                    })
                }
            }
        }), [_, h, l, s, p, f, b]),
        {
            destroy: k
        } = v({
            allowedOrigins: [g, e.location.origin],
            handler: j,
            source: d
        });
    return {
        destroy: k
    }
}

function L({
    analyticsTraceId: t,
    shopDomain: e,
    storefrontProxied: n,
    targetOrigin: r
}) {
    const o = function({
        analyticsTraceId: t,
        shopDomain: e,
        storefrontProxied: n,
        targetOrigin: r
    }) {
        return new URLSearchParams({
            analytics_trace_id: t,
            target_origin: r,
            client_handle: e,
            ...n ? {
                sf_proxied: "1"
            } : {}
        })
    }({
        analyticsTraceId: t,
        shopDomain: e,
        storefrontProxied: n,
        targetOrigin: r
    });
    return `${g}/pay/hop?${o}`
}

function O({
    reason: t,
    step: e
}) {
    const n = {
        reason: t
    };
    return e && (n.step = e), n
}
const R = ({
    cartUiHydration: t,
    storefrontProxied: r
}) => {
    const i = "without-iframe" !== t,
        {
            log: s,
            recordCounter: d
        } = u(),
        l = n(null),
        m = n(""),
        f = n(r);
    f.current = r;
    const {
        analyticsData: {
            analyticsTraceId: g
        }
    } = y(), v = c((t => {
        const {
            reason: e,
            step: n
        } = t, r = O(t);
        d("shop_js_cart_sync_transfer_session_skipped", {
            attributes: r
        });
        s({
            body: "write_storage_failed" === e ? `ShopCartSync transfer session ${n} timestamp could not be written` : "ShopCartSync transfer session skipped",
            attributes: {
                analyticsTraceId: g,
                ...r
            }
        })
    }), [g, s, d]), S = c((t => {
        d("shop_js_cart_sync_transfer_session_attempted", {
            attributes: O(t)
        })
    }), [d]), b = c((t => {
        const {
            stored: e,
            windowMs: n,
            windowSource: r
        } = j({
            recognitionTtlSeconds: null == t ? void 0 : t.recognitionTtlSeconds
        });
        e ? (d("shop_js_cart_sync_next_recognition_stored", {
            attributes: {
                source: r
            }
        }), s({
            body: "ShopCartSync recognition TTL applied",
            attributes: {
                analyticsTraceId: g,
                appliedWindowMs: n,
                recognitionTtlSeconds: null == t ? void 0 : t.recognitionTtlSeconds,
                windowSource: r
            }
        }), _(w)) : v({
            reason: "write_storage_failed",
            step: "completed"
        })
    }), [g, s, d, v]), {
        destroy: k
    } = U({
        cartUiHydration: "with-iframe" === t || "without-iframe" === t,
        onComplete: b,
        source: l
    });
    a((() => {
        const t = l.current;
        return () => {
            t && k()
        }
    }), [k]);
    const A = p((() => {
        var t, n;
        if (m.current) return m.current;
        const r = e.location.origin,
            o = null === (t = e.Shopify) || void 0 === t ? void 0 : t.shop;
        if (!o) return s({
            body: "Missing Shopify domain from window.Shopify",
            attributes: {
                analyticsTraceId: g,
                domain: r
            }
        }), "";
        if ((null === (n = e.Shopify) || void 0 === n ? void 0 : n.designMode) || !i) return "";
        const a = T();
        if (!a.shouldAttempt) return v(a), "";
        if (!h("signInWithShop:cartSyncTransferAttemptedAt", `${Date.now()}`)) return v({
            reason: "write_storage_failed",
            step: "attempted"
        }), "";
        S(a);
        const c = L({
            analyticsTraceId: g,
            shopDomain: o,
            storefrontProxied: f.current,
            targetOrigin: r
        });
        return m.current = c, c
    }), [g, i, s, S, v]);
    return o("iframe", {
        "aria-hidden": "true",
        "data-testid": "shop-cart-sync-iframe",
        ref: l,
        src: A,
        style: {
            display: "none"
        },
        tabIndex: -1,
        title: "Shop Pay cart sync"
    })
};
l((({
    element: t,
    ...e
}) => o(d, {
    element: t,
    featureName: "ShopCartSync",
    children: o(s, {
        children: o(R, { ...e
        })
    })
})), {
    name: "shop-cart-sync",
    props: {
        cartUiHydration: "string",
        storefrontProxied: "boolean"
    },
    shadow: "open"
});
export {
    E as i, C as n, A as r, x as t
};
import "./chunk.casing_U_9x-Om3.esm.js";
import "./chunk.v4_C3N_0s0v.esm.js";
import "./chunk.networkErrorMessages_Du380vAr.esm.js";
import "./chunk.utils_DutSSBUO.esm.js";
import "./chunk.validators_BbO3UEjF.esm.js";
//# sourceMappingURL=client.shop-cart-sync_B4_sSXUF.en.esm.js.map