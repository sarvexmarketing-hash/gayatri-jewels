(() => {
    var ui = Object.create;
    var pt = Object.defineProperty,
        di = Object.defineProperties,
        fi = Object.getOwnPropertyDescriptor,
        vi = Object.getOwnPropertyDescriptors,
        hi = Object.getOwnPropertyNames,
        Bt = Object.getOwnPropertySymbols,
        gi = Object.getPrototypeOf,
        xt = Object.prototype.hasOwnProperty,
        yi = Object.prototype.propertyIsEnumerable;
    var Kt = (S, s, C) => s in S ? pt(S, s, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
            value: C
        }) : S[s] = C,
        Wt = (S, s) => {
            for (var C in s || (s = {})) xt.call(s, C) && Kt(S, C, s[C]);
            if (Bt)
                for (var C of Bt(s)) yi.call(s, C) && Kt(S, C, s[C]);
            return S
        },
        Ht = (S, s) => di(S, vi(s));
    var Oe = (S, s, C) => () => {
        if (C) throw C[0];
        try {
            return S && (s = S(S = 0)), s
        } catch (Z) {
            throw C = [Z], Z
        }
    };
    var pi = (S, s) => () => {
        try {
            return s || S((s = {
                exports: {}
            }).exports, s), s.exports
        } catch (C) {
            throw s = 0, C
        }
    };
    var Si = (S, s, C, Z) => {
        if (s && typeof s == "object" || typeof s == "function")
            for (let x of hi(s)) !xt.call(S, x) && x !== C && pt(S, x, {
                get: () => s[x],
                enumerable: !(Z = fi(s, x)) || Z.enumerable
            });
        return S
    };
    var _i = (S, s, C) => (C = S != null ? ui(gi(S)) : {}, Si(s || !S || !S.__esModule ? pt(C, "default", {
        value: S,
        enumerable: !0
    }) : C, S));
    var Jt = (S, s, C) => new Promise((Z, x) => {
        var $e = L => {
                try {
                    o(C.next(L))
                } catch (ce) {
                    x(ce)
                }
            },
            h = L => {
                try {
                    o(C.throw(L))
                } catch (ce) {
                    x(ce)
                }
            },
            o = L => L.done ? Z(L.value) : Promise.resolve(L.value).then($e, h);
        o((C = C.apply(S, s)).next())
    });
    var Zt, Yt = Oe(() => {
        Zt = "WebPixel::Render"
    });
    var St, Qt = Oe(() => {
        Yt();
        St = S => shopify.extend(Zt, S)
    });
    var Vt = Oe(() => {
        Qt()
    });
    var $t = Oe(() => {
        Vt()
    });
    var Ci, zt, Xt = Oe(() => {
        Ci = (function() {
            "use strict";

            function S(a, e, t, r, i, n, l) {
                try {
                    var c = a[n](l),
                        g = c.value
                } catch (v) {
                    t(v);
                    return
                }
                c.done ? e(g) : Promise.resolve(g).then(r, i)
            }

            function s(a) {
                return function() {
                    var e = this,
                        t = arguments;
                    return new Promise(function(r, i) {
                        var n = a.apply(e, t);

                        function l(g) {
                            S(n, r, i, l, c, "next", g)
                        }

                        function c(g) {
                            S(n, r, i, l, c, "throw", g)
                        }
                        l(void 0)
                    })
                }
            }

            function C(a, e, t) {
                return e in a ? Object.defineProperty(a, e, {
                    value: t,
                    enumerable: !0,
                    configurable: !0,
                    writable: !0
                }) : a[e] = t, a
            }

            function Z(a, e) {
                var t = Object.keys(a);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(a);
                    e && (r = r.filter(function(i) {
                        return Object.getOwnPropertyDescriptor(a, i).enumerable
                    })), t.push.apply(t, r)
                }
                return t
            }

            function x(a) {
                for (var e = 1; e < arguments.length; e++) {
                    var t = arguments[e] != null ? arguments[e] : {};
                    e % 2 ? Z(Object(t), !0).forEach(function(r) {
                        C(a, r, t[r])
                    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(a, Object.getOwnPropertyDescriptors(t)) : Z(Object(t)).forEach(function(r) {
                        Object.defineProperty(a, r, Object.getOwnPropertyDescriptor(t, r))
                    })
                }
                return a
            }
            var $e = 0;

            function h(a) {
                return "__private_" + $e++ + "_" + a
            }

            function o(a, e) {
                if (!Object.prototype.hasOwnProperty.call(a, e)) throw new TypeError("attempted to use private field on non-instance");
                return a
            }
            var L = "clevertap-prod.com",
                ce = "https:",
                rr = "eu1",
                ke = h("mode"),
                Ae = h("browser");
            class ir {
                constructor() {
                    Object.defineProperty(this, ke, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, Ae, {
                        writable: !0,
                        value: void 0
                    })
                }
                set mode(e) {
                    o(this, ke)[ke] = e
                }
                get mode() {
                    return o(this, ke)[ke]
                }
                set browser(e) {
                    o(this, Ae)[Ae] = e
                }
                get browser() {
                    return o(this, Ae)[Ae]
                }
            }
            var m = new ir,
                Le = h("accountId"),
                we = h("region"),
                De = h("targetDomain"),
                Te = h("dcSdkversion"),
                Ie = h("token");
            class or {
                constructor() {
                    var {
                        id: e
                    } = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "", r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : L, i = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "";
                    Object.defineProperty(this, Le, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, we, {
                        writable: !0,
                        value: ""
                    }), Object.defineProperty(this, De, {
                        writable: !0,
                        value: L
                    }), Object.defineProperty(this, Te, {
                        writable: !0,
                        value: ""
                    }), Object.defineProperty(this, Ie, {
                        writable: !0,
                        value: ""
                    }), this.id = e, t && (this.region = t), r && (this.targetDomain = r), i && (this.token = i)
                }
                get id() {
                    return o(this, Le)[Le]
                }
                set id(e) {
                    o(this, Le)[Le] = e
                }
                get region() {
                    return o(this, we)[we]
                }
                set region(e) {
                    o(this, we)[we] = e
                }
                get dcSDKVersion() {
                    return o(this, Te)[Te]
                }
                set dcSDKVersion(e) {
                    o(this, Te)[Te] = e
                }
                get targetDomain() {
                    return o(this, De)[De]
                }
                set targetDomain(e) {
                    o(this, De)[De] = e
                }
                get token() {
                    return o(this, Ie)[Ie]
                }
                set token(e) {
                    o(this, Ie)[Ie] = e
                }
                get finalTargetDomain() {
                    return this.region ? "".concat(this.region, ".").concat(this.targetDomain) : this.targetDomain === L ? "".concat(rr, ".").concat(this.targetDomain) : this.targetDomain
                }
                get endpoint() {
                    return m.mode === "SHOPIFY" ? "shopifyAppPixel" : "a"
                }
                get dataPostPEURL() {
                    return "".concat(ce, "//").concat(this.finalTargetDomain, "/defineVars")
                }
                get dataPostURL() {
                    return "".concat(ce, "//").concat(this.finalTargetDomain, "/").concat(this.endpoint, "?t=96")
                }
                get recorderURL() {
                    return "".concat(ce, "//").concat(this.finalTargetDomain, "/r?r=1")
                }
                get emailURL() {
                    return "".concat(ce, "//").concat(this.finalTargetDomain, "/e?r=1")
                }
            }
            var _t = new RegExp(`^\\s+|\\.|:|\\$|'|"|\\\\|\\s+$`, "g"),
                ar = new RegExp(`^\\s+|'|"|\\\\|\\s+$`, "g"),
                Ct = new RegExp("'", "g"),
                Pt = "clear",
                rt = "Charged ID",
                ze = "WZRK_CHARGED_ID",
                M = "WZRK_G",
                ve = "WZRK_K",
                me = "WZRK_CAMP",
                nr = "WZRK_CAMP_G",
                Et = "WZRK_S",
                mt = 1200,
                Ne = "WZRK_EV",
                Me = "WZRK_META",
                Xe = "WZRK_PR",
                sr = "WZRK_ACCOUNT_ID",
                he = "WZRK_ARP",
                ue = "WZRK_L",
                lr = "WZRK_LOG_LEVEL",
                cr = "WZRK_WPR",
                ur = ":OO",
                it = "useIP",
                Rt = "WZRK_X",
                bt = 100,
                Ot = "isOUL",
                kt = "push",
                At = 86400 * 365,
                dr = 200,
                fr = "Notification Viewed",
                vr = "Notification Clicked",
                ge = "WZRK_FPU",
                hr = "WZRK_PSD",
                ot = 1e3,
                gr = 1e3 * 60 * 10,
                yr = "wzrk_fetch",
                Lt = "WZRK_BLOCK",
                pr = "WZRK_ISOLATE_SD",
                Sr = ["Stayed", "UTM Visited", "App Launched", "Notification Sent", fr, vr],
                je = a => typeof a == "string" || a instanceof String,
                j = a => Object.prototype.toString.call(a) === "[object Object]",
                Ue = a => typeof a == "object" && a instanceof Date,
                ye = a => {
                    for (var e in a)
                        if (a.hasOwnProperty(e)) return !1;
                    return !0
                },
                wt = a => !isNaN(parseFloat(a)) && isFinite(a),
                _r = a => /^-?[\d.]+(?:e-?\d+)?$/.test(a) && typeof a == "number",
                A = a => !(a == null || a === "undefined"),
                Dt = (a, e) => {
                    if (typeof a == "object") {
                        for (var t in a)
                            if (a.hasOwnProperty(t)) {
                                var r = Dt(a[t], e),
                                    i = void 0;
                                i = at(t, _t), i.length > 1024 && (i = i.substring(0, 1024), e.reportError(520, i + "... length exceeded 1024 chars. Trimmed.")), delete a[t], a[i] = r
                            }
                    } else {
                        var n;
                        return je(a) ? (n = at(a, ar), n.length > 1024 && (n = n.substring(0, 1024), e.reportError(521, n + "... length exceeded 1024 chars. Trimmed."))) : n = a, n
                    }
                    return a
                },
                at = (a, e) => a.replace(e, "");
            class Cr {
                static saveAsync(e, t) {
                    return s(function*() {
                        if (!e || !t) return !1;
                        try {
                            return yield m.browser.localStorage.setItem(e, typeof t == "string" ? t : JSON.stringify(t)), !0
                        } catch (r) {
                            return !1
                        }
                    })()
                }
                static readAsync(e) {
                    return s(function*() {
                        if (!e) return !1;
                        var t = null;
                        try {
                            t = yield m.browser.localStorage.getItem(e)
                        } catch (r) {}
                        if (t != null) try {
                            t = JSON.parse(t)
                        } catch (r) {}
                        return t
                    })()
                }
                static removeAsync(e) {
                    return s(function*() {
                        if (!e) return !1;
                        try {
                            return yield m.browser.localStorage.removeItem(e), !0
                        } catch (t) {
                            return !1
                        }
                    })()
                }
                static createCookieAsync(e, t, r, i) {
                    return s(function*() {
                        var n = "",
                            l = "";
                        if (r) {
                            var c = new Date;
                            c.setTime(c.getTime() + r * 1e3), n = "; expires=" + c.toGMTString()
                        }
                        i && (l = "; domain=" + i), t = encodeURIComponent(t);
                        try {
                            return yield m.browser.cookie.set(e, t + n + l + "; path=/"), !0
                        } catch (g) {
                            return !1
                        }
                    })()
                }
                static readCookieAsync(e) {
                    return s(function*() {
                        var t;
                        try {
                            t = yield m.browser.cookie.get(e)
                        } catch (r) {
                            t = null
                        }
                        return t === "" ? null : decodeURIComponent(t)
                    })()
                }
                static removeCookieAsync(e, t) {
                    return s(function*() {
                        var r = e + "=; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
                        t && (r = r + " domain=" + t + "; path=/");
                        try {
                            return yield m.browser.cookie.set(r), !0
                        } catch (i) {
                            return !1
                        }
                    })()
                }
            }
            var k = (a, e, t) => a + "&" + e + "=" + encodeURIComponent(t),
                ee = () => m.mode === "SHOPIFY" ? m.browser.document.location.hostname : window.location.hostname;
            class u extends Cr {
                static save(e, t) {
                    if (!e || !t) return !1;
                    if (this._isLocalStorageSupported()) return localStorage.setItem(e, typeof t == "string" ? t : JSON.stringify(t)), !0
                }
                static read(e) {
                    if (!e) return !1;
                    var t = null;
                    if (this._isLocalStorageSupported() && (t = localStorage.getItem(e)), t != null) try {
                        t = JSON.parse(t)
                    } catch (r) {}
                    return t
                }
                static remove(e) {
                    if (!e) return !1;
                    if (this._isLocalStorageSupported()) return localStorage.removeItem(e), !0
                }
                static removeCookie(e, t) {
                    var r = e + "=; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
                    t && (r = r + " domain=" + t + "; path=/"), document.cookie = r
                }
                static createCookie(e, t, r, i) {
                    var n = "",
                        l = "";
                    if (r) {
                        var c = new Date;
                        c.setTime(c.getTime() + r * 1e3), n = "; expires=" + c.toGMTString()
                    }
                    i && (l = "; domain=" + i), t = encodeURIComponent(t), document.cookie = e + "=" + t + n + l + "; path=/"
                }
                static readCookie(e) {
                    for (var t = e + "=", r = document.cookie.split(";"), i = 0; i < r.length; i++) {
                        for (var n = r[i]; n.charAt(0) === " ";) n = n.substring(1, n.length);
                        if (n.indexOf(t) == 0) return decodeURIComponent(n.substring(t.length, n.length))
                    }
                    return null
                }
                static _isLocalStorageSupported() {
                    return m.mode === "SHOPIFY" ? !0 : "localStorage" in window && window.localStorage !== null && typeof window.localStorage.setItem == "function"
                }
                static saveToLSorCookie(e, t) {
                    var r = this;
                    return s(function*() {
                        if (t != null) try {
                            r._isLocalStorageSupported() ? yield r.addData("localStorage", e, encodeURIComponent(JSON.stringify(t))): e === M ? yield r.addData("cookie", e, encodeURIComponent(t), 0, ee()): yield r.addData("cookie", e, encodeURIComponent(JSON.stringify(t)), 0, ee()), d.globalCache[e] = t
                        } catch (i) {}
                    })()
                }
                static readFromLSorCookie(e) {
                    var t = this;
                    return s(function*() {
                        var r;
                        if (d.globalCache.hasOwnProperty(e)) return d.globalCache[e];
                        if (t._isLocalStorageSupported() ? r = yield t.retrieveData("localStorage", e): r = yield t.retrieveData("cookie", e), r != null && !(typeof r.trim == "function" && r.trim() === "")) {
                            var i;
                            try {
                                i = JSON.parse(decodeURIComponent(r))
                            } catch (n) {
                                i = decodeURIComponent(r)
                            }
                            return d.globalCache[e] = i, i
                        }
                    })()
                }
                static createBroadCookie(e, t, r, i) {
                    var n = this;
                    return s(function*() {
                        var l = !!(yield n.retrieveData("localStorage", pr));
                        if (l) {
                            d.broadDomain && (yield n.deleteData("cookie", e, d.broadDomain)), yield n.addData("cookie", e, t, r, i);
                            return
                        }
                        if (i) {
                            var c = d.broadDomain;
                            if (c == null)
                                for (var g = i.split("."), v = "", p = g.length - 1; p >= 0; p--) {
                                    if (p === 0 ? v = g[p] + v : v = "." + g[p] + v, yield n.retrieveData("cookie", e)) {
                                        var P = "test_" + e + p;
                                        yield n.addData("cookie", P, t, 10, v);
                                        var f = yield n.retrieveData("cookie", P);
                                        if (f) yield n.deleteData("cookie", P, v);
                                        else continue
                                    }
                                    yield n.addData("cookie", e, t, r, v);
                                    var y = yield n.retrieveData("cookie", e);
                                    if (y == t) {
                                        c = v, d.broadDomain = c;
                                        break
                                    }
                                } else yield n.addData("cookie", e, t, r, c)
                        } else yield n.addData("cookie", e, t, r, i)
                    })()
                }
                static getMetaProp(e) {
                    var t = this;
                    return s(function*() {
                        var r = yield t.readFromLSorCookie(Me);
                        if (r != null) return r[e]
                    })()
                }
                static setMetaProp(e, t) {
                    var r = this;
                    return s(function*() {
                        if (r._isLocalStorageSupported()) {
                            var i = yield r.readFromLSorCookie(Me);
                            i == null && (i = {}), t === void 0 ? delete i[e] : i[e] = t, yield r.saveToLSorCookie(Me, i)
                        }
                    })()
                }
                static getAndClearMetaProp(e) {
                    var t = this;
                    return s(function*() {
                        var r = yield t.getMetaProp(e);
                        return yield t.setMetaProp(e, void 0), r
                    })()
                }
                static setInstantDeleteFlagInK() {
                    var e = this;
                    return s(function*() {
                        var t = yield e.readFromLSorCookie(ve);
                        t == null && (t = {}), t.flag = !0, yield e.saveToLSorCookie(ve, t)
                    })()
                }
                static backupEvent(e, t, r) {
                    var i = this;
                    return s(function*() {
                        var n = yield i.readFromLSorCookie(ue);
                        typeof n == "undefined" && (n = {}), n[t] = {
                            q: e
                        }, yield i.saveToLSorCookie(ue, n), r.debug("stored in ".concat(ue, " reqNo : ").concat(t, " -> ").concat(e))
                    })()
                }
                static markBackupAsOUL(e) {
                    var t = this.getMetaProp("OUL_REQUESTS") || [];
                    t.includes(e) || (t.push(e), this.setMetaProp("OUL_REQUESTS", t))
                }
                static isBackupOUL(e) {
                    var t = this.getMetaProp("OUL_REQUESTS") || [];
                    return t.includes(e)
                }
                static removeBackup(e, t) {
                    var r = this;
                    return s(function*() {
                        var i = yield r.readFromLSorCookie(ue);
                        typeof i != "undefined" && i !== null && typeof i[e] != "undefined" && (t.debug("del event: ".concat(e, " data-> ").concat(i[e].q)), delete i[e], yield r.saveToLSorCookie(ue, i))
                    })()
                }
                static retrieveData(e, t) {
                    var r = this;
                    return s(function*() {
                        var i;
                        switch (e) {
                            case "cookie":
                                {
                                    m.mode === "WEB" ? i = r.readCookie(t) : i = yield r.readCookieAsync(t);
                                    break
                                }
                            case "localStorage":
                                {
                                    m.mode === "WEB" ? i = r.read(t) : i = yield r.readAsync(t);
                                    break
                                }
                        }
                        return i
                    })()
                }
                static addData(e, t, r, i, n) {
                    var l = this;
                    return s(function*() {
                        switch (e) {
                            case "cookie":
                                {
                                    m.mode === "WEB" ? l.createCookie(t, r, i, n) : yield l.createCookieAsync(t, r, i, n);
                                    break
                                }
                            case "localStorage":
                                {
                                    m.mode === "WEB" ? l.save(t, r) : yield l.saveAsync(t, r);
                                    break
                                }
                        }
                    })()
                }
                static deleteData(e, t, r) {
                    var i = this;
                    return s(function*() {
                        switch (e) {
                            case "cookie":
                                {
                                    m.mode === "WEB" ? i.removeCookie(t) : yield i.removeCookieAsync(t, r);
                                    break
                                }
                            case "localStorage":
                                {
                                    m.mode === "WEB" ? i.remove(t) : yield i.removeAsync(t);
                                    break
                                }
                        }
                    })()
                }
            }
            var d = {
                    globalCache: {
                        gcookie: null,
                        REQ_N: 0,
                        RESP_N: 0
                    },
                    LRU_CACHE: null,
                    globalProfileMap: void 0,
                    globalEventsMap: void 0,
                    get blockRequest() {
                        var a = u.readFromLSorCookie(Lt);
                        return a === !0
                    },
                    set blockRequest(a) {
                        u.saveToLSorCookie(Lt, a)
                    },
                    isOptInRequest: !1,
                    broadDomain: null,
                    webPushEnabled: null,
                    campaignDivMap: {},
                    currentSessionId: null,
                    wiz_counter: 0,
                    notifApi: {
                        notifEnabledFromApi: !1
                    },
                    unsubGroups: [],
                    updatedCategoryLong: null,
                    inbox: null,
                    isPrivacyArrPushed: !1,
                    privacyArray: [],
                    offline: !1,
                    location: null,
                    dismissSpamControl: !0,
                    globalUnsubscribe: !0,
                    flutterVersion: null,
                    variableStore: {},
                    pushConfig: null,
                    delayEvents: !1,
                    intervalArray: []
                },
                pe = h("logger");
            class Pr {
                constructor(e) {
                    var {
                        logger: t,
                        customId: r
                    } = e;
                    Object.defineProperty(this, pe, {
                        writable: !0,
                        value: void 0
                    }), this.gcookie = void 0, o(this, pe)[pe] = t, this.gcookie = this.getGuid() || r
                }
                getGuid() {
                    var e = this;
                    return s(function*() {
                        var t = null;
                        if (A(e.gcookie)) return e.gcookie;
                        if (u._isLocalStorageSupported()) {
                            var r = yield u.retrieveData("localStorage", M);
                            if (A(r)) {
                                try {
                                    t = JSON.parse(decodeURIComponent(r))
                                } catch (i) {
                                    o(e, pe)[pe].debug("Cannot parse Gcookie from localstorage - must be encoded " + r), r.length === 32 ? (t = r, yield u.saveToLSorCookie(M, r)) : o(e, pe)[pe].error("Illegal guid " + r)
                                }
                                A(t) && (yield u.createBroadCookie(M, t, At, ee()))
                            }
                        }
                        return A(t) || (t = yield u.retrieveData("cookie", M), A(t) && (t.indexOf("%") === 0 || t.indexOf("'") === 0 || t.indexOf('"') === 0) && (t = null), A(t) && (yield u.saveToLSorCookie(M, t))), t
                    })()
                }
            }
            var Er = () => {
                    var a = new Date;
                    return a.getFullYear() + "" + a.getMonth() + a.getDay()
                },
                Re = () => Math.floor(new Date().getTime() / 1e3),
                et = a => "$D_" + Math.round(a.getTime() / 1e3),
                Tt = a => {
                    if (mr(a)) return "$D_" + a
                },
                mr = a => {
                    var e = /^(\d{4})(\d{2})(\d{2})$/.exec(a);
                    if (e == null) return !1;
                    var t = e[3],
                        r = e[2] - 1,
                        i = e[1],
                        n = new Date(i, r, t);
                    return n.getDate() == t && n.getMonth() == r && n.getFullYear() == i
                },
                nt = h("logger"),
                qe = h("sessionId"),
                Se = h("isPersonalisationActive");
            class Rr {
                constructor(e) {
                    var {
                        logger: t,
                        isPersonalisationActive: r
                    } = e;
                    Object.defineProperty(this, nt, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, qe, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, Se, {
                        writable: !0,
                        value: void 0
                    }), this.cookieName = void 0, this.scookieObj = void 0, this.sessionId = u.getMetaProp("cs"), o(this, nt)[nt] = t, o(this, Se)[Se] = r
                }
                get sessionId() {
                    return o(this, qe)[qe]
                }
                set sessionId(e) {
                    o(this, qe)[qe] = e
                }
                getSessionCookieObject() {
                    var e = this;
                    return s(function*() {
                        var t = yield u.retrieveData("cookie", e.cookieName), r = {};
                        if (t != null) {
                            if (t = t.replace(Ct, '"'), r = JSON.parse(t), !j(r)) r = {};
                            else if (typeof r.t != "undefined") {
                                var i = r.t,
                                    n = Re();
                                n - i > mt + 60 && (r = {})
                            }
                        }
                        return e.scookieObj = r, r
                    })()
                }
                setSessionCookieObject(e) {
                    var t = this;
                    return s(function*() {
                        var r = JSON.stringify(e);
                        yield u.createBroadCookie(t.cookieName, r, mt, ee())
                    })()
                }
                manageSession(e) {
                    var t = this;
                    return s(function*() {
                        if (typeof t.sessionId == "undefined" || t.sessionId !== e) {
                            var r = u.getMetaProp("cs");
                            if (typeof r == "undefined") yield u.setMetaProp("ps", e), yield u.setMetaProp("cs", e), yield u.setMetaProp("sc", 1);
                            else if (r !== e) {
                                yield u.setMetaProp("ps", r), yield u.setMetaProp("cs", e);
                                var i = u.getMetaProp("sc");
                                typeof i == "undefined" && (i = 0), yield u.setMetaProp("sc", i + 1)
                            }
                            t.sessionId = e
                        }
                    })()
                }
                getTimeElapsed() {
                    var e = this;
                    return s(function*() {
                        if (o(e, Se)[Se]()) {
                            e.scookieObj != null && (e.scookieObj = yield e.getSessionCookieObject());
                            var t = e.scookieObj.s;
                            if (t != null) {
                                var r = Re();
                                return Math.floor(r - t)
                            }
                        }
                    })()
                }
                getPageCount() {
                    var e = this;
                    return s(function*() {
                        if (o(e, Se)[Se]()) return e.scookieObj != null && (e.scookieObj = yield e.getSessionCookieObject()), e.scookieObj.p
                    })()
                }
            }
            var de = (a, e) => (e && typeof e.debug == "function" && e.debug("dobj:" + a), kr(a)),
                br = a => {
                    if (a == null) return "";
                    var e, t, r = {},
                        i = {},
                        n = "",
                        l = "",
                        c = "",
                        g = 2,
                        v = 3,
                        p = 2,
                        P = "",
                        f = 0,
                        y = 0,
                        b, O = String.fromCharCode;
                    for (b = 0; b < a.length; b += 1)
                        if (n = a.charAt(b), Object.prototype.hasOwnProperty.call(r, n) || (r[n] = v++, i[n] = !0), l = c + n, Object.prototype.hasOwnProperty.call(r, l)) c = l;
                        else {
                            if (Object.prototype.hasOwnProperty.call(i, c)) {
                                if (c.charCodeAt(0) < 256) {
                                    for (e = 0; e < p; e++) f = f << 1, y == 15 ? (y = 0, P += O(f), f = 0) : y++;
                                    for (t = c.charCodeAt(0), e = 0; e < 8; e++) f = f << 1 | t & 1, y == 15 ? (y = 0, P += O(f), f = 0) : y++, t = t >> 1
                                } else {
                                    for (t = 1, e = 0; e < p; e++) f = f << 1 | t, y == 15 ? (y = 0, P += O(f), f = 0) : y++, t = 0;
                                    for (t = c.charCodeAt(0), e = 0; e < 16; e++) f = f << 1 | t & 1, y == 15 ? (y = 0, P += O(f), f = 0) : y++, t = t >> 1
                                }
                                g--, g == 0 && (g = Math.pow(2, p), p++), delete i[c]
                            } else
                                for (t = r[c], e = 0; e < p; e++) f = f << 1 | t & 1, y == 15 ? (y = 0, P += O(f), f = 0) : y++, t = t >> 1;
                            g--, g == 0 && (g = Math.pow(2, p), p++), r[l] = v++, c = String(n)
                        }
                    if (c !== "") {
                        if (Object.prototype.hasOwnProperty.call(i, c)) {
                            if (c.charCodeAt(0) < 256) {
                                for (e = 0; e < p; e++) f = f << 1, y == 15 ? (y = 0, P += O(f), f = 0) : y++;
                                for (t = c.charCodeAt(0), e = 0; e < 8; e++) f = f << 1 | t & 1, y == 15 ? (y = 0, P += O(f), f = 0) : y++, t = t >> 1
                            } else {
                                for (t = 1, e = 0; e < p; e++) f = f << 1 | t, y == 15 ? (y = 0, P += O(f), f = 0) : y++, t = 0;
                                for (t = c.charCodeAt(0), e = 0; e < 16; e++) f = f << 1 | t & 1, y == 15 ? (y = 0, P += O(f), f = 0) : y++, t = t >> 1
                            }
                            g--, g == 0 && (g = Math.pow(2, p), p++), delete i[c]
                        } else
                            for (t = r[c], e = 0; e < p; e++) f = f << 1 | t & 1, y == 15 ? (y = 0, P += O(f), f = 0) : y++, t = t >> 1;
                        g--, g == 0 && (g = Math.pow(2, p), p++)
                    }
                    for (t = 2, e = 0; e < p; e++) f = f << 1 | t & 1, y == 15 ? (y = 0, P += O(f), f = 0) : y++, t = t >> 1;
                    for (;;)
                        if (f = f << 1, y == 15) {
                            P += O(f);
                            break
                        } else y++;
                    return P
                },
                Or = () => {
                    var a = "",
                        e = 0;
                    for (e = 0; e <= 25; e++) a = a + String.fromCharCode(e + 65);
                    for (e = 0; e <= 25; e++) a = a + String.fromCharCode(e + 97);
                    for (e = 0; e < 10; e++) a = a + e;
                    return a + "+/="
                },
                tt = Or(),
                kr = a => {
                    if (a == null) return "";
                    var e = "",
                        t, r, i, n, l, c, g, v = 0;
                    for (a = br(a); v < a.length * 2;) v % 2 == 0 ? (t = a.charCodeAt(v / 2) >> 8, r = a.charCodeAt(v / 2) & 255, v / 2 + 1 < a.length ? i = a.charCodeAt(v / 2 + 1) >> 8 : i = NaN) : (t = a.charCodeAt((v - 1) / 2) & 255, (v + 1) / 2 < a.length ? (r = a.charCodeAt((v + 1) / 2) >> 8, i = a.charCodeAt((v + 1) / 2) & 255) : r = i = NaN), v += 3, n = t >> 2, l = (t & 3) << 4 | r >> 4, c = (r & 15) << 2 | i >> 6, g = i & 63, isNaN(r) ? c = g = 64 : isNaN(i) && (g = 64), e = e + tt.charAt(n) + tt.charAt(l) + tt.charAt(c) + tt.charAt(g);
                    return e
                },
                E = h("keyOrder"),
                _e = h("deleteFromObject");
            class It {
                constructor(e) {
                    Object.defineProperty(this, _e, {
                        value: Ar
                    }), Object.defineProperty(this, E, {
                        writable: !0,
                        value: void 0
                    }), this.max = e
                }
                init() {
                    var e = this;
                    return s(function*() {
                        var t = yield u.readFromLSorCookie(Rt);
                        if (t) {
                            var r = {};
                            o(e, E)[E] = [], t = t.cache;
                            for (var i in t) t.hasOwnProperty(i) && (r[t[i][0]] = t[i][1], o(e, E)[E].push(t[i][0]));
                            e.cache = r
                        } else e.cache = {}, o(e, E)[E] = []
                    })()
                }
                get(e) {
                    var t = this;
                    return s(function*() {
                        var r = t.cache[e];
                        return r && (t.cache = o(t, _e)[_e](e, t.cache), t.cache[e] = r, o(t, E)[E].push(e)), yield t.saveCacheToLS(t.cache), r
                    })()
                }
                set(e, t) {
                    var r = this;
                    return s(function*() {
                        var i = r.cache[e],
                            n = o(r, E)[E];
                        i != null ? r.cache = o(r, _e)[_e](e, r.cache) : n.length === r.max && (r.cache = o(r, _e)[_e](n[0], r.cache)), r.cache[e] = t, o(r, E)[E][o(r, E)[E] - 1] !== e && o(r, E)[E].push(e), yield r.saveCacheToLS(r.cache)
                    })()
                }
                saveCacheToLS(e) {
                    var t = this;
                    return s(function*() {
                        var r = [],
                            i = o(t, E)[E];
                        for (var n in i)
                            if (i.hasOwnProperty(n)) {
                                var l = [];
                                l.push(i[n]), l.push(e[i[n]]), r.push(l)
                            }
                        yield u.saveToLSorCookie(Rt, {
                            cache: r
                        })
                    })()
                }
                getKey(e) {
                    if (e === null) return null;
                    var t = o(this, E)[E];
                    for (var r in t)
                        if (t.hasOwnProperty(r) && this.cache[t[r]] === e) return t[r];
                    return null
                }
                getSecondLastKey() {
                    var e = o(this, E)[E];
                    return e != null && e.length > 1 ? e[e.length - 2] : -1
                }
                getLastKey() {
                    var e = o(this, E)[E].length;
                    if (e) return o(this, E)[E][e - 1]
                }
            }
            var Ar = function(e, t) {
                    var r = JSON.parse(JSON.stringify(o(this, E)[E])),
                        i = {},
                        n;
                    for (var l in r) r.hasOwnProperty(l) && (r[l] !== e ? i[r[l]] = t[r[l]] : n = l);
                    return r.splice(n, 1), o(this, E)[E] = JSON.parse(JSON.stringify(r)), i
                },
                Fe = h("isOULInProgress"),
                Ge = h("oulReqN");
            class Lr {
                constructor() {
                    Object.defineProperty(this, Fe, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, Ge, {
                        writable: !0,
                        value: void 0
                    })
                }
                get isOULInProgress() {
                    return m.mode === "WEB" ? window.isOULInProgress : o(this, Fe)[Fe]
                }
                set isOULInProgress(e) {
                    if (m.mode === "WEB") {
                        window.isOULInProgress = e;
                        return
                    }
                    o(this, Fe)[Fe] = e
                }
                get oulReqN() {
                    return m.mode === "WEB" ? window.oulReqN : o(this, Ge)[Ge]
                }
                set oulReqN(e) {
                    if (m.mode === "WEB") {
                        window.oulReqN = e;
                        return
                    }
                    o(this, Ge)[Ge] = e
                }
            }
            var fe = new Lr,
                Ce = h("logger"),
                te = h("request"),
                U = h("device"),
                Q = h("session");
            class wr {
                constructor(e) {
                    Object.defineProperty(this, Ce, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, te, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, U, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, Q, {
                        writable: !0,
                        value: void 0
                    }), this.setPrivateProperties(e)
                }
                setPrivateProperties(e) {
                    var {
                        logger: t,
                        request: r,
                        device: i,
                        session: n
                    } = e;
                    o(this, Ce)[Ce] = t, o(this, te)[te] = r, o(this, U)[U] = i, o(this, Q)[Q] = n
                }
                s(e, t, r, i, n) {
                    var l = this;
                    return s(function*() {
                        var c = !1,
                            g = !1;
                        if (fe.isOULInProgress && (r || i !== "undefined" && Number(i) === fe.oulReqN) && (fe.isOULInProgress = !1, c = !0), typeof i == "undefined" && (i = 0), yield u.removeBackup(Number(i), o(l, Ce)[Ce]), !(Number(i) > d.globalCache.REQ_N)) {
                            if (A(o(l, U)[U].gcookie) || e && (g = !0), !A(o(l, U)[U].gcookie) || r || typeof n == "boolean") {
                                var v = yield o(l, Q)[Q].getSessionCookieObject();
                                if (fe.isOULInProgress || v.s && t < v.s) return;
                                if (o(l, Ce)[Ce].debug("Cookie was ".concat(o(l, U)[U].gcookie, " set to ").concat(e)), o(l, U)[U].gcookie = e, A(o(l, U)[U].gcookie) || (yield u.getAndClearMetaProp(it)), e && u._isLocalStorageSupported()) {
                                    d.LRU_CACHE == null && (d.LRU_CACHE = new It(bt), yield d.LRU_CACHE.init());
                                    var p = yield u.readFromLSorCookie(ve), P;
                                    p != null && p.id && (P = d.LRU_CACHE.cache[p.id], r && (P || (yield u.saveToLSorCookie(ge, !0), d.LRU_CACHE.set(p.id, e)))), yield u.saveToLSorCookie(M, e);
                                    var f = d.LRU_CACHE.getSecondLastKey();
                                    if ((yield u.readFromLSorCookie(ge)) && f !== -1) {
                                        var y = d.LRU_CACHE.cache[f];
                                        o(l, te)[te].unregisterTokenForGuid(y)
                                    }
                                }
                                yield u.createBroadCookie(M, e, At, ee()), yield u.saveToLSorCookie(M, e)
                            }
                            u._isLocalStorageSupported() && (yield o(l, Q)[Q].manageSession(t));
                            var b = yield o(l, Q)[Q].getSessionCookieObject();
                            (typeof b.s == "undefined" || b.s <= t) && (b.s = t, b.t = Re(), o(l, Q)[Q].setSessionCookieObject(b)), A(o(l, U)[U].gcookie) && (d.blockRequest = !1), (c || g) && !o(l, te)[te].processingBackup && o(l, te)[te].processBackupEvents(), d.globalCache.RESP_N = Number(i)
                        }
                    })()
                }
            }
            var Nt = new wr({
                    logger: "",
                    request: "",
                    device: "",
                    session: ""
                }),
                be = "This property has been ignored.",
                re = "CleverTap error:",
                Dr = "".concat(re, " Event structure not valid. ").concat(be),
                Tr = "".concat(re, " Gender value should one of the following: m,f,o,u,male,female,unknown,others (case insensitive). ").concat(be),
                Ir = "".concat(re, " Employed value should be either Y or N. ").concat(be),
                Nr = "".concat(re, " Married value should be either Y or N. ").concat(be),
                Mr = "".concat(re, " Education value should be either School, College or Graduate. ").concat(be),
                Ur = "".concat(re, " Age value should be a number. ").concat(be),
                qr = "".concat(re, " DOB value should be a Date Object"),
                Mt = "".concat(re, " Phone number should be formatted as +[country code][number]"),
                Fr = () => {
                    var a = {};
                    if (u._isLocalStorageSupported()) {
                        var e = u.read(me);
                        e != null ? (e = JSON.parse(decodeURIComponent(e).replace(Ct, '"')), a = e) : a = {}
                    }
                    return a
                },
                Gr = () => {
                    var a = JSON.parse(decodeURIComponent(u.read(M))),
                        e = {};
                    if (u._isLocalStorageSupported()) {
                        var t, r, i, n, l, c, g, v, p, P, f, y, b = {};
                        e = Fr();
                        var O = u.read(nr),
                            Y = O ? decodeURIComponent(O) : null,
                            N = Y ? JSON.parse(Y) : null,
                            K = a && O !== void 0 && O !== null && N && N[a] && N[a].wi ? Object.values(N[a].wi) : [],
                            G = {
                                wsc: (t = (r = e) === null || r === void 0 ? void 0 : r.wsc) !== null && t !== void 0 ? t : 0,
                                wfc: (i = (n = e) === null || n === void 0 ? void 0 : n.wfc) !== null && i !== void 0 ? i : {},
                                woc: (l = (c = e) === null || c === void 0 ? void 0 : c.woc) !== null && l !== void 0 ? l : {}
                            },
                            le = {
                                wndsc: (g = (v = e) === null || v === void 0 ? void 0 : v.wndsc) !== null && g !== void 0 ? g : 0,
                                wndfc: (p = (P = e) === null || P === void 0 ? void 0 : P.wndfc) !== null && p !== void 0 ? p : {},
                                wndoc: (f = (y = e) === null || y === void 0 ? void 0 : y.wndoc) !== null && f !== void 0 ? f : {}
                            },
                            B = Er(),
                            Ve = 0;
                        return e.wi && e.wi[B] && e.wi[B].tc !== "undefined" && (Ve = e.wi[B].tc), b = x(x({
                            wimp: Ve,
                            witlc: K
                        }, G), le), b
                    }
                },
                Br = (a, e) => {
                    var {
                        logger: t
                    } = e, r = !1;
                    if (j(a)) {
                        for (var i in a)
                            if (a.hasOwnProperty(i)) {
                                r = !0;
                                var n = a[i];
                                if (n == null) {
                                    delete a[i];
                                    continue
                                }
                                i === "Gender" && !n.match(/\b(?:[mM](?:ale)?|[fF](?:emale)?|[oO](?:thers)?|[uU](?:nknown)?)\b/) && (r = !1, t.error(Tr)), i === "Employed" && !n.match(/^Y$|^N$/) && (r = !1, t.error(Ir)), i === "Married" && !n.match(/^Y$|^N$/) && (r = !1, t.error(Nr)), i === "Education" && !n.match(/^School$|^College$|^Graduate$/) && (r = !1, t.error(Mr)), i === "Age" && n != null && (wt(n) ? a.Age = +n : (r = !1, t.error(Ur))), i === "DOB" && (!/^\$D_/.test(n) || (n + "").length !== 11) && !Ue(n) && (r = !1, t.error(qr)), Ue(n) && (a[i] = et(n)), i === "Phone" && !ye(n) && (n.length > 8 && n.charAt(0) === "+" ? (n = n.substring(1, n.length), wt(n) ? a.Phone = +n : (r = !1, t.error(Mt + ". Removed."))) : (r = !1, t.error(Mt + ". Removed."))), r || delete a[i]
                            }
                    }
                    return r
                },
                Kr = a => {
                    var e = {};
                    e.Name = a.name, a.id != null && (e.FBID = a.id + ""), a.gender === "male" ? e.Gender = "M" : a.gender === "female" ? e.Gender = "F" : e.Gender = "O";
                    var t = function(c) {
                        if (c != null) {
                            for (var g = "", v = "", p = 0; p < c.length; p++) {
                                var P = c[p];
                                if (P.type != null) {
                                    var f = P.type;
                                    if (f === "Graduate School") return "Graduate";
                                    f === "College" ? g = "1" : f === "High School" && (v = "1")
                                }
                            }
                            if (g === "1") return "College";
                            if (v === "1") return "School"
                        }
                    };
                    a.relationship_status != null && (e.Married = "N", a.relationship_status === "Married" && (e.Married = "Y"));
                    var r = t(a.education);
                    r != null && (e.Education = r);
                    var i = a.work != null ? a.work.length : 0;
                    if (i > 0 ? e.Employed = "Y" : e.Employed = "N", a.email != null && (e.Email = a.email), a.birthday != null) {
                        var n = a.birthday.split("/");
                        e.DOB = Tt(n[2] + n[0] + n[1])
                    }
                    return e
                },
                xr = (a, e) => {
                    var {
                        logger: t
                    } = e, r = {};
                    if (a.displayName != null && (r.Name = a.displayName), a.id != null && (r.GPID = a.id + ""), a.gender != null && (a.gender === "male" ? r.Gender = "M" : a.gender === "female" ? r.Gender = "F" : a.gender === "other" && (r.Gender = "O")), a.image != null && a.image.isDefault === !1 && (r.Photo = a.image.url.split("?sz")[0]), a.emails != null)
                        for (var i = 0; i < a.emails.length; i++) {
                            var n = a.emails[i];
                            n.type === "account" && (r.Email = n.value)
                        }
                    if (a.organizations != null) {
                        r.Employed = "N";
                        for (var l = 0; l < a.organizations.length; l++) {
                            var c = a.organizations[l];
                            c.type === "work" && (r.Employed = "Y")
                        }
                    }
                    if (a.birthday != null) {
                        var g = a.birthday.split("-");
                        r.DOB = Tt(g[0] + g[1] + g[2])
                    }
                    return a.relationshipStatus != null && (r.Married = "N", a.relationshipStatus === "married" && (r.Married = "Y")), t.debug("gplus usr profile " + JSON.stringify(r)), r
                },
                Wr = (function() {
                    var a = s(function*(e, t) {
                        if (u._isLocalStorageSupported()) {
                            if (d.globalProfileMap == null && (d.globalProfileMap = yield u.readFromLSorCookie(Xe), d.globalProfileMap == null && (d.globalProfileMap = {})), e._custom != null) {
                                var r = e._custom;
                                for (var i in r) r.hasOwnProperty(i) && (e[i] = r[i]);
                                delete e._custom
                            }
                            for (var n in e)
                                if (e.hasOwnProperty(n)) {
                                    if (d.globalProfileMap.hasOwnProperty(n) && !t) continue;
                                    d.globalProfileMap[n] = e[n]
                                }
                            d.globalProfileMap._custom != null && delete d.globalProfileMap._custom, yield u.saveToLSorCookie(Xe, d.globalProfileMap)
                        }
                    });
                    return function(t, r) {
                        return a.apply(this, arguments)
                    }
                })(),
                Hr = (function() {
                    var a = s(function*(e) {
                        if (e.skipResARP != null && e.skipResARP) return console.debug("Update ARP Request rejected", e), null;
                        var t = e[Ot] === !0;
                        if (u._isLocalStorageSupported()) try {
                            var r = yield u.readFromLSorCookie(he);
                            if (r == null || t) {
                                r = {};
                                for (var i in e) e.hasOwnProperty(i) && (e[i] === -1 ? delete r[i] : r[i] = e[i]);
                                yield u.saveToLSorCookie(he, r)
                            }
                        } catch (n) {
                            console.error("Unable to parse ARP JSON: " + n)
                        }
                    });
                    return function(t) {
                        return a.apply(this, arguments)
                    }
                })(),
                Pe = h("fireRequest"),
                st = h("dropRequestDueToOptOut"),
                lt = h("addUseIPToRequest"),
                ct = h("addARPToRequest");
            class I {
                constructor() {
                    this.networkRetryCount = 0, this.minDelayFrequency = 0
                }
                static fireRequest(e, t, r, i, n) {
                    var l = this;
                    return s(function*() {
                        yield o(l, Pe)[Pe](e, 1, t, r, i, n)
                    })()
                }
                getDelayFrequency() {
                    if (this.logger.debug("Network retry #" + this.networkRetryCount), this.networkRetryCount < 10) return this.logger.debug(this.account.id, "Failure count is " + this.networkRetryCount + ". Setting delay frequency to 1s"), this.minDelayFrequency = ot, this.minDelayFrequency;
                    if (this.account.region == null) return this.logger.debug(this.account.id, "Setting delay frequency to 1s"), ot;
                    var e = (Math.floor(Math.random() * 10) + 1) * 1e3;
                    return this.minDelayFrequency += e, this.minDelayFrequency < gr ? (this.logger.debug(this.account.id, "Setting delay frequency to " + this.minDelayFrequency), this.minDelayFrequency) : (this.minDelayFrequency = ot, this.logger.debug(this.account.id, "Setting delay frequency to " + this.minDelayFrequency), this.minDelayFrequency)
                }
            }
            var Jr = (function() {
                    var a = s(function*(t, r) {
                        if (r === !0) {
                            var i = {};
                            return i.skipResARP = !0, k(t, "arp", de(JSON.stringify(i), this.logger))
                        }
                        var n = yield u.readFromLSorCookie(he);
                        return typeof n != "undefined" && n !== null ? k(t, "arp", de(JSON.stringify(n), this.logger)) : t
                    });

                    function e(t, r) {
                        return a.apply(this, arguments)
                    }
                    return e
                })(),
                Zr = (function() {
                    var a = s(function*(t) {
                        var r = yield u.getMetaProp(it);
                        return typeof r != "boolean" && (r = !1), k(t, it, r ? "true" : "false")
                    });

                    function e(t) {
                        return a.apply(this, arguments)
                    }
                    return e
                })(),
                Yr = function() {
                    return d.isOptInRequest || !A(this.device.gcookie) || !je(this.device.gcookie) ? (d.isOptInRequest = !1, !1) : this.device.gcookie.slice(-3) === ur
                },
                Qr = (function() {
                    var a = s(function*(t, r, i, n, l, c) {
                        var g = this;
                        if (o(this, st)[st]()) {
                            this.logger.debug("req dropped due to optout cookie: " + this.device.gcookie);
                            return
                        }
                        if (A(this.device.gcookie) || (d.blockRequest = !0), l && l === yr) !A(this.device.gcookie) && d.globalCache.RESP_N < d.globalCache.REQ_N - 1 && setTimeout(() => {
                            this.logger.debug("retrying fire request for url: ".concat(t, ", tries: ").concat(this.networkRetryCount)), o(this, Pe)[Pe](t, void 0, i, n)
                        }, this.getDelayFrequency());
                        else {
                            if (!A(this.device.gcookie) && d.globalCache.RESP_N < d.globalCache.REQ_N - 1 && r < dr) {
                                setTimeout(s(function*() {
                                    g.logger.debug("retrying fire request for url: ".concat(t, ", tries: ").concat(r)), yield o(g, Pe)[Pe](t, r + 1, i, n)
                                }), 50);
                                return
                            }
                            if (n ? fe.isOULInProgress = !0 : (A(this.device.gcookie) && (t = k(t, "gc", this.device.gcookie)), t = yield o(this, ct)[ct](t, i)), t = k(t, "tries", r), typeof window != "undefined") {
                                var v, p, P, f, y;
                                t = k(t, "origin", (v = (p = window) === null || p === void 0 || (P = p.location) === null || P === void 0 ? void 0 : P.origin) !== null && v !== void 0 ? v : (f = window) === null || f === void 0 || (y = f.location) === null || y === void 0 ? void 0 : y.href)
                            }
                            if (t = yield o(this, lt)[lt](t), t = k(t, "r", new Date().getTime()), t.indexOf("chrome-extension:") !== -1 && (t = t.replace("chrome-extension:", "https:")), m.mode === "WEB") {
                                var b, O;
                                if (!((b = window.clevertap) === null || b === void 0) && b.hasOwnProperty("plugin") || !((O = window.wizrocket) === null || O === void 0) && O.hasOwnProperty("plugin")) {
                                    var Y = window.clevertap.plugin || window.wizrocket.plugin;
                                    t = k(t, "ct_pl", Y)
                                }
                                for (var N = document.getElementsByClassName("ct-jp-cb"); N[0] && N[0].parentNode;) N[0].parentNode.removeChild(N[0]);
                                var K = document.createElement("script");
                                K.setAttribute("type", "text/javascript"), K.setAttribute("src", t), K.setAttribute("class", "ct-jp-cb"), K.setAttribute("rel", "nofollow"), K.async = !0, document.getElementsByTagName("head")[0].appendChild(K)
                            } else {
                                var G = c ? {
                                    method: "POST",
                                    headers: {
                                        accept: "application/json",
                                        "Content-Type": "text/plain"
                                    },
                                    body: c
                                } : {
                                    headers: {
                                        accept: "application/json"
                                    }
                                };
                                fetch(t, G).then(le => le.json()).then((function() {
                                    var le = s(function*(B) {
                                        B.arp && (yield Hr(B.arp)), B.meta && (yield Nt.s(B.meta.g, B.meta.sid, B.meta.rf, B.meta.rn))
                                    });
                                    return function(B) {
                                        return le.apply(this, arguments)
                                    }
                                })())
                            }
                            this.logger.debug("req snt -> url: " + t)
                        }
                    });

                    function e(t, r, i, n, l, c) {
                        return a.apply(this, arguments)
                    }
                    return e
                })();
            I.logger = void 0, I.device = void 0, I.mode = void 0, I.api = void 0, I.account = void 0, Object.defineProperty(I, Pe, {
                value: Qr
            }), Object.defineProperty(I, st, {
                value: Yr
            }), Object.defineProperty(I, lt, {
                value: Zr
            }), Object.defineProperty(I, ct, {
                value: Jr
            });
            var ut = 0,
                Ut = 0,
                _ = h("logger"),
                w = h("account"),
                V = h("device"),
                ie = h("session"),
                Be = h("isPersonalisationActive"),
                W = h("clearCookie"),
                dt = h("getNextAvailableReqN"),
                ft = h("addToLocalEventMap");
            class Vr {
                constructor(e) {
                    var {
                        logger: t,
                        account: r,
                        device: i,
                        session: n,
                        isPersonalisationActive: l
                    } = e;
                    Object.defineProperty(this, ft, {
                        value: zr
                    }), Object.defineProperty(this, dt, {
                        value: $r
                    }), Object.defineProperty(this, _, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, w, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, V, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, ie, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, Be, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, W, {
                        writable: !0,
                        value: !1
                    }), this.processingBackup = !1, o(this, _)[_] = t, o(this, w)[w] = r, o(this, V)[V] = i, o(this, ie)[ie] = n, o(this, Be)[Be] = l, I.logger = t, I.device = i, I.account = r
                }
                processBackupEvents() {
                    var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1,
                        t = u.readFromLSorCookie(ue);
                    if (!(typeof t == "undefined" || t === null)) {
                        this.processingBackup = !0;
                        for (var r in t)
                            if (t.hasOwnProperty(r)) {
                                var i = t[r];
                                if (typeof i.fired != "undefined") continue;
                                var n = u.isBackupOUL(parseInt(r)),
                                    l = e ? n : !0;
                                if (l) {
                                    if (o(this, _)[_].debug("Processing ".concat(n ? "OUL" : "regular", " backup event : ").concat(i.q)), typeof i.q != "undefined") {
                                        var c = JSON.parse(u.readCookie(Et + "_" + o(this, w)[w].id));
                                        c != null && c.s && (i.q = i.q + "&s=" + c.s), I.fireRequest(i.q)
                                    }
                                    i.fired = !0
                                }
                            }
                        u.saveToLSorCookie(ue, t), this.processingBackup = !1
                    }
                }
                addSystemDataToObject(e, t) {
                    var r = this;
                    return s(function*() {
                        typeof t == "undefined" && (e = Dt(e, o(r, _)[_])), ye(o(r, _)[_].wzrkError) || (e.wzrk_error = o(r, _)[_].wzrkError, o(r, _)[_].wzrkError = {}), e.id = o(r, w)[w].id, A(o(r, V)[V].gcookie) && (e.g = o(r, V)[V].gcookie);
                        var i = yield o(r, ie)[ie].getSessionCookieObject();
                        return e.s = i.s, e.pg = typeof i.p == "undefined" ? 1 : i.p, typeof sessionStorage == "object" && sessionStorage.hasOwnProperty("WZRK_D") && (e.debug = !0), e
                    })()
                }
                addSystemDataToProfileObject(e, t) {
                    var r = this;
                    return s(function*() {
                        var i;
                        ye(o(r, _)[_].wzrkError) || (e.wzrk_error = o(r, _)[_].wzrkError, o(r, _)[_].wzrkError = {}), e.id = o(r, w)[w].id, A(o(r, V)[V].gcookie) && (e.g = o(r, V)[V].gcookie);
                        var n = yield o(r, ie)[ie].getSessionCookieObject();
                        return e.s = n.s, e.pg = typeof n.p == "undefined" ? 1 : n.p, !((i = sessionStorage) === null || i === void 0) && i.hasOwnProperty("WZRK_D") && (e.debug = !0), e
                    })()
                }
                addFlags(e) {
                    var t = this;
                    return s(function*() {
                        if (o(t, W)[W] = yield u.getAndClearMetaProp(Pt), o(t, W)[W] !== void 0 && o(t, W)[W] && (e.rc = !0, o(t, _)[_].debug("reset cookie sent in request and cleared from meta for future requests.")), o(t, Be)[Be]()) {
                            var r = yield u.getMetaProp("lsTime"), i = yield u.getMetaProp("exTs");
                            if (typeof r == "undefined" || typeof i == "undefined") {
                                e.dsync = !0;
                                return
                            }
                            var n = Re();
                            r + i < n && (e.dsync = !0)
                        }
                    })()
                }
                saveAndFireRequest(e, t, r, i, n) {
                    var l = this;
                    return s(function*() {
                        var c = Re(),
                            g = yield o(l, dt)[dt]();
                        d.globalCache.REQ_N = g, e = k(e, "rn", g);
                        var v = e + "&i=" + c + "&sn=" + ut;
                        (!t || o(l, W)[W] !== void 0 && o(l, W)[W]) && !fe.isOULInProgress ? (c === Ut ? ut++ : (Ut = c, ut = 0), fe.oulReqN = d.globalCache.REQ_N, yield I.fireRequest(v, !1, r, i, n)) : o(l, _)[_].debug("Not fired due to override - ".concat(d.blockRequest, " or clearCookie - ").concat(o(l, W)[W], " or OUL request in progress - ").concat(fe.isOULInProgress))
                    })()
                }
                unregisterTokenForGuid(e) {
                    var t = this;
                    return s(function*() {
                        var r = yield u.readFromLSorCookie(hr);
                        if (r) {
                            var i = {};
                            i.type = "data", A(e) && (i.g = e), i.action = "unregister", i.id = o(t, w)[w].id;
                            var n = yield o(t, ie)[ie].getSessionCookieObject();
                            i.s = n.s;
                            var l = de(JSON.stringify(i), o(t, _)[_]),
                                c = o(t, w)[w].dataPostURL;
                            c = k(c, "type", "data"), c = k(c, "d", l), yield I.fireRequest(c, !0), yield u.saveToLSorCookie(ge, !1)
                        }
                        yield t.registerToken(r)
                    })()
                }
                registerToken(e) {
                    var t = this;
                    return s(function*() {
                        if (e) {
                            e = yield t.addSystemDataToObject(e, !0), e = JSON.stringify(e);
                            var r = o(t, w)[w].dataPostURL;
                            r = k(r, "type", "data"), r = k(r, "d", de(e, o(t, _)[_])), yield I.fireRequest(r), u.addData("localStorage", cr, "ok")
                        }
                    })()
                }
                processEvent(e) {
                    var t = this;
                    return s(function*() {
                        var r = x({}, e);
                        e.hasOwnProperty("evtData") && (r.evtData = {
                            data: JSON.parse(JSON.stringify(e.evtData))
                        }, delete e.evtData), yield o(t, ft)[ft](r.evtName), r = yield t.addSystemDataToObject(r, void 0), t.addFlags(r), m.mode === "WEB" && (e[me] = Gr());
                        var i = x({}, r);
                        delete i.evtData;
                        var n = de(JSON.stringify(i), o(t, _)[_]),
                            l = de(JSON.stringify(r), o(t, _)[_]),
                            c = o(t, w)[w].dataPostURL;
                        c = k(c, "type", kt), c = k(c, "d", n), yield t.saveAndFireRequest(c, d.blockRequest, !1, e.evtName, l)
                    })()
                }
                post(e, t) {
                    return fetch(e, {
                        method: "post",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: t
                    }).then(r => {
                        if (r.ok) return r.json();
                        throw r
                    }).then(r => (o(this, _)[_].debug("Sync data successful", r), r)).catch(r => {
                        throw o(this, _)[_].debug("Error in syncing variables", r), r
                    })
                }
            }
            var $r = (function() {
                    var a = s(function*() {
                        var t = yield u.readFromLSorCookie(ue), r = d.globalCache.REQ_N + 1;
                        if (!t || typeof t != "object") return r;
                        for (; t.hasOwnProperty(r.toString());) r++, o(this, _)[_].debug("Request number ".concat(r - 1, " already exists in backup, trying ").concat(r));
                        return o(this, _)[_].debug("Using request number: ".concat(r)), r
                    });

                    function e() {
                        return a.apply(this, arguments)
                    }
                    return e
                })(),
                zr = (function() {
                    var a = s(function*(t) {
                        if (u._isLocalStorageSupported()) {
                            typeof d.globalEventsMap == "undefined" && (d.globalEventsMap = yield u.readFromLSorCookie(Ne), typeof d.globalEventsMap == "undefined" && (d.globalEventsMap = {}));
                            var r = Re(),
                                i = d.globalEventsMap[t];
                            typeof i != "undefined" ? (i[2] = r, i[0]++) : (i = [], i.push(1), i.push(r), i.push(r)), d.globalEventsMap[t] = i, yield u.saveToLSorCookie(Ne, d.globalEventsMap)
                        }
                    });

                    function e(t) {
                        return a.apply(this, arguments)
                    }
                    return e
                })(),
                Ke, qt = a => {
                    if (j(a)) {
                        for (var e in a)
                            if (a.hasOwnProperty(e)) {
                                if (j(a[e]) || Array.isArray(a[e])) return !1;
                                Ue(a[e]) && (a[e] = et(a[e]))
                            }
                        return !0
                    }
                    return !1
                },
                Xr = (function() {
                    var a = s(function*(e, t) {
                        if (j(e)) {
                            for (var r in e)
                                if (e.hasOwnProperty(r))
                                    if (r === "Items") {
                                        if (!Array.isArray(e[r])) return !1;
                                        e[r].length > 50 && t.reportError(522, "Charged Items exceed 50 limit. Actual count: " + e[r].length);
                                        for (var i in e[r])
                                            if (e[r].hasOwnProperty(i) && (!j(e[r][i]) || !qt(e[r][i]))) return !1
                                    } else {
                                        if (j(e[r]) || Array.isArray(e[r])) return !1;
                                        Ue(e[r]) && (e[r] = et(e[r]))
                                    }
                            if (je(e[rt]) || _r(e[rt])) {
                                var n = e[rt] + "";
                                if (typeof Ke == "undefined" && (Ke = yield u.readFromLSorCookie(ze)), typeof Ke != "undefined" && Ke.trim() === n.trim()) return t.error("Duplicate charged Id - Dropped" + e), !1;
                                Ke = n, yield u.saveToLSorCookie(ze, n)
                            }
                            return !0
                        }
                        return !1
                    });
                    return function(t, r) {
                        return a.apply(this, arguments)
                    }
                })(),
                D = h("logger"),
                oe = h("oldValues"),
                xe = h("request"),
                We = h("isPersonalisationActive"),
                He = h("processEventArray");
            class jr extends Array {
                constructor(e, t) {
                    var {
                        logger: r,
                        request: i,
                        isPersonalisationActive: n
                    } = e;
                    super(), Object.defineProperty(this, He, {
                        value: ei
                    }), Object.defineProperty(this, D, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, oe, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, xe, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, We, {
                        writable: !0,
                        value: void 0
                    }), o(this, D)[D] = r, o(this, oe)[oe] = t, o(this, xe)[xe] = i, o(this, We)[We] = n
                }
                push() {
                    if (u.readFromLSorCookie(sr)) {
                        for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++) t[r] = arguments[r];
                        return o(this, He)[He](t), 0
                    } else o(this, D)[D].error("Account ID is not set")
                }
                _processOldValues() {
                    o(this, oe)[oe] && o(this, He)[He](o(this, oe)[oe]), o(this, oe)[oe] = null
                }
                getDetails(e) {
                    if (o(this, We)[We]() && (typeof d.globalEventsMap == "undefined" && (d.globalEventsMap = u.readFromLSorCookie(Ne)), typeof d.globalEventsMap != "undefined")) {
                        var t = d.globalEventsMap[e],
                            r = {};
                        if (typeof t != "undefined") return r.firstTime = new Date(t[1] * 1e3), r.lastTime = new Date(t[2] * 1e3), r.count = t[0], r
                    }
                }
            }
            var ei = (function() {
                    var a = s(function*(t) {
                        if (Array.isArray(t))
                            for (; t.length > 0;) {
                                var r = t.shift();
                                if (!je(r)) {
                                    o(this, D)[D].error(Dr);
                                    continue
                                }
                                if (r.length > 1024 && (r = r.substring(0, 1024), o(this, D)[D].reportError(510, r + "... length exceeded 1024 chars. Trimmed.")), Sr.includes(r)) {
                                    o(this, D)[D].reportError(513, r + " is a restricted system event. It cannot be used as an event name.");
                                    continue
                                }
                                var i = {};
                                if (i.type = "event", i.evtName = at(r, _t), t.length !== 0) {
                                    var n = t.shift();
                                    if (!j(n)) t.unshift(n);
                                    else {
                                        if (r === "Charged") {
                                            var l = yield Xr(n, o(this, D)[D]);
                                            if (!l) {
                                                o(this, D)[D].reportError(511, "Charged event structure invalid. Not sent.");
                                                continue
                                            }
                                        } else if (m.mode !== "SHOPIFY" && !qt(n)) {
                                            o(this, D)[D].reportError(512, r + " event structure invalid. Not sent.");
                                            continue
                                        }
                                        i.evtData = n
                                    }
                                }
                                yield o(this, xe)[xe].processEvent(i)
                            }
                    });

                    function e(t) {
                        return a.apply(this, arguments)
                    }
                    return e
                })(),
                $ = h("request"),
                T = h("logger"),
                Je = h("account"),
                z = h("session"),
                ae = h("oldValues"),
                ne = h("device"),
                vt = h("processOUL"),
                ht = h("handleCookieFromCache"),
                gt = h("deleteUser"),
                Ze = h("processLoginArray");
            class ti extends Array {
                constructor(e, t) {
                    var {
                        request: r,
                        account: i,
                        session: n,
                        logger: l,
                        device: c
                    } = e;
                    super(), Object.defineProperty(this, Ze, {
                        value: ai
                    }), Object.defineProperty(this, gt, {
                        value: oi
                    }), Object.defineProperty(this, ht, {
                        value: ii
                    }), Object.defineProperty(this, vt, {
                        value: ri
                    }), Object.defineProperty(this, $, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, T, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, Je, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, z, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, ae, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, ne, {
                        writable: !0,
                        value: void 0
                    }), o(this, $)[$] = r, o(this, Je)[Je] = i, o(this, z)[z] = n, o(this, T)[T] = l, o(this, ae)[ae] = t, o(this, ne)[ne] = c
                }
                clear() {
                    var e = this;
                    return s(function*() {
                        o(e, T)[T].debug("clear called. Reset flag has been set."), yield o(e, gt)[gt](), yield u.setMetaProp(Pt, !0)
                    })()
                }
                push() {
                    var e = arguments,
                        t = this;
                    return s(function*() {
                        for (var r = e.length, i = new Array(r), n = 0; n < r; n++) i[n] = e[n];
                        return yield o(t, Ze)[Ze](i), 0
                    })()
                }
                _processOldValues() {
                    o(this, ae)[ae] && o(this, Ze)[Ze](o(this, ae)[ae]), o(this, ae)[ae] = null
                }
            }
            var ri = (function() {
                    var a = s(function*(t) {
                        var r = this,
                            i = !0;
                        yield u.saveToLSorCookie(ge, i);
                        var n = (function() {
                            var O = s(function*(Y) {
                                var N = yield u.readFromLSorCookie(ve), K = yield u.readFromLSorCookie(M), G;
                                if (N == null) N = {}, G = Y;
                                else {
                                    G = N.id;
                                    var le = !1,
                                        B = !1;
                                    if (G == null && (G = Y[0], le = !0), d.LRU_CACHE == null && u._isLocalStorageSupported() && (d.LRU_CACHE = new It(bt), yield d.LRU_CACHE.init()), le) K != null && (d.LRU_CACHE.set(G, K), d.blockRequest = !1);
                                    else
                                        for (var Ve in Y)
                                            if (Y.hasOwnProperty(Ve)) {
                                                var Ft = Y[Ve];
                                                if (d.LRU_CACHE.cache[Ft]) {
                                                    G = Ft, B = !0;
                                                    break
                                                }
                                            } if (B) {
                                        G !== d.LRU_CACHE.getLastKey() ? yield o(r, ht)[ht](): (i = !1, yield u.saveToLSorCookie(ge, i));
                                        var yt = yield d.LRU_CACHE.get(G);
                                        yield d.LRU_CACHE.set(G, yt), yield u.saveToLSorCookie(M, yt), o(r, ne)[ne].gcookie = yt;
                                        var Gt = d.LRU_CACHE.getSecondLastKey();
                                        if ((yield u.readFromLSorCookie(ge)) && Gt !== -1) {
                                            var ci = d.LRU_CACHE.cache[Gt];
                                            yield o(r, $)[$].unregisterTokenForGuid(ci)
                                        }
                                    } else le ? K != null && (o(r, ne)[ne].gcookie = K, yield u.saveToLSorCookie(M, K), i = !1) : yield r.clear(), yield u.saveToLSorCookie(ge, !1), G = Y[0]
                                }
                                N.id = G, yield u.saveToLSorCookie(ve, N)
                            });
                            return function(N) {
                                return O.apply(this, arguments)
                            }
                        })();
                        if (Array.isArray(t) && t.length > 0) {
                            for (var l in t)
                                if (t.hasOwnProperty(l)) {
                                    var c = t[l],
                                        g = {},
                                        v = void 0;
                                    if (c.Site != null) {
                                        if (v = c.Site, ye(v) || !Br(v, {
                                                logger: o(this, T)[T]
                                            })) return
                                    } else if (c.Facebook != null) {
                                        var p = c.Facebook;
                                        !ye(p) && !p.error && (v = Kr(p))
                                    } else if (c["Google Plus"] != null) {
                                        var P = c["Google Plus"];
                                        ye(P) && !P.error && (v = xr(P, {
                                            logger: o(this, T)[T]
                                        }))
                                    }
                                    if (v != null && !ye(v)) {
                                        g.type = "profile", v.tz == null && (v.tz = new Date().toString().match(/([A-Z]+[\+-][0-9]+)/)[1]), g.profile = v;
                                        var f = [];
                                        u._isLocalStorageSupported() && (v.Identity && f.push(v.Identity), v.Email && f.push(v.Email), v.GPID && f.push("GP:" + v.GPID), v.FBID && f.push("FB:" + v.FBID), f.length > 0 && (yield n(f))), yield Wr(v, !0), g = yield o(this, $)[$].addSystemDataToObject(g, void 0), yield o(this, $)[$].addFlags(g), i && (g[Ot] = !0);
                                        var y = de(JSON.stringify(g), o(this, T)[T]),
                                            b = o(this, Je)[Je].dataPostURL;
                                        b = k(b, "type", kt), b = k(b, "d", y), yield o(this, $)[$].saveAndFireRequest(b, d.blockRequest, i, null, y)
                                    }
                                }
                        }
                    });

                    function e(t) {
                        return a.apply(this, arguments)
                    }
                    return e
                })(),
                ii = (function() {
                    var a = s(function*() {
                        d.blockRequest = !1, console.debug("Block request is false"), u._isLocalStorageSupported() && [Xe, Ne, Me, he, me, ze].forEach((function() {
                            var t = s(function*(r) {
                                yield u.deleteData("localStorage", r)
                            });
                            return function(r) {
                                return t.apply(this, arguments)
                            }
                        })()), yield u.deleteData("cookie", me, ee()), yield u.deleteData("cookie", o(this, z)[z].cookieName, d.broadDomain), yield u.deleteData("cookie", he, d.broadDomain), yield o(this, z)[z].setSessionCookieObject("")
                    });

                    function e() {
                        return a.apply(this, arguments)
                    }
                    return e
                })(),
                oi = (function() {
                    var a = s(function*() {
                        d.blockRequest = !0, o(this, T)[T].debug("Block request is true"), d.globalCache = {
                            gcookie: null,
                            REQ_N: 0,
                            RESP_N: 0
                        }, u._isLocalStorageSupported() && [M, ve, Xe, Ne, Me, he, me, ze].forEach((function() {
                            var t = s(function*(r) {
                                yield u.deleteData("localStorage", r)
                            });
                            return function(r) {
                                return t.apply(this, arguments)
                            }
                        })()), yield u.retrieveData("cookie", M, d.broadDomain), yield u.retrieveData("cookie", me, ee()), yield u.retrieveData("cookie", ve, ee()), yield u.retrieveData("cookie", o(this, z)[z].cookieName, d.broadDomain), yield u.retrieveData("cookie", he, d.broadDomain), o(this, ne)[ne].gcookie = null, yield o(this, z)[z].setSessionCookieObject("")
                    });

                    function e() {
                        return a.apply(this, arguments)
                    }
                    return e
                })(),
                ai = (function() {
                    var a = s(function*(t) {
                        if (Array.isArray(t) && t.length > 0) {
                            var r = t.pop(),
                                i = r != null && j(r) && (r.Site != null && Object.keys(r.Site).length > 0 || r.Facebook != null && Object.keys(r.Facebook).length > 0 || r["Google Plus"] != null && Object.keys(r["Google Plus"]).length > 0);
                            if (i) {
                                yield u.setInstantDeleteFlagInK();
                                try {
                                    yield o(this, vt)[vt]([r])
                                } catch (n) {
                                    o(this, T)[T].debug(n)
                                }
                            } else o(this, T)[T].error("Profile object is in incorrect format")
                        }
                    });

                    function e(t) {
                        return a.apply(this, arguments)
                    }
                    return e
                })(),
                Ee = {
                    DISABLE: 0,
                    ERROR: 1,
                    INFO: 2,
                    DEBUG: 3,
                    DEBUG_PE: 4
                },
                Ye = h("logLevel"),
                X = h("log"),
                Qe = h("isLegacyDebug");
            class se {
                constructor(e) {
                    if (Object.defineProperty(this, Qe, {
                            get: si,
                            set: void 0
                        }), Object.defineProperty(this, X, {
                            value: ni
                        }), Object.defineProperty(this, Ye, {
                            writable: !0,
                            value: void 0
                        }), this.wzrkError = {}, se.instance) return se.instance;
                    o(this, Ye)[Ye] = e == null ? Ee.INFO : e, this.wzrkError = {}, se.instance = this
                }
                static getInstance(e) {
                    return se.instance || (se.instance = new se(e)), se.instance
                }
                get logLevelValue() {
                    return this.logLevel
                }
                set logLevelValue(e) {
                    this.logLevel = e
                }
                error(e) {
                    this.logLevelValue >= Ee.ERROR && o(this, X)[X]("error", e)
                }
                info(e) {
                    this.logLevelValue >= Ee.INFO && o(this, X)[X]("log", e)
                }
                debug(e) {
                    (this.logLevelValue >= Ee.DEBUG || o(this, Qe)[Qe]) && o(this, X)[X]("debug", e)
                }
                debugShopify(e) {
                    var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "web";
                    (this.logLevelValue >= Ee.DEBUG || o(this, Qe)[Qe]) && o(this, X)[X]("debug", e, t)
                }
                debugPE(e) {
                    o(this, Ye)[Ye] >= Ee.DEBUG_PE && o(this, X)[X]("debug_pe", e)
                }
                reportError(e, t) {
                    this.wzrkError.c = e, this.wzrkError.d = t, this.error("".concat(re, " ").concat(e, ": ").concat(t))
                }
            }
            var ni = function(e, t) {
                    var r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "web";
                    try {
                        var i = new Date().getTime();
                        r === "shopify_standard_event" ? (console.log("CleverTap [".concat(i, "]: ")), console.log(JSON.parse(t))) : console.log("CleverTap [".concat(i, "]: ").concat(t))
                    } catch (n) {}
                },
                si = function() {
                    return typeof sessionStorage != "undefined" && sessionStorage.WZRK_D === ""
                },
                H = h("account"),
                R = h("logger"),
                J = h("device"),
                q = h("session"),
                F = h("request");
            class li {
                constructor(e) {
                    var {
                        browser: t,
                        accountId: r,
                        region: i,
                        targetDomain: n
                    } = e;
                    Object.defineProperty(this, H, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, R, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, J, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, q, {
                        writable: !0,
                        value: void 0
                    }), Object.defineProperty(this, F, {
                        writable: !0,
                        value: void 0
                    }), m.browser = t, m.mode = "SHOPIFY", o(this, R)[R] = new se(Ee.INFO), o(this, H)[H] = new or({
                        id: r
                    }, i, n), o(this, J)[J] = new Pr({
                        logger: o(this, R)[R]
                    }), o(this, q)[q] = new Rr({
                        logger: o(this, R)[R],
                        isPersonalisationActive: () => !1
                    }), o(this, F)[F] = new Vr({
                        logger: o(this, R)[R],
                        account: o(this, H)[H],
                        device: o(this, J)[J],
                        session: o(this, q)[q],
                        isPersonalisationActive: () => !1
                    }), this.event = new jr({
                        logger: o(this, R)[R],
                        request: o(this, F)[F],
                        isPersonalisationActive: () => !1
                    }), this.onUserLogin = new ti({
                        request: o(this, F)[F],
                        account: o(this, H)[H],
                        session: o(this, q)[q],
                        logger: o(this, R)[R],
                        device: o(this, J)[J]
                    }), Nt.setPrivateProperties({
                        logger: o(this, R)[R],
                        request: o(this, F)[F],
                        session: o(this, q)[q],
                        device: o(this, J)[J]
                    })
                }
                init() {
                    var e = this;
                    return s(function*() {
                        if (o(e, R)[R].debug("init called"), o(e, J)[J].gcookie = yield o(e, J)[J].getGuid(), yield u.removeCookieAsync("WZRK_P", ee()), !o(e, H)[H].id) return !1;
                        o(e, q)[q].cookieName = Et + "_" + o(e, H)[H].id;
                        var t = yield u.retrieveData("localStorage", lr);
                        t && (o(e, R)[R].logLevelValue = t)
                    })()
                }
                logShopifyEvents(e, t) {
                    o(this, R)[R].debugShopify(e, t)
                }
                pageChanged() {
                    var e = this;
                    return s(function*() {
                        var t = m.browser.document.location.href,
                            r = yield o(e, q)[q].getSessionCookieObject(), i = typeof r.p == "undefined" ? 0 : r.p;
                        r.p = ++i, yield o(e, q)[q].setSessionCookieObject(r);
                        var n = {};
                        n = yield o(e, F)[F].addSystemDataToObject(n, void 0), n.cpg = t;
                        var l = o(e, H)[H].dataPostURL,
                            {
                                protocol: c
                            } = m.browser.document.location;
                        c = c.replace(":", ""), n.af = {
                            protocol: c
                        }, l = k(l, "type", "page"), l = k(l, "d", de(JSON.stringify(n), o(e, R)[R])), yield o(e, F)[F].addFlags(n), yield o(e, F)[F].saveAndFireRequest(l, d.blockRequest)
                    })()
                }
            }
            return li
        })(), zt = Ci
    });
    var jt = Oe(() => {});
    var tr = pi(er => {
        $t();
        Xt();
        jt();
        var Pi = S => {
            if (S.isMultiInstance === "true") {
                let s = S.accounts;
                if (typeof s == "string") try {
                    s = JSON.parse(s)
                } catch (C) {
                    console.log("Failed to parse accounts from pixel settings"), console.log(C), s = []
                }
                if (Array.isArray(s) && s.length > 0) return s[0]
            }
            return S
        };
        St(x => Jt(null, [x], function*({
            settings: S,
            analytics: s,
            browser: C,
            init: Z
        }) {
            C = Ht(Wt({}, C), {
                document: Z.context.document
            });
            let $e = "",
                h = "",
                o = Pi(S),
                L = new zt({
                    browser: C,
                    accountId: o.accountId,
                    region: o.region,
                    targetDomain: S.targetDomain
                });
            yield L.init(), L.logShopifyEvents(`accountId: ${o.accountId}`, "web"), L.logShopifyEvents(`region: ${o.region}`, "web"), L.logShopifyEvents(`targetDomain: ${S.targetDomain}`, "web"), L.logShopifyEvents(`captureShippingPhoneNumber: ${o.captureShippingPhoneNumber}`, "web")
        }))
    });
    var Fi = _i(tr());
})();