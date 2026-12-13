import {
    t
} from "./chunk.document_DMcRsBXN.esm.js";
import {
    t as r
} from "./chunk.window_CAbVMZox.esm.js";
import "./chunk.init_CDxPKraB.esm.js";
import {
    n as e,
    v as n
} from "./chunk.register_ByoCu61X.esm.js";
import {
    n as o
} from "./chunk.networkErrorMessages_Du380vAr.esm.js";
import {
    n as i
} from "./client.shop-cart-sync_B4_sSXUF.en.esm.js";
import {
    t as s
} from "./chunk.defineInitFunction_DyjeAYT_.esm.js";
async function c() {
    if (a()) return !1;
    if ("userAgentData" in o && o.userAgentData) try {
        return (o.userAgentData.brands || []).some((({
            brand: t
        }) => /chrome|edge|chromium/i.test(t)))
    } catch (t) {}
    return !(void 0 === o || !o.userAgent) && function() {
        const t = o.userAgent;
        if (a()) return !1;
        const r = /(chrome|crios)\/([\w.]+)/i.test(t),
            e = /(edg|edge|edga|edgios)\/([\w.]+)/i.test(t),
            n = /(opr|opera|brave|vivaldi)\/([\w.]+)/i.test(t);
        return (r || e) && !n
    }()
}

function a() {
    const t = o.userAgent;
    return /iphone|ipad|ipod|crios|edgios/i.test(t)
}
const u = "cart-ui-hydration";
async function d(o) {
    const s = new n("initShopCartSync"),
        a = !0 === (null == o ? void 0 : o.cartUiHydration);
    try {
        let n, s = !1;
        const d = await c(),
            f = function(t, r) {
                if (t) return r ? "with-iframe" : i() ? "without-iframe" : void 0
            }(a, d);
        if (!d && "without-iframe" !== f) return;
        n = t.querySelector("shop-cart-sync"), n || (n = e("shop-cart-sync"), s = !0), f ? n.setAttribute(u, f) : n.removeAttribute(u),
            function(t) {
                const {
                    hostname: e,
                    origin: n
                } = r.location, o = e.replace(/\.$/, "").toLowerCase();
                if (!t || "null" === n || !o || "localhost" === o || o.endsWith(".localhost") || m.test(o) && h.test(o)) return !1;
                try {
                    return atob(t).toLowerCase() !== o
                } catch (t) {
                    return !1
                }
            }(null == o ? void 0 : o.backendHost) && n.setAttribute("storefront-proxied", ""), s && t.body.appendChild(n)
    } catch (t) {
        t instanceof Error && s.notify(t)
    }
}
const m = /^(?:(?:25[0-5]|2[0-4]\d|1?\d?\d)\.){3}(?:25[0-5]|2[0-4]\d|1?\d?\d)$/,
    h = /^(?:127\.|0\.0\.0\.0$|10\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.)/;
s("initShopCartSync", d);
import "./chunk.casing_U_9x-Om3.esm.js";
import "./chunk.v4_C3N_0s0v.esm.js";
import "./chunk.utils_DutSSBUO.esm.js";
import "./chunk.useUserRecognitionSignal_DuqHBBBf.esm.js";
import "./chunk.storage_n5jjEbMM.esm.js";
import "./chunk.hooks_llwQApgX.esm.js";
import "./chunk.authorize_DINGMyE5.esm.js";
import "./chunk.useEventListener_CuzH5KV0.esm.js";
import "./chunk.validators_BbO3UEjF.esm.js";
//# sourceMappingURL=client.init-shop-cart-sync_UPsQUopj.en.esm.js.map