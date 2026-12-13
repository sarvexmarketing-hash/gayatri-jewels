! function() {
    "use strict";
    let doc = document,
        locn = location,
        perf = performance,
        loc = window ? .location,
        nav = navigator,
        win = window,
        nua = nav ? .userAgent,
        adz = "adz",
        cjs = doc ? .currentScript || {
            dossier: {}
        },
        pav = perf ? .getEntriesByType("navigation")[0];
    var e, t, n, r, i, a, o, u, c, s, f, d, l, m, v, p, h, g, T, y, E, S, C, b, w, L, F, M, A, B, I, P, x, D, k, N, q, R, H, O, _, j, V, U, z, G, J, tnd = nav ? .doNotTrack || win ? .doNotTrack || void 0,
        final = {
            visit: {},
            interaction: {},
            events: []
        },
        cwv = {
            lcp: [2500, 4e3],
            cls: [.1, .25],
            fcp: [1500, 3e3],
            ttfb: [800, 1800],
            inp: [200, 500],
            pageload: [3e3, 6e3],
            pageContentLoaded: [1200, 2e3],
            firstevt: [2e3, 5e3]
        },
        benchmark = {
            type: "analytic",
            data: {}
        },
        lantern = {
            uniqueKey: "qJVmaOQu",
            hostString: loc ? .hostname,
            addressString: loc ? .pathname,
            xrid: null
        },
        setting = {
            pageloaded: !1,
            api: "https://gorum.auditzy.com/api/rum/beacon",
            sampling_rate: "100",
            capi: "https://gorum.auditzy.com/api/rum/ct",
            timer: {
                obj: null,
                ms: 100
            },
            bf: {},
            info: {
                query: loc ? .search,
                start: 0,
                consent: 1,
                corewv: 1
            }
        },
        pvList = [],
        pvCur = null,
        pvSeq = 0,
        putPv = null,
        adzRes = new Map;
    try {
        new PerformanceObserver(t => {
            for (const e of t.getEntries()) adzRes.set(e.name, e), adzRes.size > 400 && adzRes.delete(adzRes.keys().next().value)
        }).observe({
            type: "resource",
            buffered: !0
        })
    } catch (t) {}
    var adzLcpEl = new Map;
    try {
        new PerformanceObserver(t => {
            for (const e of t.getEntries()) {
                const t = e ? .element;
                if (t) {
                    try {
                        adzLcpEl.set(e ? .url || "", {
                            tagName: t.tagName || "",
                            outerHTML: t.outerHTML || "",
                            innerText: t.innerText || "",
                            attrs: {
                                alt: t.getAttribute("alt"),
                                loading: t.getAttribute("loading"),
                                fetchpriority: t.getAttribute("fetchpriority"),
                                class: t.getAttribute("class"),
                                title: t.getAttribute("title")
                            }
                        })
                    } catch (t) {}
                    adzLcpEl.size > 20 && adzLcpEl.delete(adzLcpEl.keys().next().value)
                }
            }
        }).observe({
            type: "largest-contentful-paint",
            buffered: !0
        })
    } catch (t) {}

    function lcpEl(t) {
        const e = t ? .element;
        if (e) return e;
        const n = adzLcpEl.get(t ? .url || "");
        return n ? {
            tagName: n.tagName,
            outerHTML: n.outerHTML,
            innerText: n.innerText,
            getAttribute: t => n.attrs[t] ? ? null
        } : null
    }

    function pvMake(t, e, n, i) {
        let r;
        try {
            r = new URL(e || loc ? .href, loc ? .origin)
        } catch (t) {
            r = {
                href: loc ? .href,
                pathname: loc ? .pathname
            }
        }
        const a = {
            id: gui(),
            navId: t || 0,
            url: r ? .href,
            path: r ? .pathname,
            navType: n || "navigate",
            start: Math.round(i || 0),
            idx: pvSeq,
            ctx: {},
            metrics: {},
            timer: null
        };
        return pvSeq += 1, pvList.push(a), pvList.length > 6 && pvList.shift(), a
    }

    function pvAdopt(t) {
        return pvCur = t, lantern.interactionId = t.id, lantern.addressString = t.path, final.interaction = {
            type: "interaction",
            data: t.ctx
        }, t
    }

    function pvNew(t, e, n, i) {
        return pvAdopt(pvMake(t, e, n, i))
    }

    function pvById(t) {
        if (!t) return null;
        for (let e = pvList.length - 1; e >= 0; e--)
            if (pvList[e].navId === t) return pvList[e];
        return null
    }

    function pvFor(t) {
        if (!t) return pvCur;
        const e = pvById(t.navigationId);
        if (e) return e;
        if (t.navigationURL)
            for (let e = pvList.length - 1; e >= 0; e--)
                if (pvList[e].url === t.navigationURL) return pvList[e];
        return "soft-navigation" === t.navigationType && t.navigationURL ? pvMake(t.navigationId, t.navigationURL, "soft_navigation", t.navigationStartTime) : pvCur
    }

    function pvFlush(t) {
        t && (t.timer && (clearTimeout(t.timer), t.timer = null), store ? .confirmed && 0 != Object ? .keys(t.metrics) ? .length && assemble(t))
    }

    function ea() {
        let sst = sessionStorage,
            queue = [],
            f = function() {
                queue.push(arguments)
            },
            sd;
        if (f.q = queue, win.adz = f, sd = JSON.parse(sst ? .getItem("adz") || '{ "views": 0 }'), sd.views += 1, sd ? .urls && sd ? .regex) {
            void 0 !== sd ? .urls && 0 !== Object ? .keys(sd ? .urls) ? .length || (sd.urls = {
                absolute: {
                    "/": {
                        type: "home"
                    }
                },
                match: {
                    "/": {
                        regexp: 1,
                        type: "pages"
                    }
                }
            });
            let page = eval("(" + sd.regex + ")")(sd ? .urls, location ? .pathname);
            page && !page ? .type && (sd.page = page, sst ? .setItem("adz", JSON.stringify(sd)))
        }
        win.adz.storage = sd
    }
    tnd = void 0 === tnd ? -1 : tnd && !["no", "unspecified"].includes(tnd) ? 1 : 0, setting.info.dnt = 1 === tnd, ea();
    var store = win[adz] ? .storage || {};

    function onPageChange() {
        setting.rotpend || (put("fullPageUrl", win ? .location ? .href, "interaction", 1), resolveXrid())
    }

    function getReqId() {
        const t = perf ? .getEntriesByType ? .("navigation") ? .[0];
        if (!t ? .serverTiming ? .length) return null;
        const e = t ? .serverTiming ? .find(t => "requestID" === t ? .name);
        return e ? .description || null
    }

    function resolveXrid() {
        return lantern.xrid || (lantern.xrid = getReqId()), lantern ? .xrid
    }

    function rbr() {
        const t = win ? .performance ? .getEntries(),
            e = t.filter(t => "blocking" === t ? .renderBlockingStatus);
        put("rbr", JSON.stringify(e), "interaction")
    }! function() {
        if (!resolveXrid()) {
            try {
                new PerformanceObserver((t, e) => {
                    resolveXrid() && e ? .disconnect()
                }).observe({
                    type: "navigation",
                    buffered: !0
                })
            } catch (t) {}
            win ? .addEventListener ? .("load", function() {
                setTimeout(resolveXrid, 0)
            }, {
                once: !0
            })
        }
    }(),
    function() {
        if (!trackPage()) return;
        const t = ["img", "video", "audio", "media"],
            e = ["fetch", "xmlhttprequest"],
            n = "https://gorum.auditzy.com/api/rum/res/beacon";

        function i(t, e, i) {
            if (!i || 0 === i.length) return;
            const r = {
                visitId: lantern ? .visitId,
                interactionId: lantern ? .interactionId,
                addressString: lantern ? .addressString,
                xrid: resolveXrid(),
                uniqueKey: lantern ? .uniqueKey,
                hostString: lantern ? .hostString,
                linkUid: lantern ? .linkUid,
                fullPageUrl: window.location.href,
                type: t,
                [e]: JSON.stringify(i)
            };
            navigator.sendBeacon ? .(n, JSON.stringify(r)) || fetch(n, {
                method: "POST",
                body: JSON.stringify(r),
                headers: {
                    "Content-Type": "application/json"
                }
            })
        }

        function r() {
            const n = function() {
                    const t = new Map;
                    return performance.getEntriesByType("resource").forEach(n => {
                        e.includes(n.initiatorType) && !n.name.includes("auditzy") && t.set(n.name, (t.get(n.name) || 0) + 1)
                    }), Array.from(t.entries()).filter(([, t]) => t > 1).map(([t, e]) => ({
                        url: t,
                        count: e
                    })).sort((t, e) => e.count - t.count)
                }(),
                r = performance.getEntriesByType("resource").filter(e => t.includes(e.initiatorType)).map(t => ({
                    request_name: t.name,
                    request_type: t.initiatorType,
                    request_size: t.transferSize || t.encodedBodySize || 0
                }));
            i("dar", "dar", n), i("gmr", "gmr", r), performance.clearResourceTimings ? .()
        }
        window.addEventListener("load", r), window.addEventListener("beforeunload", r), window.addEventListener("pagehide", r), ["pushState", "replaceState"].forEach(t => {
            const e = history[t];
            history[t] = function() {
                return r(), e.apply(this, arguments)
            }
        });
        let a = location.href;
        ! function t() {
            location.href !== a && (a = location.href, r()), requestAnimationFrame(t)
        }()
    }(),
    function() {
        const t = window ? .auditzy ? ._queue || [];
        window.auditzy = window.auditzy || {}, window.auditzy._queue = t;
        const e = function(t) {
            t && "object" == typeof t && (t => {
                try {
                    const e = JSON ? .parse(sessionStorage ? .getItem("adz")),
                        n = e ? .visitId,
                        i = {
                            visitId: n,
                            ca: t ? .action || t ? .ca,
                            uk: lantern ? .uniqueKey,
                            url: lantern ? .addressString,
                            ov: "string" == typeof t ? .order_value ? Number(t.order_value) : t ? .order_value || 0
                        },
                        r = setting ? .capi;
                    navigator.sendBeacon ? navigator.sendBeacon(r, JSON.stringify(i)) : fetch(r, {
                        method: "POST",
                        body: JSON.stringify(i),
                        headers: {
                            "Content-type": "application/json; charset=UTF-8"
                        }
                    })
                } catch (t) {
                    console.error("sendEvent error:", t)
                }
            })(t)
        };
        if (window.auditzy.push = function(t) {
                try {
                    e(t)
                } catch (t) {
                    console.error("Error processing item:", t)
                }
            }, window.auditzy.trackEvent = function(t, n) {
                e({
                    event: t,
                    ...n
                })
            }, Array.isArray(window ? .auditzy ? ._queue)) {
            try {
                window.auditzy._queue.forEach(e)
            } catch (t) {
                console.error("Error processing _queue", t)
            }
            window.auditzy._queue = []
        }
        window.auditzy._queue && "function" == typeof window ? .auditzy ? ._queue ? .push && (window.auditzy._queue.push = function(...t) {
            return t ? .forEach(t => {
                try {
                    e(t)
                } catch (t) {
                    console.error("Error processing queue item:", t)
                }
            }), this.length
        }.bind(window ? .auditzy ? ._queue))
    }(), doc ? .addEventListener("DOMContentLoaded", function() {
        onPageChange(), rbr()
    }), win ? .addEventListener("popstate", function() {
        onPageChange(), rbr()
    });
    const originalPushState = history ? .pushState;

    function gui() {
        if (window ? .crypto && "function" == typeof crypto ? .randomUUID) return crypto ? .randomUUID();
        let t = (new Date) ? .getTime();
        return "xxxxxxxx-xxxx-1xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, () => {
            let e = (t + 16 * Math.random()) % 16 | 0;
            return t = Math.floor(t / 16), ("x" === c ? e : 3 & e | 8) ? .toString(16)
        })
    }

    function sld(t, e) {
        let n = {
            duration: 0
        };
        if ("sourceURL" in (t ? .scripts ? .[0] || {})) {
            const i = glmt(t);
            for (const t in i) put(e + "Lft" + t, i[t]);
            for (let e = 0; e < t.scripts.length; e++) t.scripts[e].duration > n.duration && (n = t.scripts[e]);
            const r = n.sourceURL ? .length ? new URL(n.sourceURL) : {
                hostname: "unset",
                pathname: "self"
            };
            r ? .pathname == loc ? .pathname && (r.pathname = "self"), r.protocol && 0 !== r.protocol ? .indexOf("http") && (r.pathname = r.hostname + r.pathname, r.hostname = r.protocol.replace(/:$/, ""));
            for (const t of ["hostname", "pathname"]) r[t] && put(e + "Lfs" + t, r[t]);
            put(e + "Lfi", n.invoker), put(e + "Lfit", n.invokerType), n.sourceFunctionName ? .length && put(e + "Lfsf", n.sourceFunctionName || "unset"), n.windowAttribution && put(e + "Lfsw", n.windowAttribution);
            const a = glst(n);
            for (const t in a) put(e + "Lfs" + t, Math.round(a[t]))
        }
    }

    function glmt(t) {
        let e = {
            Duration: 0
        };
        for (const n in t.timing) t.timing[n] > e.Duration && (e = {
            Duration: Math.round(t.timing[n]),
            Name: n
        });
        return e.Duration ? (e.Total = Math.round(t.duration), e) : {}
    }

    function glst(t) {
        return t.startTime ? {
            Compile: Math.max(0, t.executionStart - t.startTime),
            Execute: t.startTime + t.duration - t.executionStart
        } : {}
    }

    function gil(t, e) {
        let n = {
            duration: 0
        };
        const i = e || gils(t);
        for (let t = 0; t < i.length; t++) i[t].duration > n.duration && (n = i[t]);
        if (!n.duration) return {};
        const r = n,
            a = r.startTime + r.duration,
            o = {
                deferred_duration: r.firstUIEventTimestamp ? Math.max(0, r.firstUIEventTimestamp - r.startTime) : 0,
                delay: r.firstUIEventTimestamp ? Math.max(0, r.startTime - r.firstUIEventTimestamp) : 0,
                render_duration: r.styleAndLayoutStart - r.renderStart,
                work_duration: r.renderStart ? r.renderStart - r.startTime : r.duration,
                total_forced_style_layout_duration: r.scripts.reduce(function(t, e) {
                    return t + e.forcedStyleAndLayoutDuration
                }, 0)
            };
        return o.style_layout_duration = r.styleAndLayoutStart ? a - r.styleAndLayoutStart : 0, Object.assign({}, n.toJSON(), {
            timing: o
        })
    }

    function gils(t) {
        const e = [];
        let n = 0;
        for (; n < setting.loafs.length; n++)
            if (r = t, (i = setting.loafs[n]).startTime < r.startTime + r.duration && r.startTime < i.startTime + i.duration) e.push(setting.loafs[n]);
            else if (e.length) break;
        var i, r;
        return setting.loafs.splice(0, 1 + n), e
    }

    function slb(t, e, n, i) {
        const r = perf.getEntriesByType("long-animation-frame"),
            a = [];
        for (let n = 0; n < r ? .length; n++) {
            const i = r[n];
            i.endTime = i.startTime + i.duration, i.endTime > e || i.endTime < t || (i.durations = {
                work: i.renderStart ? i.renderStart - i.startTime : i.duration,
                render: i.renderStart ? i.endTime - i.renderStart : 0
            }, a.push(i))
        }
        let o = null;
        i && (o = a ? .reduce((t, e) => e.durations.render > t.durations.render ? e : t, a[0]));
        const s = clone(n.attribution || {}, {
            loafCount: 0,
            workDuration: 0,
            renderDuration: 0,
            endTime: o ? .endTime || e,
            startTime: o ? .endTime ? a[0].startTime : t
        });
        for (let t = 0; t < a.length && (s.loafCount++, s.workDuration += a[t].durations.work, s.renderDuration += a[t].durations.render, !(o && a[t].startTime >= o.startTime)); t++);
        if (s.timeToFirstByte = s.timeToFirstByte || 0, s.idleDuration = s.endTime - s.startTime - s.workDuration - s.renderDuration - (s.timeToFirstByte || 0), n) {
            const t = n.name.toLowerCase();
            put(t + "LoafTotalCount", Math.round(s.loafCount)), put(t + "IdleDuration", Math.round(s.idleDuration)), put(t + "WorkDuration", Math.round(s.workDuration)), put(t + "RenderDuration", Math.round(s.renderDuration)), put(t + "ResourceTtfb", Math.round(s.timeToFirstByte))
        }
        return {
            name: n || "FCP",
            value: s.endTime - t,
            attribution: s
        }
    }

    function gkwc(t, e, n) {
        const i = [];

        function r(t, a) {
            if (e(t)) {
                const e = {};
                for (const i in n) {
                    let r = t[i];
                    r && r.length && (r = Array.isArray(r) ? r.map(function(t) {
                        return t.reason || t
                    }) : r, e[i] = Array.isArray(r) ? r.join(n[i]) : n[i].replace("%s", r))
                }
                const r = Object.values(e);
                r.length > 0 && i.push((a > 1 ? "iframe" + ("reasons" in n ? ":" : "") : "") + r.join(""))
            }
            t.children && t.children.length > 0 && t.children.forEach(function(t) {
                r(t, 1 + a)
            })
        }
        return n = n || {
            id: "#%s",
            src: "[src=%s]",
            name: "[name=%s]",
            reasons: ","
        }, t.children && t.children.length > 0 && t.children.forEach(function(t) {
            r(t, 1)
        }), i
    }

    function bcnr(t) {
        if ("back_forward" != t.type.replace("-", "_") || !t.notRestoredReasons) return;

        function e(t) {
            return t ? .reasons ? .length
        }
        const n = {
            elements: gkwc({
                children: [t.notRestoredReasons]
            }, e, {
                id: "#%s",
                name: "[name=%s]"
            }),
            reasons: gkwc({
                children: [t.notRestoredReasons]
            }, e, {
                reasons: ", "
            })
        };
        for (const t in n) n[t].length && put("ttfbNnotRestored" + t, n[t].join(";"))
    }

    function metricValues(t, e) {
        if (!(t in cwv)) return 0;
        let n = 100,
            i = cwv[t][0],
            r = cwv[t][1],
            a = [{
                b: i / 2,
                p: 0
            }, {
                b: i,
                p: 10
            }, {
                b: r,
                p: 40
            }, {
                b: i + r,
                p: 50
            }];
        for (let t = 0; t < a ? .length; t += 1) {
            if (e < a[t] ? .b) {
                if (!a[t] ? .p) return 100;
                let i = a[-1 + t].b;
                return Math.round(n - a[t] ? .p * (e - i) / (a[t] ? .b - i))
            }
            n -= a[t] ? .p
        }
        return 0
    }

    function urlCheck(t, e) {
        let n = [],
            i = document,
            r = t ? .absolute[e] || {
                type: !1
            };
        if (r ? .type) r.track = 1;
        else
            for (let a in t ? .match) {
                let o = t ? .match[a];
                if (!o ? .regexp && i ? .querySelector(a) || o ? .regexp && (n = e ? .match(a))) {
                    r = o, o ? .label && (n = e ? .match(o ? .label)), n && (r.sub = n ? .slice(1) ? .join(" ")), r.track = 1;
                    break
                }
            }
        if (r ? .samplingrate) {
            if (r.samplingrate < 0) return r.track = 0, r;
            Math.floor(100 * Math.random()) + 1 >= r ? .samplingrate && (r.track = 0)
        }
        return r
    }

    function trackPage(t) {
        return setting ? .info ? .corewv ? (store ? .urls ? .absolute && !setting ? .page ? .track && (setting.page = urlCheck(store ? .urls, lantern ? .addressString), store.regex = urlCheck ? .toString()), setting ? .page || (setting.page = {}), put("webvitals", setting ? .page ? .track || 0, "config"), setting ? .info ? .corewv) : 0
    }

    function initSession() {
        const t = parseInt(setting ? .sampling_rate) || 100;
        if (!(100 * Math.random() < t)) return 0;
        if (win[adz].runs = (win[adz] ? .runs || 0) + 1, win[adz].runs > 1) return 0;
        if (store ? .urls || (store.samplingrate = 100, store.urls = {
                absolute: {
                    "/": {
                        type: "home"
                    }
                },
                match: {
                    "/": {
                        regexp: 1,
                        type: "pages"
                    }
                }
            }), 0 > lantern ? .hostString ? .indexOf("www.giva.co") || !trackPage()) return unfurl(), 0;
        if (pvNew(pav ? .navigationId, loc ? .href, "navigate", 0), setting.info.spos = 0, setting.info.scnt = 0, setting.info.sdir = "", setting.del = doc ? .documentElement, put("docHeight", Math.max(doc ? .body ? .scrollHeight || 0, setting ? .del ? .scrollHeight || 0), "config"), put("screenHeight", setting ? .del ? .clientHeight, "config"), store.visitId = lantern.visitId = final.interaction.visitId = store ? .visitId || gui(), store ? .confirmed) return lantern.visitId = store ? .visitId, 1;
        final.visit = {
            type: "visit",
            data: {}
        };
        let e = {};
        if (setting ? .info ? .consent || setting ? .info ? .consent_device) {
            let t = win ? .devicePixelRatio || 0;
            e.darkTheme = win ? .matchMedia("(prefers-color-scheme: dark)") ? .matches, e.motionSensitivity = win ? .matchMedia("(prefers-reduced-motion)") ? .matches, e.saveDataPreference = nav ? .connection ? nav ? .connection ? .saveData ? 1 : 0 : -1, put("memorySize", nav ? .deviceMemory ? 1024 * nav ? .deviceMemory : null, "visit"), put("devicePixelRatio", t ? .5 * Math.round(t / .5) : null, "visit"), put("firstByteMetrics", nav ? .maxTouchPoints, "visit"), put("processorCount", nav ? .hardwareConcurrency ? nav ? .hardwareConcurrency : null, "visit")
        }
        for (let t in e) put(t, -1 !== e[t] ? e[t] ? "enabled" : "disabled" : "unsupported", "visit");
        return 1
    }

    function userGeography() {
        fetch("https://get.geojs.io/v1/ip/country", {
            redirect: "error"
        }).then(t => t ? .text()).then(t => {
            put("userLocale", t ? .trim(), "visit"), pushInfo()
        }).catch(t => {
            pushInfo()
        }), fetch("https://get.geojs.io/v1/ip/geo.json", {
            redirect: "error"
        }).then(t => t ? .json()).then(t => {
            put("userRegion", t ? .region, "visit"), pushInfo(), put("userCity", t ? .city, "visit"), pushInfo()
        }).catch(t => {
            pushInfo()
        })
    }

    function fetchDataSize(t) {
        let e = {
                start: -1,
                end: -1
            },
            n = {
                Plot: {
                    prefix: "fcp",
                    data: {
                        VisualBlocking: {}
                    }
                },
                Duration: {
                    prefix: "fcp",
                    divide: 1,
                    data: {
                        SecondEntities: 0,
                        ThirdEntities: 0,
                        TotalBlockingDelay: 0,
                        VisualBlocking: 0
                    }
                },
                Kilobytes: {
                    divide: 1024,
                    data: {
                        Total: 0,
                        Html: pav ? .transferSize
                    }
                }
            },
            i = {
                link: {
                    ext: ".css",
                    type: "Css"
                },
                script: {
                    ext: ".js",
                    type: "Script"
                },
                img: {
                    type: "Image"
                }
            },
            r = perf ? .getEntriesByType("resource");
        for (let a = 0; a < r ? .length; a += 1) {
            let o = r[a],
                s = i[o ? .initiatorType],
                l = s ? s ? .type : "";
            "script" != o ? .initiatorType || o ? .name ? .startsWith(loc ? .origin) || (n.Duration.data.ThirdEntities += o ? .duration), o ? .renderBlockingStatus && "blocking" == o ? .renderBlockingStatus && (l in n ? .Plot ? .data ? .VisualBlocking || (n.Plot.data.VisualBlocking[l] = 0), n.Plot.data.VisualBlocking[l] += 1, n.Duration.data.sumrenderblocking += o ? .duration, e.start < 0 && (e.start = o ? .startTime), o.responseEnd > e ? .end && (e.end = o ? .responseEnd)), o.duration > 0 && o.responseEnd < t && (o.initiatorType in i && (!s ? .ext || o ? .name ? .indexOf(s ? .ext) > 0) && (l in n ? .Kilobytes ? .data || (n.Kilobytes.data[l] = 0), n.Kilobytes.data[l] += o ? .transferSize), n.Kilobytes.data.Total += o ? .transferSize)
        }
        for (let t in n.Duration.data.VisualBlocking = e ? .end - e ? .start, n)
            for (let e in n[t] ? .data) {
                let i = ((e.indexOf("Entities") > 0 ? null : n[t] ? .prefix) || "pageload") + t + e;
                n[t].divide ? put(i, Math.round(n[t] ? .data[e] / n[t] ? .divide)) : put(i, "Plot" != t ? n[t] ? .data[e] : Object ? .keys(n[t] ? .data[e]) ? .map(function(i) {
                    return n[t] ? .data[e][i] + " " + i
                }) ? .join(" + ") || "none")
            }
    }

    function recall(t, e) {
        "function" == typeof t && t(e) || "string" == typeof t && win[t](e)
    }

    function put(t, e, n, i) {
        if (null == e) return;
        "navigationtype" == t && (e = e ? .replaceAll("-", "_")), n = ["visit", "config", "analytic"].includes(n) ? n : "interaction", setting.bf[t] = {
            val: e,
            table: n
        };
        const r = putPv || pvCur;
        if ("analytic" == n) r && (r.metrics[t] = e);
        else if ("config" == n) setting.info[t] = e;
        else if ("visit" == n) {
            if (final ? .visit ? .data) {
                if (t in final.visit.data && !i) return;
                final.visit.data[t] = e
            }
        } else if (r) {
            if (t in r.ctx && !i) return;
            r.ctx[t] = e
        }
    }

    function pvType(t) {
        if (0 === t ? .indexOf("soft")) return "successive";
        if (["reload", "back_forward", "back_forward_cache"].includes(t)) return "successive";
        let e = 0;
        if (setting ? .info ? .consent) {
            if (e = 1, null !== sessionStorage.getItem(adz)) return "successive";
            if (null !== localStorage.getItem(adz)) return "returning"
        }
        return !e && cjs ? .src && 0 == perf ? .getEntriesByName(cjs ? .src)[0] ? .transferSize ? pav.domainLookupEnd == pav ? .domainLookupStart ? "successive" : "returning" : "unique"
    }

    function webload(t) {
        bcnr(pav);
        let e = nav ? .connection || {},
            n = {
                bandwidthType: e ? .effectiveType || "unknown",
                layoutType: setting ? .page ? .type || "unknown",
                viewFrequency: store ? .views || 0,
                origin: doc ? .referrer || "unknown",
                agent: nav ? .userAgent || "unknown",
                fullPageUrl: pvCur ? .url || win ? .location ? .href || "unknown",
                downloadSpeed: parseInt(e ? .downlink || -1),
                actionMethod: loc ? .search ? .length > 1 ? "query string" : "get",
                requestArgs: "none",
                renderState: doc ? .visibilityState || "unknown",
                userViewType: pvType(t),
                systemEntropy: pav.systemEntropy || "unknown",
                navigationId: pvCur ? .navId || 0,
                navigationUrl: pvCur ? .url || "unknown",
                navigationStartTime: pvCur ? .start || 0,
                softNavIndex: pvCur ? .idx || 0,
                displayWindow: (win ? .visualViewport ? [~~visualViewport ? .width, ~~visualViewport ? .height] : [~~doc ? .documentElement ? .clientWidth, ~~doc ? .documentElement ? .clientHeight]) ? .join("x")
            };
        for (let t in setting ? .page ? .sub && (n.template_sub = setting ? .page ? .sub), n) t in final ? .interaction ? .data || put(t, n[t]);
        let i = {
            language: {
                selector: "html[lang]",
                attr: "lang"
            }
        };
        for (let t in i) {
            let e = i[t],
                n = doc ? .querySelector(e ? .selector || 'meta[name="' + adz + ":" + (e ? .key || t) + '"]'),
                r = n ? (n ? .getAttribute(e ? .attr || "content") || n ? .textContent) ? .trim() : "(undefined)";
            null !== r && put(t, r ? .toLowerCase())
        }
        let r = 0;
        store ? .confirmed || final ? .visit ? .data ? .userLocale || (r = 1, userGeography()), r || pushInfo()
    }

    function spiralLine() {
        for (let t in cjs ? .dossier) setting.info[t.replace(/[\W_]+/g, "-")] = cjs ? .dossier[t];
        if ("function" == typeof handle) {
            let t = win[adz] ? .q || [];
            for (let e = 0; e < t ? .length; e += 1) handle ? .apply(this, t[e])
        }
    }

    function launchAdz() {
        initSession() && (spiralLine(), webload(), ["pushState", "replaceState"].forEach(t => {
            win.history["_" + t] = win ? .history[t], win.history[t] = new Proxy(win ? .history[t], {
                apply(t, e, n) {
                    let [i, r, a] = n;
                    return lantern.addressString != a && deferRotate("spa"), t ? .apply(e, n)
                }
            })
        }))
    }

    function getPortal(t) {
        if (0 == setting ? .info ? .consent) return [];
        let e = t ? .toLowerCase() ? .indexOf("; wv") > 0 || /iphone|ipod|ipad/i.test(t) && !/safari/i.test(t) && !nav ? .standalone ? "yes" : "no",
            n = "unknown",
            i = {
                "like Mac": "iOS",
                Android: "Android",
                Linux: "Linux",
                Mac: "macOS",
                Win: "Windows"
            };
        for (let e in i)
            if (i ? .hasOwnProperty(e) && -1 != t ? .indexOf(e)) {
                n = i[e];
                break
            }
        let r, a = t ? .match(/(opera|chrome|safari|firefox|msie|trident(?=\/))\/?\s*(\d+)/i) || [];
        if (/trident/i.test(a[1])) return r = /\brv[ :]+(\d+)/g.exec(t) || [], [e, "IE", r[1] || "", n];
        if ("Chrome" === a[1]) {
            if (null != (r = t.match(/\bEdg\/(\d+)/))) return [e, "Microsoft Edge", r[1], n];
            if (null != (r = t.match(/\bOPR\/(\d+)/))) return [e, "Opera", r[1], n];
            a[1] = "Google " + a[1]
        }
        return a = a[2] ? [a[1], a[2]] : [nav.appName, nav.appVersion, "-?"], null != (r = t ? .match(/version\/(\d+)/i)) && a.splice(1, 1, r[1]), [e, a[0], a[1], n]
    }

    function getDRT() {
        if ("undefined" != typeof performance && performance ? .getEntriesByType) {
            const t = performance.getEntriesByType("resource");
            if (t ? .length > 0) {
                const e = t.filter(t => t ? .responseStatus >= 400 && t ? .responseStatus < 600).map(t => ({
                    name: t ? .name ? ? "",
                    initiatorType: t ? .initiatorType ? ? "",
                    startTime: t ? .startTime ? ? 0,
                    responseStatus: t ? .responseStatus ? ? 0
                }));
                return e.length ? JSON.stringify(e) : null
            }
        }
        return null
    }
    async function pushInfo() {
        let t = !store ? .confirmed,
            e = Math.floor(100 * Math.random()) + 1;
        if (t && store.samplingrate < 100 && e >= store ? .samplingrate && (store.urls = {}), "function" == typeof nav ? .getBattery && await (nav ? .getBattery() ? .then(t => {
                put("energyStatus", 10 * Math.round(100 * t ? .level / 10))
            })), t) {
            let t = "desktop";
            if (nav ? .userAgentData) {
                let e = nav ? .userAgentData;
                if (e ? .brands ? .length) {
                    let t = {
                        brand: ""
                    };
                    for (let n = 0; n < e ? .brands ? .length; n += 1) 0 > e ? .brands[n] ? .brand ? .indexOf("Brand") && e ? .brands[n] ? .brand ? .length > t ? .brand ? .length && (t = e ? .brands[n]);
                    put("browserRelease", parseInt(t ? .version), "visit"), put("browserTag", t ? .brand, "visit")
                }
                let n = ["Architecture", "Bitness", "Model", "Platform", "PlatformVersion"];
                await e.getHighEntropyValues(n).then(e => {
                    t = e.mobile ? "mobile" : "desktop";
                    for (let t = 0; t < n ? .length; t += 1) n[t] in e && e[n[t]] && put("device" + prop, "visit")
                })
            }
            "mobile" != t && (t = /(tablet|ipad|playbook|silk)|(android(?!.*mobi))/.test(nua ? .toLowerCase()) ? "tablet" : /Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(nua) ? "mobile" : "desktop"), put("deviceCategory", t, "visit");
            let e = nua ? .match(/\b\w*(gle|ing|ro)?bot|crawl|spider\w*\b/i);
            put("botIdentifier", e ? e[0] : "none", "visit"), ["none", "unknown"].includes(final ? .visit ? .data ? .bot_name) || put("isBot", 1, "config");
            let n = getPortal(nua),
                i = ["inAppBrowser", "browserTag", "browserRelease", "platformCategory"];
            for (let t = 0; t < n ? .length; t += 1) t in i && put(i[t], n[t], "visit");
            store.visit = final ? .visit ? .data, put("networkResourceTimings", getDRT(), "visit")
        }
        if (unfurl(), !trackPage()) return;
        let n = null;
        if (setting ? .info ? .query ? .length > 1) {
            n = new URLSearchParams(setting ? .info ? .query);
            let t = [];
            for (let e of n ? .keys()) t ? .push(e);
            t ? .sort(), put("requestArgs", t ? .join("&"), null, 1)
        }
        assemble()
    }

    function spread(t, e) {
        return Object ? .assign({}, t, e)
    }

    function unfurl() {
        if (!setting ? .info ? .consent) return;
        setting ? .info ? .dnt && (store.urls = {});
        let t = spread(store);
        sessionStorage ? .setItem(adz, JSON.stringify(t)), null === localStorage ? .getItem(adz) && localStorage ? .setItem(adz, (new Date) ? .getTime())
    }

    function bfcTrack(t) {
        pvFlush(pvCur), setting.loafs = [], store.views += 1, pvNew(pav ? .navigationId, loc ? .href, t, 0), put("start", e || perf.now(), "config"), put("navigationtype", t, "interaction", 1), spiralLine(), webload(t)
    }

    function deferRotate(t) {
        setting.rotpend = 1;
        const e = () => {
            setting.rotpend = 0, bfcTrack(t)
        };
        win ? .requestIdleCallback ? win.requestIdleCallback(e, {
            timeout: 300
        }) : setTimeout(e, 0)
    }

    function process(t) {
        try {
            processMetric(t)
        } finally {
            putPv = null
        }
    }

    function processMetric(t) {
        setting ? .info ? .callback && recall(setting ? .info ? .callback, t), putPv = pvFor(t);
        let e = (t ? .navigationType || "navigate") ? .replace(/-/g, "_");
        if (setting ? .bf ? .navigationtype && setting ? .bf ? .navigationtype ? .val == e || (put("navigationtype", e, null, !0), "back_forward_cache" == e && bfcTrack(e)), !trackPage("webvitals")) return void(putPv = null);
        t ? .navigationId && put("navigationId", t.navigationId, null, !0), t ? .navigationURL && put("navigationUrl", t.navigationURL, null, !0);
        let n = null;
        if (t && t ? .name) {
            "cls" === (n = t ? .name ? .toLowerCase()) ? put(n, t ? .value, "analytic"): put(n, Math.round(t ? .value), "analytic"), put(n + "Rating", metricValues(n, t ? .value));
            let e, i, r, a, o = n,
                s = t ? .attribution,
                l = {
                    loadState: "LoadState",
                    eventTime: "EventTimestamp",
                    largestShiftTime: "EventTimestamp",
                    loadState: "ContentLoadState",
                    eventType: "EventLabel",
                    interactionTime: "EventTiming"
                };
            switch (s && ("LCP" !== t ? .name || "element" in s || (s.element = s ? .target), "INP" !== t ? .name || ("eventType" in s || (s.eventType = s ? .interactionType), "eventTime" in s || (s.eventTime = s ? .interactionTime), "interactionTargetElement" in s || (s.interactionTargetElement = t ? .entries ? .find(t => t ? .target) ? .target))), t ? .name) {
                case "FCP":
                    0 !== (t.navigationType || "").indexOf("soft") && "PerformanceLongAnimationFrameTiming" in window && slb(0, t ? .value, t);
                    let n = perf ? .getEntriesByName("first-paint")[0];
                    n && put(o + "FirstRender", Math.round("back_forward_cache" == setting ? .bf ? .navigationtype ? .val ? t ? .value : n ? .startTime), null, !0), put(o + "FirstByteShift", Math.round(s ? .firstByteToFCP), null, !0);
                    break;
                case "CLS":
                    e = s ? .largestShiftTarget, r = s ? .largestShiftSource ? .node;
                    break;
                case "INP":
                    if (e = s ? .eventTarget || s ? .interactionTarget, a = s ? .eventEntry || t ? .entries ? .[0], r = t ? .entries ? .find(t => t ? .target) ? .target || a ? .target, e || (e = r ? r.id ? "#" + r.id : (r.tagName || "").toLowerCase() : e), "inputDelay" in s) put(o + "InteractionLatency", Math.round(s ? .inputDelay), null, !0), put(o + "ComputeTime", Math.round(s ? .processingDuration), null, !0), put(o + "RenderingDelay", Math.round(s ? .presentationDelay), null, !0);
                    else if (a ? .processingEnd) {
                        const t = Math.max(a.processingEnd + 4, a.startTime + a.duration);
                        put(o + "InteractionLatency", Math.round(a ? .processingStart - a ? .startTime, 0, null, !0)), put(o + "ComputeTime", Math.round(a ? .processingEnd - a ? .processingStart, 0, null, !0)), put(o + "RenderingDelay", Math.round(t - a ? .processingEnd, 0), null, !0)
                    }
                    put(o + "BaseUri", s ? .interactionTargetElement ? .baseURI, null, !0), put(o + "InnerHtml", s ? .interactionTargetElement ? .innerHTML, null, !0), put(o + "InnerText", s ? .interactionTargetElement ? .innerText, null, !0), put(o + "ClassName", s ? .interactionTargetElement ? .className, null, !0), put(o + "LocalName", s ? .interactionTargetElement ? .localName, null, !0), put(o + "OuterHtml", s ? .interactionTargetElement ? .outerHTML, null, !0), put(o + "Alt", s ? .interactionTargetElement ? .alt, null, !0), put(o + "CurrentSrc", s ? .interactionTargetElement ? .currentSrc, null, !0), put(o + "Src", s ? .interactionTargetElement ? .src, null, !0), put(o + "LongestScript", JSON.stringify(s ? .longestScript), null, !0), put(o + "TotalScriptDuration", s ? .totalScriptDuration, null, !0), put(o + "TotalStyleAndLayoutDuration", s ? .totalStyleAndLayoutDuration, null, !0), put(o + "TotalPaintDuration", s ? .totalPaintDuration, null, !0), put(o + "TotalUnattributedDuration", s ? .totalUnattributedDuration, null, !0), put(o + "LoafEntries", JSON.stringify(s ? .longAnimationFrameEntries), null, !0), put(o + "ProcessedEventEntries", JSON.stringify(s ? .processedEventEntries), null, !0), put(o + "NextPaintTime", s ? .nextPaintTime, null, !0), "INP" == t.name && "PerformanceLongAnimationFrameTiming" in window && sld(a ? gil(a, s ? .longAnimationFrameEntries) : {}, o);
                    break;
                case "LCP":
                    if (e = s ? .element, a = s ? .lcpEntry, r = lcpEl(a), a ? .size && put(o + "ElementSize", a ? .size, null, !0), i = r ? (r ? .tagName || "") ? .toLowerCase() ? .replace("img", "image") : "unknown", s ? .url) {
                        "image" != i && (i += "+image"), put(o + "Urgency", r && r ? .getAttribute("fetchpriority") || "none", null, !0);
                        const t = document.querySelector('link[href*="' + new URL(s.url) ? .pathname ? .substr(1) + '"]');
                        if (t) {
                            const e = {
                                rel: 1,
                                as: 1,
                                fetchpriority: 1,
                                type: 0,
                                crossorigin: 0
                            };
                            for (const n in e) e[n] = e[n] ? t.getAttribute(n) ? n + "=" + t.getAttribute(n) : "" : t.hasAttribute(n) ? n : "";
                            put(o + "ResourceHint", "link[" + Object.values(e).filter(t => "" !== t).join("][") + "]", null, !0)
                        } else put(o + "ResourceHint", "none", null, !0);
                        let e = {
                            lazy: r ? r ? .outerHTML.match(/\w*(-)?(lazy)(-)?\w*/gi) : null,
                            type: a ? .url.match(/\.([^\./\?\#]{3,4})($|\?|\#)/)
                        };
                        put(o + "Delayed", e.lazy ? e.lazy[0] : "none", null, !0), put(o + "FileKind", e.type ? e.type[1] : "unknown", null, !0), s ? .lcpResourceEntry && (put(o + "Memorized", s ? .lcpResourceEntry ? .transferSize > 0 ? "no" : "yes", null, !0), (s ? .lcpResourceEntry ? .transferSize > 0 || s ? .url ? .indexOf(locn ? .hostname) > -1) && put(o + "ContentSize", Math.round(s ? .lcpResourceEntry ? .transferSize / 1024), null, !0))
                    }
                    if (s ? .lcpEntry) {
                        const t = s ? .lcpEntry;
                        put(o + "Alt", r ? .getAttribute("alt"), null, !0), put(o + "LoadingType", r ? .getAttribute("loading"), null, !0), put(o + "FetchPriority", r ? .getAttribute("fetchpriority"), null, !0), put(o + "Class", r ? .getAttribute("class"), null, !0), put(o + "OuterHtml", r ? .outerHTML, null, !0), put(o + "Url", t ? .url, null, !0)
                    }
                    "timeToFirstByte" in s && (put(o + "ResourceLoadTime", Math.round(s ? .timeToFirstByte), null, !0), put(o + "LoadingLatency", Math.round(s ? .resourceLoadDelay), null, !0), put(o + "RenderTime", Math.round(s ? .resourceLoadTime || s ? .resourceLoadDuration), null, !0), put(o + "VisualDelay", Math.round(s ? .elementRenderDelay), null, !0)), put(o + "ElementKind", i, null, !0);
                    break;
                case "TTFB":
                    let l = {
                        DelayPeriod: s ? .waitingTime || s ? .waitingDuration,
                        DomainLookupTime: s ? .dnsTime || s ? .dnsDuration,
                        ConnectDuration: s ? .connectionTime || s ? .connectionDuration,
                        TaskTime: s ? .requestTime || s ? .requestDuration,
                        CachePeriod: s ? .cacheDuration
                    };
                    for (let t in nav ? .connection && (l.RoundTrip = nav ? .connection ? .rtt), pav ? .secureConnectionStart > 0 && (l.Chronology = pav ? .connectEnd - pav ? .secureConnectionStart, l.Chronology > s ? .connectionTime && (l.Chronology = s ? .connectionTime)), l) put(o + t, Math.round(l[t]), null, !0)
            }
            if (["CLS", "INP"].includes(t ? .name) && s ? .eventTime && s ? .eventTime > setting ? .info ? .start && (s.eventTime -= setting ? .info ? .start), e && put(o + "Node", e, null, !0), r) {
                (i = (i || r ? .tagName || "") ? .toLowerCase() ? .replace("img", "image")) ? .length && put(o + "ElementKind", i, null, !0);
                let t = r ? .innerText || r ? .getAttribute("title") || r ? .getAttribute("alt");
                t && put(o + "NodeText", i + ": " + t ? .substring(0, 100) ? .replace(/\n|\r/g, " ") ? .replace(/[^a-zA-Z0-9\s]/g, ""), null, !0)
            }
            for (let t in l)
                if (t in s) {
                    let e = l[t] ? .indexOf("Timestamp") >= 0;
                    put(o + l[t], e ? Math.round(s[t]) : s[t], null, !0)
                }
        }
        if (pav ? .loadEventEnd > 0 && !setting ? .bf ? .pageload && 0 === (putPv || pvCur) ? .idx) {
            fetchDataSize(pav ? .loadEventEnd);
            let t = -1,
                e = {
                    pageload: Math.round(pav ? .loadEventEnd),
                    pageContentLoaded: Math.round(pav ? .domContentLoadedEventStart)
                };
            slb(0, e.pageload, {
                name: "pageload"
            });
            for (let n in e) put(n, e[n], "analytic"), (t = metricValues(n, e[n])) >= 0 && put(n + "Rating", t, null, !0)
        }
        slowDispatch(), putPv = null
    }

    function dispatch(t) {
        let e = JSON ? .stringify(t);
        navigator.sendBeacon ? navigator.sendBeacon(setting ? .api, e) : fetch(setting ? .api, {
            body: e,
            method: "POST",
            headers: {
                "Content-type": "application/json; charset=UTF-8"
            }
        })
    }

    function assemble(t) {
        const e = t && t.ctx ? t : putPv || pvCur;
        if (!e) return;
        let n = spread(lantern, {
            records: [],
            interactionId: e.id,
            addressString: e.path,
            xrid: resolveXrid()
        });
        store ? .confirmed || (final.visit.data = removeVoid(final ? .visit ? .data), Object ? .keys(final ? .visit ? .data) ? .length > 0 && n ? .records ? .push(final.visit));
        const i = removeVoid(e.ctx);
        Object ? .keys(i) ? .length > 0 && n ? .records ? .push({
            type: "interaction",
            data: i
        }), Object ? .keys(e.metrics) ? .length > 0 && n ? .records ? .push({
            type: "analytic",
            data: e.metrics
        }), store ? .confirmed && store ? .visit && n ? .records ? .push({
            data: store ? .visit,
            type: "visit"
        }), dispatch(n), store ? .confirmed || (store.confirmed = lantern ? .visitId, unfurl()), e.metrics = {}, setting ? .info ? .callback && recall(setting ? .info ? .callback)
    }

    function slowDispatch(t, e) {
        const n = putPv || pvCur;
        return !!store ? .confirmed && !!n && 0 != Object ? .keys(n.metrics) ? .length && (n.metrics.pageload && (setting.pageloaded = !0), e ? assemble(n) : (n.timer && clearTimeout(n.timer), void(n.timer = setTimeout(function() {
            n.timer = null, assemble(n)
        }, setting ? .timer ? .ms))))
    }

    function clone(t, e) {
        return Object.assign({}, t, e)
    }

    function removeVoid(t) {
        let e = {};
        for (let n in t) t.hasOwnProperty(n) && null !== t[n] && (e[n] = t[n]);
        return e
    }
    history.pushState = function() {
        originalPushState ? .apply(history, arguments), onPageChange(), rbr()
    }, setting.loafs = [], "PerformanceLongAnimationFrameTiming" in window && new PerformanceObserver(t => {
        for (const e of t.getEntries()) setting.loafs.push(e)
    }).observe({
        type: "long-animation-frame",
        buffered: !0
    }), win.addEventListener("pageshow", t => {
        t ? .persisted && bfcTrack("back_forward_cache")
    }), doc.addEventListener("visibilitychange", function() {
        "hidden" === doc ? .visibilityState && pvList.slice().forEach(pvFlush)
    }), win.addEventListener("pagehide", function() {
        pvList.slice().forEach(pvFlush)
    }), setting.page = store ? .page || {}, lantern.linkUid = gui(), launchAdz();
    var vitals = function(t) {
            class e {
                t;
                o = 0;
                i = [];
                l(t) {
                    if (t.hadRecentInput) return;
                    const e = this.i[0],
                        n = this.i.at(-1);
                    this.o && e && n && t.startTime - n.startTime < 1e3 && t.startTime - e.startTime < 5e3 ? (this.o += t.value, this.i.push(t)) : (this.o = t.value, this.i = [t]), this.t ? .(t)
                }
            }
            const n = () => {
                    const t = performance.getEntriesByType("navigation")[0];
                    if (t && t.responseStart > 0 && t.responseStart < performance.now()) return t
                },
                i = t => {
                    if ("loading" === document.readyState) return "loading";
                    const e = n();
                    if (e) {
                        if (t < e.domInteractive) return "loading";
                        if (0 === e.domContentLoadedEventStart || t < e.domContentLoadedEventStart) return "dom-interactive";
                        if (0 === e.domComplete || t < e.domComplete) return "dom-content-loaded"
                    }
                    return "complete"
                },
                r = t => {
                    const e = t.nodeName;
                    return 1 === t.nodeType ? e.toLowerCase() : e.toUpperCase().replace(/^#/, "")
                },
                a = t => {
                    let e = "";
                    try {
                        for (; 9 !== t ? .nodeType;) {
                            const n = t,
                                i = n.id ? "#" + n.id : [r(n), ...Array.from(n.classList ? ? []).sort()].join(".");
                            if (e.length + i.length > 99) return e || i;
                            if (e = e ? i + ">" + e : i, n.id) break;
                            t = n.parentNode
                        }
                    } catch {}
                    return e
                },
                o = new WeakMap;

            function s(t, e) {
                let n = o.get(e);
                return n || (n = new WeakMap, o.set(e, n)), n.get(t) || n.set(t, new e), n.get(t)
            }
            let l = -1;
            const u = () => l,
                c = t => {
                    addEventListener("pageshow", e => {
                        e.persisted && (l = e.timeStamp, t(e))
                    }, !0)
                },
                d = (t, e, n, i) => {
                    let r, a;
                    return o => {
                        e.value >= 0 && (o || i) && (a = e.value - (r ? ? 0), (a || void 0 === r) && (r = e.value, e.delta = a, e.rating = ((t, e) => t > e[1] ? "poor" : t > e[0] ? "needs-improvement" : "good")(e.value, n), t(e)))
                    }
                },
                p = t => {
                    requestAnimationFrame(() => requestAnimationFrame(t))
                },
                g = () => n() ? .activationStart ? ? 0;
            let f = -1;
            const m = new Set,
                v = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
                h = t => {
                    if ("hidden" === document.visibilityState) {
                        if ("visibilitychange" === t.type)
                            for (const t of m) t();
                        isFinite(f) || (f = "visibilitychange" === t.type ? t.timeStamp : 0, removeEventListener("prerenderingchange", h, !0))
                    }
                },
                y = (t = !1) => {
                    if (t && (f = 1 / 0), f < 0) {
                        const t = g(),
                            e = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find(e => "hidden" === e.name && e.startTime >= t) ? .startTime;
                        f = e ? ? v(), addEventListener("visibilitychange", h, !0), addEventListener("prerenderingchange", h, !0), c(() => {
                            setTimeout(() => {
                                f = v()
                            })
                        })
                    }
                    return {
                        get firstHiddenTime() {
                            return f
                        },
                        onHidden(t) {
                            m.add(t)
                        }
                    }
                },
                T = (t, e = -1, i, r = 0, a, o, s) => {
                    const l = n(),
                        c = l ? .navigationId || 0;
                    let d = "navigate";
                    return i ? d = i : u() >= 0 ? d = "back-forward-cache" : l && (document.prerendering || g() > 0 ? d = "prerender" : document.wasDiscarded ? d = "restore" : l.type && (d = l.type.replace(/_/g, "-"))), {
                        name: t,
                        value: e,
                        rating: "good",
                        delta: 0,
                        entries: [],
                        id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
                        navigationType: d,
                        navigationId: r || c,
                        navigationInteractionId: a,
                        navigationURL: o || l ? .name,
                        navigationStartTime: s || 0
                    }
                },
                b = (t, e, n = {}) => {
                    try {
                        const i = t.filter(t => PerformanceObserver.supportedEntryTypes.includes(t));
                        if (i.length > 0) {
                            const t = new PerformanceObserver(t => {
                                queueMicrotask(() => {
                                    const n = t.getEntries();
                                    i.length > 1 && n.sort((t, e) => t.startTime + t.duration - (e.startTime + e.duration)), e(n)
                                })
                            });
                            for (const e of i) t.observe({
                                type: e,
                                buffered: !0,
                                ...n
                            });
                            return t
                        }
                    } catch {}
                },
                w = t => PerformanceObserver.supportedEntryTypes.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation ? .prototype ? .getLargestInteractionContentfulPaint && t && t.reportSoftNavs,
                S = (t, e) => {
                    if (t.set(e.navigationId, e), t.size > 2) {
                        const e = t.keys().next().value;
                        void 0 !== e && t.delete(e)
                    }
                },
                E = t => {
                    let e = !1;
                    return () => {
                        e || (t(), e = !0)
                    }
                };
            class L {
                u
            }
            const k = t => {
                    document.prerendering ? addEventListener("prerenderingchange", t, !0) : t()
                },
                I = [1800, 3e3],
                x = (t, e = {}) => {
                    const n = w(e);
                    k(() => {
                        const i = s(e, L),
                            r = y();
                        let a, o = T("FCP");
                        const l = b(["paint"], t => {
                            for (const e of t) "first-contentful-paint" === e.name && (l.disconnect(), e.startTime < r.firstHiddenTime && (o.value = Math.max(e.startTime - g(), 0), o.entries.push(e), o.navigationId = e.navigationId || o.navigationId, a(!0)))
                        });
                        l && (a = d(t, o, I, e.reportAllChanges), c(n => {
                            o = T("FCP", -1, "back-forward-cache", o.navigationId, o.navigationInteractionId, o.navigationURL, u()), a = d(t, o, I, e.reportAllChanges), p(() => {
                                o.value = performance.now() - n.timeStamp, a(!0)
                            })
                        })), n && b(["soft-navigation"], n => {
                            n.forEach(n => {
                                i.u && n.navigationId && S(i.u, n);
                                const r = Math.max((n.presentationTime || n.paintTime || 0) - n.startTime, 0);
                                o = T("FCP", r, "soft-navigation", n.navigationId, n.interactionId, n.name, n.startTime), a = d(t, o, I, e.reportAllChanges), a(!0)
                            })
                        }, e)
                    })
                },
                C = [.1, .25],
                M = t => t.find(t => 1 === t.node ? .nodeType) || t[0];
            let D = 0,
                P = 1 / 0,
                A = 0;
            const z = t => {
                for (const e of t) e.interactionId && (P = Math.min(P, e.interactionId), A = Math.max(A, e.interactionId), D = A ? (A - P) / 7 + 1 : 0)
            };
            let O;
            const R = () => O ? D : performance.interactionCount ? ? 0;
            let B = 0;
            class F {
                h = [];
                v = new Map;
                p;
                m;
                M() {
                    B = R(), this.h.length = 0, this.v.clear()
                }
                T(t) {
                    const e = R() - B,
                        n = Math.min(this.h.length - 1, Math.floor(e / 50));
                    return !e || -1 !== n || "soft-navigation" !== t && "back-forward-cache" !== t ? this.h[n] : {
                        D: 8,
                        id: -1,
                        entries: []
                    }
                }
                l(t) {
                    if (this.p ? .(t), !t.interactionId && "first-input" !== t.entryType) return;
                    const e = this.h.at(-1);
                    let n = this.v.get(t.interactionId);
                    if (n || this.h.length < 10 || t.duration > e.D) {
                        if (n ? t.duration > n.D ? (n.entries = [t], n.D = t.duration) : t.duration === n.D && t.startTime === n.entries[0].startTime && n.entries.push(t) : (n = {
                                id: t.interactionId,
                                entries: [t],
                                D: t.duration
                            }, this.v.set(n.id, n), this.h.push(n)), this.h.sort((t, e) => e.D - t.D), this.h.length > 10) {
                            const t = this.h.splice(10);
                            for (const e of t) this.v.delete(e.id)
                        }
                        this.m ? .(n)
                    }
                }
            }
            const N = t => {
                    const e = "requestIdleCallback" in globalThis ? 1e3 : 0,
                        n = globalThis.requestIdleCallback || setTimeout,
                        i = globalThis.cancelIdleCallback || clearTimeout;
                    if ("hidden" === document.visibilityState) t();
                    else {
                        const r = E(t);
                        let a = -1;
                        const o = () => {
                            i(a), r()
                        };
                        addEventListener("visibilitychange", o, {
                            once: !0,
                            capture: !0
                        }), a = n(() => {
                            removeEventListener("visibilitychange", o, {
                                capture: !0
                            }), r()
                        }, {
                            timeout: e
                        })
                    }
                },
                q = [200, 500];
            class _ {
                p;
                u;
                l(t) {
                    this.p ? .(t)
                }
            }
            const j = [2500, 4e3],
                U = [800, 1800],
                H = t => {
                    document.prerendering ? k(() => H(t)) : "complete" !== document.readyState ? addEventListener("load", () => H(t), !0) : setTimeout(t)
                };
            return t.CLSThresholds = C, t.FCPThresholds = I, t.INPThresholds = q, t.LCPThresholds = j, t.TTFBThresholds = U, t.onCLS = (t, n = {}) => {
                const r = s(n = Object.assign({}, n), e),
                    o = new WeakMap;
                r.t = t => {
                    if (t ? .sources ? .length) {
                        const e = M(t.sources),
                            i = e ? .node;
                        if (i) {
                            const t = n.generateTarget ? .(i) ? ? a(i);
                            o.set(e, t)
                        }
                    }
                }, ((t, n = {}) => {
                    const i = y();
                    x(E(() => {
                        let r, a = T("CLS", 0);
                        const o = s(n, e),
                            l = (e, i, s, l, u) => {
                                a = T("CLS", 0, e, i, s, l, u), o.o = 0, r = d(t, a, C, n.reportAllChanges)
                            },
                            g = (t = !1) => {
                                o.o > a.value && (a.value = o.o, a.entries = o.i), r(t)
                            },
                            f = t => {
                                g(!0), l("soft-navigation", t.navigationId, t.interactionId, t.name, t.startTime)
                            },
                            m = t => {
                                for (const e of t) "soft-navigation" !== e.entryType ? o.l(e) : f(e);
                                g()
                            },
                            v = ["layout-shift"];
                        w(n) && v.push("soft-navigation");
                        const h = b(v, m);
                        h && (r = d(t, a, C, n.reportAllChanges), i.onHidden(() => {
                            m(h.takeRecords()), r(!0)
                        }), c(() => {
                            l("back-forward-cache", a.navigationId, a.navigationInteractionId, a.navigationURL, u()), p(r)
                        }), setTimeout(r))
                    }))
                })(e => {
                    t((t => {
                        let e = {};
                        if (t.entries.length) {
                            const n = t.entries.reduce((t, e) => t.value > e.value ? t : e);
                            if (n ? .sources ? .length) {
                                const t = M(n.sources);
                                t && (e = {
                                    largestShiftTarget: o.get(t),
                                    largestShiftTime: n.startTime,
                                    largestShiftValue: n.value,
                                    largestShiftSource: t,
                                    largestShiftEntry: n,
                                    loadState: i(n.startTime)
                                })
                            }
                        }
                        return Object.assign(t, {
                            attribution: e
                        })
                    })(e))
                }, n)
            }, t.onFCP = (t, e = {}) => {
                const r = s(e = Object.assign({}, e), L);
                w(e) && (r.u = new Map), x(e => {
                    t((t => {
                        let e = {
                            timeToFirstByte: 0,
                            firstByteToFCP: t.value,
                            loadState: i(u())
                        };
                        if ("soft-navigation" !== t.navigationType) {
                            if (t.entries.length) {
                                const r = n(),
                                    a = t.entries.at(-1);
                                if (r) {
                                    const n = r.responseStart,
                                        o = r.activationStart || 0,
                                        s = Math.max(0, n - o);
                                    e = {
                                        timeToFirstByte: s,
                                        firstByteToFCP: t.value - s,
                                        loadState: i(t.entries[0].startTime),
                                        navigationEntry: r,
                                        fcpEntry: a
                                    }
                                }
                            }
                        } else {
                            const n = r.u ? .get(t.navigationId);
                            n && (e = {
                                timeToFirstByte: 0,
                                firstByteToFCP: t.value,
                                loadState: "complete",
                                navigationEntry: n
                            })
                        }
                        return Object.assign(t, {
                            attribution: e
                        })
                    })(e))
                }, e)
            }, t.onINP = (t, e = {}) => {
                const n = s(e = Object.assign({}, e), F);
                let r = [],
                    o = [],
                    l = 0;
                const p = new WeakMap,
                    g = new WeakMap;
                let f = !1;
                const m = () => {
                        f || (N(v), f = !0)
                    },
                    v = () => {
                        const t = new Set(n.h.map(t => p.get(t.entries[0]))),
                            e = o.length - 10;
                        o = o.filter((n, i) => i >= e || t.has(n));
                        const i = new Set;
                        for (const t of o) {
                            const e = h(t.startTime, t.processingEnd);
                            for (const t of e) i.add(t)
                        }
                        r = r.filter(t => t.startTime > l || i.has(t)), f = !1
                    };
                n.p = t => {
                    const n = t.startTime + t.duration;
                    let i;
                    l = Math.max(l, t.processingEnd);
                    for (let r = o.length - 1; r >= 0; r--) {
                        const a = o[r];
                        if (Math.abs(n - a.renderTime) <= 8) {
                            i = a, i.startTime = Math.min(t.startTime, i.startTime), i.processingStart = Math.min(t.processingStart, i.processingStart), i.processingEnd = Math.max(t.processingEnd, i.processingEnd), e.includeProcessedEventEntries && i.entries.push(t);
                            break
                        }
                    }
                    i || (i = {
                        startTime: t.startTime,
                        processingStart: t.processingStart,
                        processingEnd: t.processingEnd,
                        renderTime: n,
                        entries: e.includeProcessedEventEntries ? [t] : []
                    }, o.push(i)), (t.interactionId || "first-input" === t.entryType) && p.set(t, i), m()
                }, n.m = t => {
                    if (!g.get(t)) {
                        const n = t.entries.find(t => t.target) ? .target;
                        if (n) {
                            const i = e.generateTarget ? .(n) ? ? a(n);
                            g.set(t, i)
                        } else {
                            const e = t.entries.find(t => t.targetSelector) ? .targetSelector;
                            e && g.set(t, e)
                        }
                    }
                };
                const h = (t, e) => {
                    const n = [];
                    for (const i of r)
                        if (!(i.startTime + i.duration < t)) {
                            if (i.startTime > e) break;
                            n.push(i)
                        }
                    return n
                };
                b(["long-animation-frame"], t => {
                    r = r.concat(t), m()
                }, e), ((t, e = {}) => {
                    if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
                    const n = y();
                    k(() => {
                        "interactionCount" in performance || O || (O = b(["event"], z, {
                            durationThreshold: 0
                        }));
                        let i, r = T("INP");
                        const a = s(e, F),
                            o = (n, o, s, l, u) => {
                                a.M(), r = T("INP", -1, n, o, s, l, u), i = d(t, r, q, e.reportAllChanges)
                            },
                            l = () => {
                                const t = a.T(r.navigationType);
                                t && t.D !== r.value && (r.value = t.D, r.entries = t.entries, i())
                            },
                            p = t => {
                                l(), i(!0), o("soft-navigation", t.navigationId, t.interactionId, t.name, t.startTime)
                            },
                            g = (t, e = !1) => {
                                N(() => {
                                    for (const e of t) "soft-navigation" !== e.entryType ? a.l(e) : p(e);
                                    l(), e && i(!0)
                                })
                            },
                            f = ["event", "first-input"];
                        w(e) && f.push("soft-navigation");
                        const m = b(f, g, { ...e,
                            durationThreshold: e.durationThreshold ? ? 40
                        });
                        i = d(t, r, q, e.reportAllChanges), m && (n.onHidden(() => {
                            g(m.takeRecords(), !0)
                        }), c(() => {
                            o("back-forward-cache", r.navigationId, r.navigationInteractionId, r.navigationURL, u())
                        }))
                    })
                })(e => {
                    t((t => {
                        if (0 === t.entries.length) {
                            const e = t.navigationStartTime || 0,
                                n = {
                                    processedEventEntries: [],
                                    longAnimationFrameEntries: [],
                                    inputDelay: 0,
                                    processingDuration: 0,
                                    presentationDelay: t.value,
                                    loadState: i(e)
                                };
                            return Object.assign(t, {
                                attribution: n
                            })
                        }
                        const e = t.entries[0],
                            r = p.get(e),
                            a = r.processingStart,
                            o = Math.max(e.startTime + e.duration, a),
                            s = Math.min(r.processingEnd, o),
                            l = r.entries.sort((t, e) => t.processingStart - e.processingStart),
                            u = h(e.startTime, s),
                            c = n.v.get(e.interactionId),
                            d = {
                                interactionTarget: g.get(c),
                                interactionType: e.name.startsWith("key") ? "keyboard" : "pointer",
                                interactionTime: e.startTime,
                                nextPaintTime: o,
                                processedEventEntries: l,
                                longAnimationFrameEntries: u,
                                inputDelay: a - e.startTime,
                                processingDuration: s - a,
                                presentationDelay: o - s,
                                loadState: i(e.startTime),
                                longestScript: void 0,
                                totalScriptDuration: void 0,
                                totalStyleAndLayoutDuration: void 0,
                                totalPaintDuration: void 0,
                                totalUnattributedDuration: void 0
                            };
                        return (t => {
                            const e = t.interactionTime,
                                n = t.nextPaintTime;
                            if (!t.longAnimationFrameEntries ? .length || !e || !n) return;
                            const i = t.inputDelay,
                                r = t.processingDuration;
                            let a, o, s = 0,
                                l = 0,
                                u = 0,
                                c = 0;
                            for (const n of t.longAnimationFrameEntries) {
                                l = l + n.startTime + n.duration - n.styleAndLayoutStart;
                                for (const t of n.scripts) {
                                    const n = t.startTime + t.duration;
                                    if (n < e) continue;
                                    const u = n - Math.max(e, t.startTime),
                                        d = t.duration ? u / t.duration * t.forcedStyleAndLayoutDuration : 0;
                                    s += u - d, l += d, u > c && (o = t.startTime < e + i ? "input-delay" : t.startTime >= e + i + r ? "presentation-delay" : "processing-duration", a = t, c = u)
                                }
                            }
                            const d = t.longAnimationFrameEntries.at(-1),
                                p = d ? d.startTime + d.duration : 0;
                            p >= e + i + r && (u = n - p), a && o && (t.longestScript = {
                                entry: a,
                                subpart: o,
                                intersectingDuration: c
                            }), t.totalScriptDuration = s, t.totalStyleAndLayoutDuration = l, t.totalPaintDuration = u, t.totalUnattributedDuration = n - e - s - l - u
                        })(d), Object.assign(t, {
                            attribution: d
                        })
                    })(e))
                }, e)
            }, t.onLCP = (t, e = {}) => {
                const i = s(e = Object.assign({}, e), _),
                    r = new WeakMap;
                w(e) && (i.u = new Map), i.p = t => {
                    const n = t.element;
                    if (n) {
                        const i = e.generateTarget ? .(n) ? ? a(n);
                        r.set(t, i)
                    } else t.id && r.set(t, `#${t.id}`)
                }, ((t, e = {}) => {
                    let n = !1;
                    const i = w(e);
                    k(() => {
                        let r, a = y(),
                            o = T("LCP");
                        const l = s(e, _),
                            f = (i, s, l, u, c) => {
                                o = T("LCP", -1, i, s, l, u, c), r = d(t, o, j, e.reportAllChanges), n = !1, "soft-navigation" === i && (a = y(!0))
                            },
                            m = t => {
                                l.u && t.navigationId && S(l.u, t), n || r(!0), f("soft-navigation", t.navigationId, t.interactionId, t.name, t.startTime);
                                const e = t.getLargestInteractionContentfulPaint ? .();
                                e && v([e])
                            },
                            v = t => {
                                e.reportAllChanges || i || (t = t.slice(-1));
                                for (const e of t) {
                                    if (!e) continue;
                                    if ("soft-navigation" === e.entryType) {
                                        m(e);
                                        continue
                                    }
                                    let t = 0,
                                        n = [],
                                        i = e.startTime;
                                    if ("largest-contentful-paint" === e.entryType) t = Math.max(e.startTime - g(), 0), l.l(e), n = [e];
                                    else if ("interaction-contentful-paint" === e.entryType) {
                                        const r = e;
                                        if (!o.navigationId) continue;
                                        if ("interactionId" in r && r.interactionId != o.navigationInteractionId) continue;
                                        i = r.largestContentfulPaint ? .renderTime || 0, t = Math.max(i - e.startTime, 0), r.largestContentfulPaint && (l.l(r.largestContentfulPaint), n = [r.largestContentfulPaint])
                                    }
                                    i < a.firstHiddenTime && (o.value = t, o.entries = n, r())
                                }
                            },
                            h = ["largest-contentful-paint"];
                        i && h.push("interaction-contentful-paint", "soft-navigation");
                        const w = b(h, v);
                        if (w) {
                            r = d(t, o, j, e.reportAllChanges);
                            const a = ["keydown", "click", "visibilitychange"],
                                s = t => {
                                    if (t.isTrusted && !n) {
                                        const t = o.id;
                                        N(() => {
                                            if (!n) {
                                                if (!i) {
                                                    w.disconnect();
                                                    for (const t of a) removeEventListener(t, s, {
                                                        capture: !0
                                                    })
                                                }
                                                t === o.id && (n = !0, r(!0))
                                            }
                                        })
                                    }
                                };
                            for (const t of a) addEventListener(t, s, {
                                capture: !0
                            });
                            c(i => {
                                f("back-forward-cache", o.navigationId, o.navigationInteractionId, o.navigationURL, u()), r = d(t, o, j, e.reportAllChanges), p(() => {
                                    o.value = performance.now() - i.timeStamp, n = !0, r(!0)
                                })
                            })
                        }
                    })
                })(e => {
                    t((t => {
                        let e = {
                            timeToFirstByte: 0,
                            resourceLoadDelay: 0,
                            resourceLoadDuration: 0,
                            elementRenderDelay: t.value
                        };
                        if (t.entries.length) {
                            const a = t.entries.at(-1),
                                o = a.url && (adzRes.get(a.url) || performance.getEntriesByType("resource").find(t => t.name === a.url));
                            let s;
                            e.target = r.get(a), e.lcpEntry = a, a.url && (e.url = a.url), o && (e.lcpResourceEntry = o);
                            let l = 0,
                                u = 0;
                            if ("soft-navigation" !== t.navigationType ? (s = n(), l = s ? .activationStart ? ? 0, u = s ? .responseStart ? ? 0) : (l = t.navigationStartTime || 0, s = i.u ? .get(t.navigationId)), s) {
                                const n = Math.max(0, u - l),
                                    i = Math.max(n, o ? (o.requestStart || o.startTime) - l : 0),
                                    r = Math.min(t.value, Math.max(i, o ? o.responseEnd - l : 0));
                                e = { ...e,
                                    timeToFirstByte: n,
                                    resourceLoadDelay: i - n,
                                    resourceLoadDuration: r - i,
                                    elementRenderDelay: t.value - r,
                                    navigationEntry: s
                                }
                            }
                        }
                        return Object.assign(t, {
                            attribution: e
                        })
                    })(e))
                }, e)
            }, t.onTTFB = (t, e = {}) => {
                ((t, e = {}) => {
                    const i = w(e);
                    let r = T("TTFB"),
                        a = d(t, r, U, e.reportAllChanges);
                    H(() => {
                        const o = n();
                        if (o) {
                            const n = o.responseStart;
                            r.value = Math.max(n - g(), 0), r.entries = [o], a(!0), c(() => {
                                r = T("TTFB", 0, "back-forward-cache", r.navigationId, r.navigationInteractionId, r.navigationURL, u()), a = d(t, r, U, e.reportAllChanges), a(!0)
                            }), i && b(["soft-navigation"], n => {
                                n.forEach(n => {
                                    n.navigationId && (r = T("TTFB", 0, "soft-navigation", n.navigationId, n.interactionId, n.name, n.startTime), r.entries = [n], a = d(t, r, U, e.reportAllChanges), a(!0))
                                })
                            }, e)
                        }
                    })
                })(e => {
                    t((t => {
                        const e = t.entries[0];
                        let n = {
                            waitingDuration: 0,
                            cacheDuration: 0,
                            dnsDuration: 0,
                            connectionDuration: 0,
                            requestDuration: 0,
                            navigationEntry: e
                        };
                        if (t.entries.length && e instanceof PerformanceNavigationTiming) {
                            const i = e.activationStart || 0,
                                r = Math.max((e.workerStart || e.fetchStart || 0) - i, 0),
                                a = Math.max(e.domainLookupStart - i, 0),
                                o = Math.max(e.connectStart - i, 0),
                                s = Math.max(e.connectEnd - i, 0);
                            n = {
                                waitingDuration: r,
                                cacheDuration: a - r,
                                dnsDuration: o - a,
                                connectionDuration: s - o,
                                requestDuration: t.value - s,
                                navigationEntry: e
                            }
                        }
                        return Object.assign(t, {
                            attribution: n
                        })
                    })(e))
                }, e)
            }, t
        }({}),
        vopts = {
            includeProcessedEventEntries: !0
        };
    vitals.onLCP(process, vopts), vitals.onCLS(process, vopts), vitals.onFCP(process, vopts), vitals.onINP(process, vopts), vitals.onTTFB(process, vopts)
}();