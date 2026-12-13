var $wzrkjscomp = $wzrkjscomp || {};
$wzrkjscomp.scope = {};
$wzrkjscomp.createTemplateTagFirstArg = function(a) {
    return a.raw = a
};
$wzrkjscomp.createTemplateTagFirstArgWithRaw = function(a, b) {
    a.raw = b;
    return a
};
$wzrkjscomp.arrayIteratorImpl = function(a) {
    var b = 0;
    return function() {
        return b < a.length ? {
            done: !1,
            value: a[b++]
        } : {
            done: !0
        }
    }
};
$wzrkjscomp.arrayIterator = function(a) {
    return {
        next: $wzrkjscomp.arrayIteratorImpl(a)
    }
};
$wzrkjscomp.makeIterator = function(a) {
    var b = "undefined" != typeof Symbol && Symbol.iterator && a[Symbol.iterator];
    return b ? b.call(a) : $wzrkjscomp.arrayIterator(a)
};
$wzrkjscomp.arrayFromIterator = function(a) {
    for (var b, c = []; !(b = a.next()).done;) c.push(b.value);
    return c
};
$wzrkjscomp.arrayFromIterable = function(a) {
    return a instanceof Array ? a : $wzrkjscomp.arrayFromIterator($wzrkjscomp.makeIterator(a))
};
$wzrkjscomp.ASSUME_ES5 = !1;
$wzrkjscomp.ASSUME_NO_NATIVE_MAP = !1;
$wzrkjscomp.ASSUME_NO_NATIVE_SET = !1;
$wzrkjscomp.SIMPLE_FROUND_POLYFILL = !1;
$wzrkjscomp.ISOLATE_POLYFILLS = !1;
$wzrkjscomp.FORCE_POLYFILL_PROMISE = !1;
$wzrkjscomp.FORCE_POLYFILL_PROMISE_WHEN_NO_UNHANDLED_REJECTION = !1;
$wzrkjscomp.defineProperty = $wzrkjscomp.ASSUME_ES5 || "function" == typeof Object.defineProperties ? Object.defineProperty : function(a, b, c) {
    if (a == Array.prototype || a == Object.prototype) return a;
    a[b] = c.value;
    return a
};
$wzrkjscomp.getGlobal = function(a) {
    a = ["object" == typeof globalThis && globalThis, a, "object" == typeof window && window, "object" == typeof self && self, "object" == typeof global && global];
    for (var b = 0; b < a.length; ++b) {
        var c = a[b];
        if (c && c.Math == Math) return c
    }
    throw Error("Cannot find global object");
};
$wzrkjscomp.global = $wzrkjscomp.getGlobal(this);
$wzrkjscomp.IS_SYMBOL_NATIVE = "function" === typeof Symbol && "symbol" === typeof Symbol("x");
$wzrkjscomp.TRUST_ES6_POLYFILLS = !$wzrkjscomp.ISOLATE_POLYFILLS || $wzrkjscomp.IS_SYMBOL_NATIVE;
$wzrkjscomp.polyfills = {};
$wzrkjscomp.propertyToPolyfillSymbol = {};
$wzrkjscomp.POLYFILL_PREFIX = "$jscp$";
var $wzrkjscomp$lookupPolyfilledValue = function(a, b) {
    var c = $wzrkjscomp.propertyToPolyfillSymbol[b];
    if (null == c) return a[b];
    c = a[c];
    return void 0 !== c ? c : a[b]
};
$wzrkjscomp.polyfill = function(a, b, c, e) {
    b && ($wzrkjscomp.ISOLATE_POLYFILLS ? $wzrkjscomp.polyfillIsolated(a, b, c, e) : $wzrkjscomp.polyfillUnisolated(a, b, c, e))
};
$wzrkjscomp.polyfillUnisolated = function(a, b, c, e) {
    c = $wzrkjscomp.global;
    a = a.split(".");
    for (e = 0; e < a.length - 1; e++) {
        var f = a[e];
        if (!(f in c)) return;
        c = c[f]
    }
    a = a[a.length - 1];
    e = c[a];
    b = b(e);
    b != e && null != b && $wzrkjscomp.defineProperty(c, a, {
        configurable: !0,
        writable: !0,
        value: b
    })
};
$wzrkjscomp.polyfillIsolated = function(a, b, c, e) {
    var f = a.split(".");
    a = 1 === f.length;
    e = f[0];
    e = !a && e in $wzrkjscomp.polyfills ? $wzrkjscomp.polyfills : $wzrkjscomp.global;
    for (var k = 0; k < f.length - 1; k++) {
        var d = f[k];
        if (!(d in e)) return;
        e = e[d]
    }
    f = f[f.length - 1];
    c = $wzrkjscomp.IS_SYMBOL_NATIVE && "es6" === c ? e[f] : null;
    b = b(c);
    null != b && (a ? $wzrkjscomp.defineProperty($wzrkjscomp.polyfills, f, {
        configurable: !0,
        writable: !0,
        value: b
    }) : b !== c && (void 0 === $wzrkjscomp.propertyToPolyfillSymbol[f] && (c = 1E9 * Math.random() >>> 0, $wzrkjscomp.propertyToPolyfillSymbol[f] = $wzrkjscomp.IS_SYMBOL_NATIVE ?
        $wzrkjscomp.global.Symbol(f) : $wzrkjscomp.POLYFILL_PREFIX + c + "$" + f), $wzrkjscomp.defineProperty(e, $wzrkjscomp.propertyToPolyfillSymbol[f], {
        configurable: !0,
        writable: !0,
        value: b
    })))
};
$wzrkjscomp.polyfill("Object.is", function(a) {
    return a ? a : function(b, c) {
        return b === c ? 0 !== b || 1 / b === 1 / c : b !== b && c !== c
    }
}, "es6", "es3");
$wzrkjscomp.polyfill("Array.prototype.includes", function(a) {
    return a ? a : function(b, c) {
        var e = this;
        e instanceof String && (e = String(e));
        var f = e.length;
        c = c || 0;
        for (0 > c && (c = Math.max(c + f, 0)); c < f; c++) {
            var k = e[c];
            if (k === b || Object.is(k, b)) return !0
        }
        return !1
    }
}, "es7", "es3");
$wzrkjscomp.checkStringArgs = function(a, b, c) {
    if (null == a) throw new TypeError("The 'this' value for String.prototype." + c + " must not be null or undefined");
    if (b instanceof RegExp) throw new TypeError("First argument to String.prototype." + c + " must not be a regular expression");
    return a + ""
};
$wzrkjscomp.polyfill("String.prototype.includes", function(a) {
    return a ? a : function(b, c) {
        return -1 !== $wzrkjscomp.checkStringArgs(this, b, "includes").indexOf(b, c || 0)
    }
}, "es6", "es3");
$wzrkjscomp.polyfill("Promise", function(a) {
    function b() {
        this.batch_ = null
    }

    function c(d) {
        return d instanceof f ? d : new f(function(g, h) {
            g(d)
        })
    }
    if (a && (!($wzrkjscomp.FORCE_POLYFILL_PROMISE || $wzrkjscomp.FORCE_POLYFILL_PROMISE_WHEN_NO_UNHANDLED_REJECTION && "undefined" === typeof $wzrkjscomp.global.PromiseRejectionEvent) || !$wzrkjscomp.global.Promise || -1 === $wzrkjscomp.global.Promise.toString().indexOf("[native code]"))) return a;
    b.prototype.asyncExecute = function(d) {
        if (null == this.batch_) {
            this.batch_ = [];
            var g = this;
            this.asyncExecuteFunction(function() {
                g.executeBatch_()
            })
        }
        this.batch_.push(d)
    };
    var e = $wzrkjscomp.global.setTimeout;
    b.prototype.asyncExecuteFunction = function(d) {
        e(d, 0)
    };
    b.prototype.executeBatch_ = function() {
        for (; this.batch_ && this.batch_.length;) {
            var d = this.batch_;
            this.batch_ = [];
            for (var g = 0; g < d.length; ++g) {
                var h = d[g];
                d[g] = null;
                try {
                    h()
                } catch (l) {
                    this.asyncThrow_(l)
                }
            }
        }
        this.batch_ = null
    };
    b.prototype.asyncThrow_ = function(d) {
        this.asyncExecuteFunction(function() {
            throw d;
        })
    };
    var f = function(d) {
        this.state_ = 0;
        this.result_ = void 0;
        this.onSettledCallbacks_ = [];
        this.isRejectionHandled_ = !1;
        var g = this.createResolveAndReject_();
        try {
            d(g.resolve, g.reject)
        } catch (h) {
            g.reject(h)
        }
    };
    f.prototype.createResolveAndReject_ = function() {
        function d(l) {
            return function(m) {
                h || (h = !0, l.call(g, m))
            }
        }
        var g = this,
            h = !1;
        return {
            resolve: d(this.resolveTo_),
            reject: d(this.reject_)
        }
    };
    f.prototype.resolveTo_ = function(d) {
        if (d === this) this.reject_(new TypeError("A Promise cannot resolve to itself"));
        else if (d instanceof f) this.settleSameAsPromise_(d);
        else {
            a: switch (typeof d) {
                case "object":
                    var g = null != d;
                    break a;
                case "function":
                    g = !0;
                    break a;
                default:
                    g = !1
            }
            g ? this.resolveToNonPromiseObj_(d) : this.fulfill_(d)
        }
    };
    f.prototype.resolveToNonPromiseObj_ = function(d) {
        var g = void 0;
        try {
            g = d.then
        } catch (h) {
            this.reject_(h);
            return
        }
        "function" == typeof g ? this.settleSameAsThenable_(g, d) : this.fulfill_(d)
    };
    f.prototype.reject_ = function(d) {
        this.settle_(2, d)
    };
    f.prototype.fulfill_ = function(d) {
        this.settle_(1, d)
    };
    f.prototype.settle_ = function(d, g) {
        if (0 != this.state_) throw Error("Cannot settle(" + d + ", " + g + "): Promise already settled in state" + this.state_);
        this.state_ = d;
        this.result_ = g;
        2 === this.state_ && this.scheduleUnhandledRejectionCheck_();
        this.executeOnSettledCallbacks_()
    };
    f.prototype.scheduleUnhandledRejectionCheck_ = function() {
        var d = this;
        e(function() {
            if (d.notifyUnhandledRejection_()) {
                var g = $wzrkjscomp.global.console;
                "undefined" !== typeof g && g.error(d.result_)
            }
        }, 1)
    };
    f.prototype.notifyUnhandledRejection_ = function() {
        if (this.isRejectionHandled_) return !1;
        var d = $wzrkjscomp.global.CustomEvent,
            g = $wzrkjscomp.global.Event,
            h = $wzrkjscomp.global.dispatchEvent;
        if ("undefined" === typeof h) return !0;
        "function" === typeof d ? d = new d("unhandledrejection", {
                cancelable: !0
            }) :
            "function" === typeof g ? d = new g("unhandledrejection", {
                cancelable: !0
            }) : (d = $wzrkjscomp.global.document.createEvent("CustomEvent"), d.initCustomEvent("unhandledrejection", !1, !0, d));
        d.promise = this;
        d.reason = this.result_;
        return h(d)
    };
    f.prototype.executeOnSettledCallbacks_ = function() {
        if (null != this.onSettledCallbacks_) {
            for (var d = 0; d < this.onSettledCallbacks_.length; ++d) k.asyncExecute(this.onSettledCallbacks_[d]);
            this.onSettledCallbacks_ = null
        }
    };
    var k = new b;
    f.prototype.settleSameAsPromise_ = function(d) {
        var g = this.createResolveAndReject_();
        d.callWhenSettled_(g.resolve, g.reject)
    };
    f.prototype.settleSameAsThenable_ = function(d, g) {
        var h = this.createResolveAndReject_();
        try {
            d.call(g, h.resolve, h.reject)
        } catch (l) {
            h.reject(l)
        }
    };
    f.prototype.then = function(d, g) {
        function h(n, p) {
            return "function" == typeof n ? function(q) {
                try {
                    l(n(q))
                } catch (r) {
                    m(r)
                }
            } : p
        }
        var l, m, t = new f(function(n, p) {
            l = n;
            m = p
        });
        this.callWhenSettled_(h(d, l), h(g, m));
        return t
    };
    f.prototype.catch = function(d) {
        return this.then(void 0, d)
    };
    f.prototype.callWhenSettled_ = function(d, g) {
        function h() {
            switch (l.state_) {
                case 1:
                    d(l.result_);
                    break;
                case 2:
                    g(l.result_);
                    break;
                default:
                    throw Error("Unexpected state: " + l.state_);
            }
        }
        var l = this;
        null == this.onSettledCallbacks_ ? k.asyncExecute(h) : this.onSettledCallbacks_.push(h);
        this.isRejectionHandled_ = !0
    };
    f.resolve = c;
    f.reject = function(d) {
        return new f(function(g, h) {
            h(d)
        })
    };
    f.race = function(d) {
        return new f(function(g, h) {
            for (var l = $wzrkjscomp.makeIterator(d), m = l.next(); !m.done; m = l.next()) c(m.value).callWhenSettled_(g, h)
        })
    };
    f.all = function(d) {
        var g = $wzrkjscomp.makeIterator(d),
            h = g.next();
        return h.done ? c([]) : new f(function(l,
            m) {
            function t(q) {
                return function(r) {
                    n[q] = r;
                    p--;
                    0 == p && l(n)
                }
            }
            var n = [],
                p = 0;
            do n.push(void 0), p++, c(h.value).callWhenSettled_(t(n.length - 1), m), h = g.next(); while (!h.done)
        })
    };
    return f
}, "es6", "es3");
$wzrkjscomp.initSymbol = function() {};
$wzrkjscomp.polyfill("Symbol", function(a) {
    if (a) return a;
    var b = function(k, d) {
        this.$wzrkjscomp$symbol$id_ = k;
        $wzrkjscomp.defineProperty(this, "description", {
            configurable: !0,
            writable: !0,
            value: d
        })
    };
    b.prototype.toString = function() {
        return this.$wzrkjscomp$symbol$id_
    };
    var c = "jscomp_symbol_" + (1E9 * Math.random() >>> 0) + "_",
        e = 0,
        f = function(k) {
            if (this instanceof f) throw new TypeError("Symbol is not a constructor");
            return new b(c + (k || "") + "_" + e++, k)
        };
    return f
}, "es6", "es3");
$wzrkjscomp.polyfill("Symbol.iterator", function(a) {
        if (a) return a;
        a = Symbol("Symbol.iterator");
        for (var b = "Array Int8Array Uint8Array Uint8ClampedArray Int16Array Uint16Array Int32Array Uint32Array Float32Array Float64Array".split(" "), c = 0; c < b.length; c++) {
            var e = $wzrkjscomp.global[b[c]];
            "function" === typeof e && "function" != typeof e.prototype[a] && $wzrkjscomp.defineProperty(e.prototype, a, {
                configurable: !0,
                writable: !0,
                value: function() {
                    return $wzrkjscomp.iteratorPrototype($wzrkjscomp.arrayIteratorImpl(this))
                }
            })
        }
        return a
    }, "es6",
    "es3");
$wzrkjscomp.iteratorPrototype = function(a) {
    a = {
        next: a
    };
    a[Symbol.iterator] = function() {
        return this
    };
    return a
};
$wzrkjscomp.iteratorFromArray = function(a, b) {
    a instanceof String && (a += "");
    var c = 0,
        e = !1,
        f = {
            next: function() {
                if (!e && c < a.length) {
                    var k = c++;
                    return {
                        value: b(k, a[k]),
                        done: !1
                    }
                }
                e = !0;
                return {
                    done: !0,
                    value: void 0
                }
            }
        };
    f[Symbol.iterator] = function() {
        return f
    };
    return f
};
$wzrkjscomp.polyfill("Array.prototype.keys", function(a) {
    return a ? a : function() {
        return $wzrkjscomp.iteratorFromArray(this, function(b) {
            return b
        })
    }
}, "es6", "es3");
$wzrkjscomp.polyfill("String.prototype.endsWith", function(a) {
    return a ? a : function(b, c) {
        var e = $wzrkjscomp.checkStringArgs(this, b, "endsWith");
        b += "";
        void 0 === c && (c = e.length);
        c = Math.max(0, Math.min(c | 0, e.length));
        for (var f = b.length; 0 < f && 0 < c;)
            if (e[--c] != b[--f]) return !1;
        return 0 >= f
    }
}, "es6", "es3");
var LOCAL_STORAGE_TTL = 1728E5,
    CT_PROXY_PATH = "/a/s";
if ("undefined" === typeof clevertap) var clevertap = {
    event: [],
    profile: [],
    account: [],
    notifications: [],
    onUserLogin: [],
    privacy: []
};

function safeInstanceKey(a) {
    return "clevertap_" + String(a).replaceAll("-", "_")
}

function isMultiInstanceEnabled() {
    return "undefined" !== typeof __wzrk_is_multi_instance && __wzrk_is_multi_instance
}
var accountData = [];
isMultiInstanceEnabled() ? accountData = __wzrk_accounts : "undefined" !== typeof __wzrk_account_id && ("undefined" === typeof __wzrk_region && (__wzrk_region = ""), accountData = [{
    accountId: __wzrk_account_id,
    region: __wzrk_region,
    useIp: __wzrk_useIp || !1,
    webPushEnabled: __wzrk_web_push_enabled,
    captureLatLong: __wzrk_captureLatLong || !1,
    multiCartPersonalisation: __wzrk_multi_cart_personalistion_enabled,
    shopifyCartIdKey: __wzrk_shopify_cart_id_key,
    customerIdAsIdentity: __wzrk_customer_id_as_identity,
    discardedSDKEvents: "string" ===
        typeof clevertapApp.discardedSDKEvents ? clevertapApp.discardedSDKEvents.split(", ") : []
}]);

function buildAccountDataFromShopInfo(a) {
    return a.isMultiInstance && Array.isArray(a.accounts) && 0 < a.accounts.length ? a.accounts.map(function(b) {
        return {
            accountId: b.acct_id,
            region: b.region,
            useIp: b.useIp,
            captureLatLong: b.captureLatLong
        }
    }) : a.acct_id ? [{
        accountId: a.acct_id,
        region: a.region,
        useIp: a.useIp,
        captureLatLong: a.captureLatLong
    }] : []
}

function buildSdkInstances(a) {
    return a.map(function(b) {
        return {
            accountId: b.accountId,
            region: b.region,
            privacy: [{
                optOut: !1
            }, {
                useIP: b.useIp
            }]
        }
    })
}

function buildAdditionalInstanceRegistry() {
    return accountData.slice(1).map(function(a) {
        return {
            instanceRef: window[safeInstanceKey(a.accountId)],
            accountId: a.accountId,
            discardedSDKEvents: a.discardedSDKEvents,
            multiCartPersonalisation: a.multiCartPersonalisation,
            shopifyCartIdKey: a.shopifyCartIdKey,
            customerIdAsIdentity: a.customerIdAsIdentity
        }
    }).filter(function(a) {
        return a.instanceRef
    })
}
var additionalInstances = [];

function configureAdditionalInstancesAfterLoad(a) {
    a.forEach(function(b) {
        var c = window[safeInstanceKey(b.accountId)];
        c && (c.enablePersonalization = !0, c.plugin = "shop", b.captureLatLong && c.getLocation())
    });
    additionalInstances = buildAdditionalInstanceRegistry()
}

function buildWebPushTargets(a, b) {
    var c = [];
    a.webPushEnabled && c.push({
        instance: clevertap,
        accountId: a.accountId,
        isPrimary: !0
    });
    b.forEach(function(e) {
        if (e.webPushEnabled) {
            var f = window[safeInstanceKey(e.accountId)];
            f && c.push({
                instance: f,
                accountId: e.accountId,
                isPrimary: !1
            })
        }
    });
    return c
}

function fanOutEvent(a, b) {
    additionalInstances.forEach(function(c) {
        (c.discardedSDKEvents || []).includes(a) || c.instanceRef.event.push(a, b)
    })
}

function fanOutProfile(a) {
    additionalInstances.forEach(function(b) {
        b.instanceRef.profile.push(a)
    })
}

function getLastChargedItems() {
    var a = [];
    try {
        var b = JSON.parse(localStorage.getItem("WZRK_LST_CHID") || "[]"),
            c = (new Date).getTime();
        a = b.filter(function(e) {
            return c < e.expiry
        })
    } catch (e) {
        b = localStorage.getItem("WZRK_LST_CHID"), null !== b && (a = [{
            chargedId: b,
            expiry: (new Date).getTime() + LOCAL_STORAGE_TTL
        }])
    }
    localStorage.setItem("WZRK_LST_CHID", JSON.stringify(a));
    return a
}

function insertChargedId(a) {
    if (localStorage) {
        var b = getLastChargedItems();
        a = {
            chargedId: a,
            expiry: (new Date).getTime() + LOCAL_STORAGE_TTL
        };
        localStorage.setItem("WZRK_LST_CHID", JSON.stringify([].concat($wzrkjscomp.arrayFromIterable(b), [a])))
    }
}

function handleCharged(a) {
    var b = accountData.some(function(e) {
        return "W88-4Z5-9Z6Z" === e.accountId
    });
    if ("undefined" !== typeof Shopify.checkout && !b) {
        b = !0;
        var c = "" + Shopify.checkout.order_id;
        localStorage && null !== localStorage.getItem("WZRK_LST_CHID") && (b = !getLastChargedItems().some(function(e) {
            return e.chargedId === c
        }));
        b && (profile_push_checkout(), push_checkout(a), insertChargedId(c))
    }
}
var push_checkout = function(a) {
        var b = Shopify.checkout.line_items.length,
            c = [];
        for (i = 0; i < b; i++) {
            var e = {};
            e.Product_id = Shopify.checkout.line_items[i].product_id;
            e.Title = Shopify.checkout.line_items[i].title;
            e.Quantity = Shopify.checkout.line_items[i].quantity;
            e.Vendor = Shopify.checkout.line_items[i].vendor;
            c.push(e)
        }
        b = "Charged";
        var f = Shopify.checkout;
        if ("undefined" !== typeof f) {
            e = f.shipping_address;
            var k = f.total_price;
            "number" !== typeof k && (k = parseFloat(k));
            c = {
                Amount: k,
                Currency: f.currency,
                Email: f.email,
                "Charged ID": f.order_id,
                Items: c,
                "CT Source": "Shopify"
            };
            "undefined" !== a && "" !== a && 1 == a && (b = "Charged SDK", delete c.Items);
            "undefined" !== typeof e && (c.Ship_country = e.country, c.Ship_region = e.province, c.Ship_city = e.city);
            clevertap.event.push(b, c);
            fanOutEvent(b, c)
        }
    },
    profile_push_checkout = function() {
        if (null != Shopify.checkout) {
            var a = {
                Site: {
                    Email: Shopify.checkout.email,
                    Phone: Shopify.checkout.phone
                }
            };
            clevertap.profile.push(a);
            fanOutProfile(a)
        }
    };

function scriptLoad(a, b) {
    var c = document.createElement("script");
    c.type = "text/javascript";
    c.readyState ? c.onreadystatechange = function() {
        if ("loaded" === c.readyState || "complete" === c.readyState) c.onreadystatechange = null, "undefined" !== typeof b && null !== b && b()
    } : c.onload = function() {
        "undefined" !== typeof b && null !== b && b()
    };
    c.src = a;
    document.getElementsByTagName("head")[0].appendChild(c)
}

function loadWidget() {
    ("serviceWorker" in navigator ? navigator.serviceWorker.getRegistrations() : Promise.resolve([])).then(function(a) {
        !a.some(function(b) {
            return -1 < b.scope.indexOf(CT_PROXY_PATH)
        }) && localStorage && (localStorage.removeItem("WZRK_WPR"), Object.keys(localStorage).forEach(function(b) {
            b.endsWith(":WZRK_WPR") && localStorage.removeItem(b)
        }));
        a = document.createElement("iframe");
        a.setAttribute("src", CT_PROXY_PATH + "/widget.html");
        a.setAttribute("id", "clevertap-frame");
        a.setAttribute("frameborder",
            "0");
        a.style.width = "400px";
        a.style.height = "250px";
        document.body.appendChild(a)
    })
}

function initWebSdk(a) {
    var b = accountData[0],
        c = accountData.slice(1);
    clevertap.instances = buildSdkInstances(accountData);
    clevertap.enablePersonalization = !0;
    clevertap.plugin = "shop";
    var e = document.createElement("script");
    e.type = "text/javascript";
    e.async = !0;
    var f = document.getElementsByTagName("script")[0];
    f.parentNode.insertBefore(e, f);
    e.onload = function() {
        b.captureLatLong && clevertap.getLocation();
        configureAdditionalInstancesAfterLoad(c);
        handleCharged(a)
    };
    e.src = "https://static.clevertap.com/js/clevertap.min.js"
}

function wzrkShopify() {
    var a = accountData[0],
        b = accountData.slice(1);
    clevertap.instances = buildSdkInstances(accountData);
    clevertap.enablePersonalization = !0;
    clevertap.plugin = "shop";
    var c = document.createElement("script");
    c.type = "text/javascript";
    c.async = !0;
    var e = document.getElementsByTagName("script")[0];
    e.parentNode.insertBefore(c, e);
    c.onload = function() {
        var f = a.webPushEnabled || b.some(function(k) {
            return k.webPushEnabled
        });
        clevertap.shopifyWebPushTargets = buildWebPushTargets(a, b);
        scriptLoad(CT_PROXY_PATH +
            "/shopifyEvents.js", f ? loadWidget : null);
        a.captureLatLong && clevertap.getLocation();
        configureAdditionalInstancesAfterLoad(b)
    };
    c.src = "https://static.clevertap.com/js/clevertap.min.js"
}

function checkAndUpdateShpfyProxy() {
    function a(b) {
        if (100 < b) return console.error("Failed to find valid proxy path"), Promise.resolve();
        var c = 0 === b ? CT_PROXY_PATH : "/a/s-" + b;
        return fetch(c + "/shopifyEvents.js", {
            method: "HEAD"
        }).then(function(e) {
            return e.ok && "application/javascript" === e.headers.get("Content-Type") ? (CT_PROXY_PATH = c, clevertap.shpfyProxyPath = CT_PROXY_PATH, console.log((0 === b ? "Current" : "Updated") + " proxy path: " + c), Promise.resolve()) : a(b + 1)
        }).catch(function() {
            return a(b + 1)
        })
    }
    return a(0)
}
if (0 < accountData.length) checkAndUpdateShpfyProxy().then(function() {
    wzrkShopify()
});
else if ("undefined" !== typeof Shopify) {
    var shopInfo = "";
    window.location.href.indexOf("/checkouts/") && localStorage && (shopInfo = localStorage.getItem("WZRK_SHOP_INFO"));
    var shop = null;
    if (shopInfo) try {
        shop = JSON.parse(shopInfo)
    } catch (a) {
        shop = null
    }
    shop && "object" === typeof shop && (accountData = buildAccountDataFromShopInfo(shop));
    0 < accountData.length ? initWebSdk(shop.webhookEnabled) : function() {
        var a = Shopify.shop,
            b = document.createElement("script");
        b.type = "text/javascript";
        b.async = !0;
        b.src = "https://api.clevertap.com/js/wzrk-shopify.js?shop=" + a;
        a = document.getElementsByTagName("script")[0];
        a.parentNode.insertBefore(b, a)
    }()
};