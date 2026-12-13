var $wzrkjscomp = $wzrkjscomp || {};
$wzrkjscomp.scope = {};
$wzrkjscomp.createTemplateTagFirstArg = function(a) {
    return a.raw = a
};
$wzrkjscomp.createTemplateTagFirstArgWithRaw = function(a, e) {
    a.raw = e;
    return a
};
$wzrkjscomp.arrayIteratorImpl = function(a) {
    var e = 0;
    return function() {
        return e < a.length ? {
            done: !1,
            value: a[e++]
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
    var e = "undefined" != typeof Symbol && Symbol.iterator && a[Symbol.iterator];
    return e ? e.call(a) : $wzrkjscomp.arrayIterator(a)
};
$wzrkjscomp.arrayFromIterator = function(a) {
    for (var e, c = []; !(e = a.next()).done;) c.push(e.value);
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
$wzrkjscomp.defineProperty = $wzrkjscomp.ASSUME_ES5 || "function" == typeof Object.defineProperties ? Object.defineProperty : function(a, e, c) {
    if (a == Array.prototype || a == Object.prototype) return a;
    a[e] = c.value;
    return a
};
$wzrkjscomp.getGlobal = function(a) {
    a = ["object" == typeof globalThis && globalThis, a, "object" == typeof window && window, "object" == typeof self && self, "object" == typeof global && global];
    for (var e = 0; e < a.length; ++e) {
        var c = a[e];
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
var $wzrkjscomp$lookupPolyfilledValue = function(a, e) {
    var c = $wzrkjscomp.propertyToPolyfillSymbol[e];
    if (null == c) return a[e];
    c = a[c];
    return void 0 !== c ? c : a[e]
};
$wzrkjscomp.polyfill = function(a, e, c, l) {
    e && ($wzrkjscomp.ISOLATE_POLYFILLS ? $wzrkjscomp.polyfillIsolated(a, e, c, l) : $wzrkjscomp.polyfillUnisolated(a, e, c, l))
};
$wzrkjscomp.polyfillUnisolated = function(a, e, c, l) {
    c = $wzrkjscomp.global;
    a = a.split(".");
    for (l = 0; l < a.length - 1; l++) {
        var k = a[l];
        if (!(k in c)) return;
        c = c[k]
    }
    a = a[a.length - 1];
    l = c[a];
    e = e(l);
    e != l && null != e && $wzrkjscomp.defineProperty(c, a, {
        configurable: !0,
        writable: !0,
        value: e
    })
};
$wzrkjscomp.polyfillIsolated = function(a, e, c, l) {
    var k = a.split(".");
    a = 1 === k.length;
    l = k[0];
    l = !a && l in $wzrkjscomp.polyfills ? $wzrkjscomp.polyfills : $wzrkjscomp.global;
    for (var p = 0; p < k.length - 1; p++) {
        var g = k[p];
        if (!(g in l)) return;
        l = l[g]
    }
    k = k[k.length - 1];
    c = $wzrkjscomp.IS_SYMBOL_NATIVE && "es6" === c ? l[k] : null;
    e = e(c);
    null != e && (a ? $wzrkjscomp.defineProperty($wzrkjscomp.polyfills, k, {
        configurable: !0,
        writable: !0,
        value: e
    }) : e !== c && (void 0 === $wzrkjscomp.propertyToPolyfillSymbol[k] && (c = 1E9 * Math.random() >>> 0, $wzrkjscomp.propertyToPolyfillSymbol[k] = $wzrkjscomp.IS_SYMBOL_NATIVE ?
        $wzrkjscomp.global.Symbol(k) : $wzrkjscomp.POLYFILL_PREFIX + c + "$" + k), $wzrkjscomp.defineProperty(l, $wzrkjscomp.propertyToPolyfillSymbol[k], {
        configurable: !0,
        writable: !0,
        value: e
    })))
};
$wzrkjscomp.underscoreProtoCanBeSet = function() {
    var a = {
            a: !0
        },
        e = {};
    try {
        return e.__proto__ = a, e.a
    } catch (c) {}
    return !1
};
$wzrkjscomp.setPrototypeOf = $wzrkjscomp.TRUST_ES6_POLYFILLS && "function" == typeof Object.setPrototypeOf ? Object.setPrototypeOf : $wzrkjscomp.underscoreProtoCanBeSet() ? function(a, e) {
    a.__proto__ = e;
    if (a.__proto__ !== e) throw new TypeError(a + " is not extensible");
    return a
} : null;
$wzrkjscomp.generator = {};
$wzrkjscomp.generator.ensureIteratorResultIsObject_ = function(a) {
    if (!(a instanceof Object)) throw new TypeError("Iterator result " + a + " is not an object");
};
$wzrkjscomp.generator.Context = function() {
    this.isRunning_ = !1;
    this.yieldAllIterator_ = null;
    this.yieldResult = void 0;
    this.nextAddress = 1;
    this.finallyAddress_ = this.catchAddress_ = 0;
    this.finallyContexts_ = this.abruptCompletion_ = null
};
$wzrkjscomp.generator.Context.prototype.start_ = function() {
    if (this.isRunning_) throw new TypeError("Generator is already running");
    this.isRunning_ = !0
};
$wzrkjscomp.generator.Context.prototype.stop_ = function() {
    this.isRunning_ = !1
};
$wzrkjscomp.generator.Context.prototype.jumpToErrorHandler_ = function() {
    this.nextAddress = this.catchAddress_ || this.finallyAddress_
};
$wzrkjscomp.generator.Context.prototype.next_ = function(a) {
    this.yieldResult = a
};
$wzrkjscomp.generator.Context.prototype.throw_ = function(a) {
    this.abruptCompletion_ = {
        exception: a,
        isException: !0
    };
    this.jumpToErrorHandler_()
};
$wzrkjscomp.generator.Context.prototype.return = function(a) {
    this.abruptCompletion_ = {
        return: a
    };
    this.nextAddress = this.finallyAddress_
};
$wzrkjscomp.generator.Context.prototype.jumpThroughFinallyBlocks = function(a) {
    this.abruptCompletion_ = {
        jumpTo: a
    };
    this.nextAddress = this.finallyAddress_
};
$wzrkjscomp.generator.Context.prototype.yield = function(a, e) {
    this.nextAddress = e;
    return {
        value: a
    }
};
$wzrkjscomp.generator.Context.prototype.yieldAll = function(a, e) {
    a = $wzrkjscomp.makeIterator(a);
    var c = a.next();
    $wzrkjscomp.generator.ensureIteratorResultIsObject_(c);
    if (c.done) this.yieldResult = c.value, this.nextAddress = e;
    else return this.yieldAllIterator_ = a, this.yield(c.value, e)
};
$wzrkjscomp.generator.Context.prototype.jumpTo = function(a) {
    this.nextAddress = a
};
$wzrkjscomp.generator.Context.prototype.jumpToEnd = function() {
    this.nextAddress = 0
};
$wzrkjscomp.generator.Context.prototype.setCatchFinallyBlocks = function(a, e) {
    this.catchAddress_ = a;
    void 0 != e && (this.finallyAddress_ = e)
};
$wzrkjscomp.generator.Context.prototype.setFinallyBlock = function(a) {
    this.catchAddress_ = 0;
    this.finallyAddress_ = a || 0
};
$wzrkjscomp.generator.Context.prototype.leaveTryBlock = function(a, e) {
    this.nextAddress = a;
    this.catchAddress_ = e || 0
};
$wzrkjscomp.generator.Context.prototype.enterCatchBlock = function(a) {
    this.catchAddress_ = a || 0;
    a = this.abruptCompletion_.exception;
    this.abruptCompletion_ = null;
    return a
};
$wzrkjscomp.generator.Context.prototype.enterFinallyBlock = function(a, e, c) {
    c ? this.finallyContexts_[c] = this.abruptCompletion_ : this.finallyContexts_ = [this.abruptCompletion_];
    this.catchAddress_ = a || 0;
    this.finallyAddress_ = e || 0
};
$wzrkjscomp.generator.Context.prototype.leaveFinallyBlock = function(a, e) {
    e = this.finallyContexts_.splice(e || 0)[0];
    if (e = this.abruptCompletion_ = this.abruptCompletion_ || e) {
        if (e.isException) return this.jumpToErrorHandler_();
        void 0 != e.jumpTo && this.finallyAddress_ < e.jumpTo ? (this.nextAddress = e.jumpTo, this.abruptCompletion_ = null) : this.nextAddress = this.finallyAddress_
    } else this.nextAddress = a
};
$wzrkjscomp.generator.Context.prototype.forIn = function(a) {
    return new $wzrkjscomp.generator.Context.PropertyIterator(a)
};
$wzrkjscomp.generator.Context.PropertyIterator = function(a) {
    this.object_ = a;
    this.properties_ = [];
    for (var e in a) this.properties_.push(e);
    this.properties_.reverse()
};
$wzrkjscomp.generator.Context.PropertyIterator.prototype.getNext = function() {
    for (; 0 < this.properties_.length;) {
        var a = this.properties_.pop();
        if (a in this.object_) return a
    }
    return null
};
$wzrkjscomp.generator.Engine_ = function(a) {
    this.context_ = new $wzrkjscomp.generator.Context;
    this.program_ = a
};
$wzrkjscomp.generator.Engine_.prototype.next_ = function(a) {
    this.context_.start_();
    if (this.context_.yieldAllIterator_) return this.yieldAllStep_(this.context_.yieldAllIterator_.next, a, this.context_.next_);
    this.context_.next_(a);
    return this.nextStep_()
};
$wzrkjscomp.generator.Engine_.prototype.return_ = function(a) {
    this.context_.start_();
    var e = this.context_.yieldAllIterator_;
    if (e) return this.yieldAllStep_("return" in e ? e["return"] : function(c) {
        return {
            value: c,
            done: !0
        }
    }, a, this.context_.return);
    this.context_.return(a);
    return this.nextStep_()
};
$wzrkjscomp.generator.Engine_.prototype.throw_ = function(a) {
    this.context_.start_();
    if (this.context_.yieldAllIterator_) return this.yieldAllStep_(this.context_.yieldAllIterator_["throw"], a, this.context_.next_);
    this.context_.throw_(a);
    return this.nextStep_()
};
$wzrkjscomp.generator.Engine_.prototype.yieldAllStep_ = function(a, e, c) {
    try {
        var l = a.call(this.context_.yieldAllIterator_, e);
        $wzrkjscomp.generator.ensureIteratorResultIsObject_(l);
        if (!l.done) return this.context_.stop_(), l;
        var k = l.value
    } catch (p) {
        return this.context_.yieldAllIterator_ = null, this.context_.throw_(p), this.nextStep_()
    }
    this.context_.yieldAllIterator_ = null;
    c.call(this.context_, k);
    return this.nextStep_()
};
$wzrkjscomp.generator.Engine_.prototype.nextStep_ = function() {
    for (; this.context_.nextAddress;) try {
        var a = this.program_(this.context_);
        if (a) return this.context_.stop_(), {
            value: a.value,
            done: !1
        }
    } catch (e) {
        this.context_.yieldResult = void 0, this.context_.throw_(e)
    }
    this.context_.stop_();
    if (this.context_.abruptCompletion_) {
        a = this.context_.abruptCompletion_;
        this.context_.abruptCompletion_ = null;
        if (a.isException) throw a.exception;
        return {
            value: a.return,
            done: !0
        }
    }
    return {
        value: void 0,
        done: !0
    }
};
$wzrkjscomp.generator.Generator_ = function(a) {
    this.next = function(e) {
        return a.next_(e)
    };
    this.throw = function(e) {
        return a.throw_(e)
    };
    this.return = function(e) {
        return a.return_(e)
    };
    this[Symbol.iterator] = function() {
        return this
    }
};
$wzrkjscomp.generator.createGenerator = function(a, e) {
    e = new $wzrkjscomp.generator.Generator_(new $wzrkjscomp.generator.Engine_(e));
    $wzrkjscomp.setPrototypeOf && a.prototype && $wzrkjscomp.setPrototypeOf(e, a.prototype);
    return e
};
$wzrkjscomp.asyncExecutePromiseGenerator = function(a) {
    function e(l) {
        return a.next(l)
    }

    function c(l) {
        return a.throw(l)
    }
    return new Promise(function(l, k) {
        function p(g) {
            g.done ? l(g.value) : Promise.resolve(g.value).then(e, c).then(p, k)
        }
        p(a.next())
    })
};
$wzrkjscomp.asyncExecutePromiseGeneratorFunction = function(a) {
    return $wzrkjscomp.asyncExecutePromiseGenerator(a())
};
$wzrkjscomp.asyncExecutePromiseGeneratorProgram = function(a) {
    return $wzrkjscomp.asyncExecutePromiseGenerator(new $wzrkjscomp.generator.Generator_(new $wzrkjscomp.generator.Engine_(a)))
};
$wzrkjscomp.initSymbol = function() {};
$wzrkjscomp.polyfill("Symbol", function(a) {
    if (a) return a;
    var e = function(p, g) {
        this.$wzrkjscomp$symbol$id_ = p;
        $wzrkjscomp.defineProperty(this, "description", {
            configurable: !0,
            writable: !0,
            value: g
        })
    };
    e.prototype.toString = function() {
        return this.$wzrkjscomp$symbol$id_
    };
    var c = "jscomp_symbol_" + (1E9 * Math.random() >>> 0) + "_",
        l = 0,
        k = function(p) {
            if (this instanceof k) throw new TypeError("Symbol is not a constructor");
            return new e(c + (p || "") + "_" + l++, p)
        };
    return k
}, "es6", "es3");
$wzrkjscomp.polyfill("Symbol.iterator", function(a) {
        if (a) return a;
        a = Symbol("Symbol.iterator");
        for (var e = "Array Int8Array Uint8Array Uint8ClampedArray Int16Array Uint16Array Int32Array Uint32Array Float32Array Float64Array".split(" "), c = 0; c < e.length; c++) {
            var l = $wzrkjscomp.global[e[c]];
            "function" === typeof l && "function" != typeof l.prototype[a] && $wzrkjscomp.defineProperty(l.prototype, a, {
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
$wzrkjscomp.polyfill("Promise", function(a) {
    function e() {
        this.batch_ = null
    }

    function c(g) {
        return g instanceof k ? g : new k(function(m, n) {
            m(g)
        })
    }
    if (a && (!($wzrkjscomp.FORCE_POLYFILL_PROMISE || $wzrkjscomp.FORCE_POLYFILL_PROMISE_WHEN_NO_UNHANDLED_REJECTION && "undefined" === typeof $wzrkjscomp.global.PromiseRejectionEvent) || !$wzrkjscomp.global.Promise || -1 === $wzrkjscomp.global.Promise.toString().indexOf("[native code]"))) return a;
    e.prototype.asyncExecute = function(g) {
        if (null == this.batch_) {
            this.batch_ = [];
            var m = this;
            this.asyncExecuteFunction(function() {
                m.executeBatch_()
            })
        }
        this.batch_.push(g)
    };
    var l = $wzrkjscomp.global.setTimeout;
    e.prototype.asyncExecuteFunction = function(g) {
        l(g, 0)
    };
    e.prototype.executeBatch_ = function() {
        for (; this.batch_ && this.batch_.length;) {
            var g = this.batch_;
            this.batch_ = [];
            for (var m = 0; m < g.length; ++m) {
                var n = g[m];
                g[m] = null;
                try {
                    n()
                } catch (q) {
                    this.asyncThrow_(q)
                }
            }
        }
        this.batch_ = null
    };
    e.prototype.asyncThrow_ = function(g) {
        this.asyncExecuteFunction(function() {
            throw g;
        })
    };
    var k = function(g) {
        this.state_ = 0;
        this.result_ = void 0;
        this.onSettledCallbacks_ = [];
        this.isRejectionHandled_ = !1;
        var m = this.createResolveAndReject_();
        try {
            g(m.resolve, m.reject)
        } catch (n) {
            m.reject(n)
        }
    };
    k.prototype.createResolveAndReject_ = function() {
        function g(q) {
            return function(u) {
                n || (n = !0, q.call(m, u))
            }
        }
        var m = this,
            n = !1;
        return {
            resolve: g(this.resolveTo_),
            reject: g(this.reject_)
        }
    };
    k.prototype.resolveTo_ = function(g) {
        if (g === this) this.reject_(new TypeError("A Promise cannot resolve to itself"));
        else if (g instanceof k) this.settleSameAsPromise_(g);
        else {
            a: switch (typeof g) {
                case "object":
                    var m = null != g;
                    break a;
                case "function":
                    m = !0;
                    break a;
                default:
                    m = !1
            }
            m ? this.resolveToNonPromiseObj_(g) : this.fulfill_(g)
        }
    };
    k.prototype.resolveToNonPromiseObj_ = function(g) {
        var m = void 0;
        try {
            m = g.then
        } catch (n) {
            this.reject_(n);
            return
        }
        "function" == typeof m ? this.settleSameAsThenable_(m, g) : this.fulfill_(g)
    };
    k.prototype.reject_ = function(g) {
        this.settle_(2, g)
    };
    k.prototype.fulfill_ = function(g) {
        this.settle_(1, g)
    };
    k.prototype.settle_ = function(g, m) {
        if (0 != this.state_) throw Error("Cannot settle(" + g + ", " + m + "): Promise already settled in state" + this.state_);
        this.state_ = g;
        this.result_ = m;
        2 === this.state_ && this.scheduleUnhandledRejectionCheck_();
        this.executeOnSettledCallbacks_()
    };
    k.prototype.scheduleUnhandledRejectionCheck_ = function() {
        var g = this;
        l(function() {
            if (g.notifyUnhandledRejection_()) {
                var m = $wzrkjscomp.global.console;
                "undefined" !== typeof m && m.error(g.result_)
            }
        }, 1)
    };
    k.prototype.notifyUnhandledRejection_ = function() {
        if (this.isRejectionHandled_) return !1;
        var g = $wzrkjscomp.global.CustomEvent,
            m = $wzrkjscomp.global.Event,
            n = $wzrkjscomp.global.dispatchEvent;
        if ("undefined" === typeof n) return !0;
        "function" === typeof g ? g = new g("unhandledrejection", {
                cancelable: !0
            }) :
            "function" === typeof m ? g = new m("unhandledrejection", {
                cancelable: !0
            }) : (g = $wzrkjscomp.global.document.createEvent("CustomEvent"), g.initCustomEvent("unhandledrejection", !1, !0, g));
        g.promise = this;
        g.reason = this.result_;
        return n(g)
    };
    k.prototype.executeOnSettledCallbacks_ = function() {
        if (null != this.onSettledCallbacks_) {
            for (var g = 0; g < this.onSettledCallbacks_.length; ++g) p.asyncExecute(this.onSettledCallbacks_[g]);
            this.onSettledCallbacks_ = null
        }
    };
    var p = new e;
    k.prototype.settleSameAsPromise_ = function(g) {
        var m = this.createResolveAndReject_();
        g.callWhenSettled_(m.resolve, m.reject)
    };
    k.prototype.settleSameAsThenable_ = function(g, m) {
        var n = this.createResolveAndReject_();
        try {
            g.call(m, n.resolve, n.reject)
        } catch (q) {
            n.reject(q)
        }
    };
    k.prototype.then = function(g, m) {
        function n(x, t) {
            return "function" == typeof x ? function(y) {
                try {
                    q(x(y))
                } catch (H) {
                    u(H)
                }
            } : t
        }
        var q, u, C = new k(function(x, t) {
            q = x;
            u = t
        });
        this.callWhenSettled_(n(g, q), n(m, u));
        return C
    };
    k.prototype.catch = function(g) {
        return this.then(void 0, g)
    };
    k.prototype.callWhenSettled_ = function(g, m) {
        function n() {
            switch (q.state_) {
                case 1:
                    g(q.result_);
                    break;
                case 2:
                    m(q.result_);
                    break;
                default:
                    throw Error("Unexpected state: " + q.state_);
            }
        }
        var q = this;
        null == this.onSettledCallbacks_ ? p.asyncExecute(n) : this.onSettledCallbacks_.push(n);
        this.isRejectionHandled_ = !0
    };
    k.resolve = c;
    k.reject = function(g) {
        return new k(function(m, n) {
            n(g)
        })
    };
    k.race = function(g) {
        return new k(function(m, n) {
            for (var q = $wzrkjscomp.makeIterator(g), u = q.next(); !u.done; u = q.next()) c(u.value).callWhenSettled_(m, n)
        })
    };
    k.all = function(g) {
        var m = $wzrkjscomp.makeIterator(g),
            n = m.next();
        return n.done ? c([]) : new k(function(q,
            u) {
            function C(y) {
                return function(H) {
                    x[y] = H;
                    t--;
                    0 == t && q(x)
                }
            }
            var x = [],
                t = 0;
            do x.push(void 0), t++, c(n.value).callWhenSettled_(C(x.length - 1), u), n = m.next(); while (!n.done)
        })
    };
    return k
}, "es6", "es3");
$wzrkjscomp.polyfill("Object.is", function(a) {
    return a ? a : function(e, c) {
        return e === c ? 0 !== e || 1 / e === 1 / c : e !== e && c !== c
    }
}, "es6", "es3");
$wzrkjscomp.polyfill("Array.prototype.includes", function(a) {
    return a ? a : function(e, c) {
        var l = this;
        l instanceof String && (l = String(l));
        var k = l.length;
        c = c || 0;
        for (0 > c && (c = Math.max(c + k, 0)); c < k; c++) {
            var p = l[c];
            if (p === e || Object.is(p, e)) return !0
        }
        return !1
    }
}, "es7", "es3");
$wzrkjscomp.checkStringArgs = function(a, e, c) {
    if (null == a) throw new TypeError("The 'this' value for String.prototype." + c + " must not be null or undefined");
    if (e instanceof RegExp) throw new TypeError("First argument to String.prototype." + c + " must not be a regular expression");
    return a + ""
};
$wzrkjscomp.polyfill("String.prototype.includes", function(a) {
    return a ? a : function(e, c) {
        return -1 !== $wzrkjscomp.checkStringArgs(this, e, "includes").indexOf(e, c || 0)
    }
}, "es6", "es3");
$wzrkjscomp.iteratorFromArray = function(a, e) {
    a instanceof String && (a += "");
    var c = 0,
        l = !1,
        k = {
            next: function() {
                if (!l && c < a.length) {
                    var p = c++;
                    return {
                        value: e(p, a[p]),
                        done: !1
                    }
                }
                l = !0;
                return {
                    done: !0,
                    value: void 0
                }
            }
        };
    k[Symbol.iterator] = function() {
        return k
    };
    return k
};
$wzrkjscomp.polyfill("Array.prototype.keys", function(a) {
    return a ? a : function() {
        return $wzrkjscomp.iteratorFromArray(this, function(e) {
            return e
        })
    }
}, "es6", "es3");
$wzrkjscomp.polyfill("Number.isNaN", function(a) {
    return a ? a : function(e) {
        return "number" === typeof e && isNaN(e)
    }
}, "es6", "es3");
(function(a, e, c) {
    function l(b) {
        if ("string" === typeof b) return b;
        if (null == b) return "";
        try {
            return "string" === typeof b.url ? b.url : "string" === typeof b.href ? b.href : String(b)
        } catch (d) {
            return ""
        }
    }

    function k(b) {
        var d = l(b);
        return ba.some(function(f) {
            return d.includes(f)
        })
    }

    function p(b, d) {
        if (!d) return !1;
        b = l(b);
        if (b === d) return !0;
        try {
            return (new URL(b, a.location.href)).pathname === d
        } catch (f) {
            return !1
        }
    }

    function g(b) {
        b = l(b);
        if (!b.includes("/cart.js")) return !1;
        try {
            return (new URL(b, a.location.href)).origin === a.location.origin
        } catch (d) {
            return !1
        }
    }

    function m(b, d, f) {
        f = void 0 === f ? 0 : f;
        var h = new Date;
        d = {
            value: d,
            expiry: 0 !== f ? h.getTime() + f : null
        };
        localStorage.setItem(b, JSON.stringify(d))
    }

    function n(b) {
        var d = localStorage.getItem(b);
        if (!d) return null;
        d = JSON.parse(d);
        return d.expiry ? (new Date).getTime() > d.expiry ? (localStorage.removeItem(b), null) : d.value : d.value
    }

    function q(b, d, f, h) {
        h = void 0 === h ? "day" : h;
        f = "hour" == h ? 36E5 * f : "minute" == h ? 6E4 * f : "second" == h ? 1E3 * f : 864E5 * f;
        h = new Date;
        h.setTime(h.getTime() + f);
        f = "expires=" + h.toUTCString();
        e.cookie = b + "=" + d + ";" + f +
            ";path=/";
        return d
    }

    function u(b) {
        b += "=";
        var d = decodeURIComponent(e.cookie).split(";");
        for (var f = 0; f < d.length; f++) {
            var h;
            for (h = d[f];
                " " == h.charAt(0);) h = h.substring(1);
            if (0 == h.indexOf(b)) return h.substring(b.length, h.length)
        }
        return null
    }

    function C(b) {
        e.cookie = b + "=;expires=Thu, 01 Jan 1970 00:00:01 GMT;path=/";
        return !0
    }

    function x(b) {
        var d = {};
        (new FormData(b)).forEach(function(f, h) {
            "utf8" != h && (d[h] = f)
        });
        return d
    }

    function t(b, d) {
        accountData[0].discardedSDKEvents.includes(b) || (console.log(b, d), clevertap.event.push(b,
            d));
        fanOutEvent(b, d);
        return !0
    }

    function y() {
        B = !1;
        Q(function() {
            var b = n("WZRK_LOCAL_CART_ITEMS") || [];
            K(b);
            B = !0
        })
    }

    function H() {
        C(z.customerRegisterToken);
        F = q(z.customerLoginToken, !0, 30);
        var b = I(c.customer);
        clevertap.onUserLogin.push({
            Site: b
        });
        additionalInstances.forEach(function(d) {
            d.instanceRef.onUserLogin.push({
                Site: I(c.customer, d.customerIdAsIdentity)
            })
        });
        delete b.Tags;
        b["CT Source"] = "Shopify";
        return t("Customer Registered", b)
    }

    function ca() {
        F = q(z.customerLoginToken, !0, 30);
        var b = I(c.customer);
        clevertap.onUserLogin.push({
            Site: b
        });
        additionalInstances.forEach(function(d) {
            d.instanceRef.onUserLogin.push({
                Site: I(c.customer, d.customerIdAsIdentity)
            })
        });
        delete b.Tags;
        b["CT Source"] = "Shopify";
        return t("Customer Logged In", b)
    }

    function da() {
        m("WZRK_CISAL", !1);
        F = !1;
        C(z.customerLoginToken);
        t("Customer Logged Out", {
            "CT Source": "Shopify"
        });
        clevertap.logout();
        additionalInstances.forEach(function(b) {
            b.instanceRef.logout()
        })
    }

    function I(b, d) {
        "undefined" === typeof d && (d = accountData[0].customerIdAsIdentity);
        var f = {
            Email: b.email,
            Phone: b.phone,
            "Shopify ID": b.id
        };
        d && b.id && (f.Identity = b.id);
        return 3 === __wzrk_version ? f : Object.assign({}, f, {
            Name: b.name,
            Identity: b.email,
            Tags: b.tags,
            City: b.city,
            "Accepts Marketing": b.acceptsMarketing,
            "Has Account": b.hasAccount,
            "Orders Count": b.ordersCount,
            "Tax Exempt": b.taxExempt,
            "Total Spent": b.totalSpent,
            "Shopify ID": b.id,
            "First Name": b.firstName,
            "Last Name": b.lastName
        })
    }

    function L(b) {
        if (R && G) {
            var d = b[G] || "";
            d && clevertap.addMultiValueForKey("shopify_cart_ids", d)
        }
        additionalInstances.forEach(function(f) {
            if (f.multiCartPersonalisation &&
                f.shopifyCartIdKey) {
                var h = b[f.shopifyCartIdKey] || "";
                h && f.instanceRef.addMultiValueForKey("shopify_cart_ids", h)
            }
        });
        t("Added To Cart", {
            URL: b.url,
            Title: b.title,
            Image: b.image,
            Vendor: b.vendor,
            Quantity: b.quantity,
            "Product ID": b.product_id,
            "Variant ID": b.variant_id,
            "Product Type": b.product_type,
            "Variant Title": b.variant_title,
            Currency: c.config.currency,
            Price: parseFloat((parseInt(b.price) / 100).toFixed(2)),
            "CT Source": "Shopify"
        })
    }

    function S(b, d) {
        return (n("WZRK_LOCAL_CART_ITEMS") || []).some(function(f) {
            return f[d] ===
                b
        })
    }

    function T(b) {
        var d = "product_id" === G ? b.product_id : b.variant_id,
            f = "product_id" === G ? "product_id" : "variant_id";
        R && G && !S(d, f) && (d = b[G] || "") && clevertap.removeMultiValueForKey("shopify_cart_ids", d);
        additionalInstances.forEach(function(h) {
            if (h.multiCartPersonalisation && h.shopifyCartIdKey) {
                var r = "product_id" === h.shopifyCartIdKey ? b.product_id : b.variant_id,
                    v = "product_id" === h.shopifyCartIdKey ? "product_id" : "variant_id";
                h.shopifyCartIdKey && !S(r, v) && (r = b[h.shopifyCartIdKey] || "") && h.instanceRef.removeMultiValueForKey("shopify_cart_ids",
                    r)
            }
        });
        return t("Removed From Cart", {
            URL: b.url,
            Title: b.title,
            Image: b.image,
            Vendor: b.vendor,
            Quantity: b.quantity,
            "Product ID": b.product_id,
            "Variant ID": b.variant_id,
            "Product Type": b.product_type,
            "Variant Title": b.variant_title,
            Currency: c.config.currency,
            Price: parseFloat((parseInt(b.price) / 100).toFixed(2)),
            "CT Source": "Shopify"
        })
    }

    function K(b) {
        var d = {};
        Array.isArray(J) && J.forEach(function(h) {
            d[h.id] = h
        });
        b.forEach(function(h) {
            if (d[h.id]) {
                var r = d[h.id];
                parseInt(r.quantity) != parseInt(h.quantity) && (r.quantity <
                    h.quantity ? L(U(r, h)) : T(U(r, h)));
                delete d[h.id]
            } else L(h)
        });
        if (0 !== Object.keys(d).length && d.constructor === Object)
            for (var f in d) d.hasOwnProperty(f) && (T(d[f]), delete d[f])
    }

    function N(b) {
        void 0 != b && (J = n("WZRK_LOCAL_CART_ITEMS"), m("WZRK_LOCAL_CART_ITEMS", b.items), c.customer && (n("WZRK_CISAL") ? V = !0 : m("WZRK_CISAL", !0)))
    }

    function Q(b) {
        b = void 0 === b ? new Function : b;
        return $wzrkjscomp.asyncExecutePromiseGeneratorProgram(function(d) {
            return 1 == d.nextAddress ? d.yield(fetch("/cart.js").then(function(f) {
                if (200 == f.status) return f.json()
            }).then(function(f) {
                N(f);
                b()
            }), 2) : d.return(M())
        })
    }

    function U(b, d) {
        var f = d.quantity;
        b.quantity < d.quantity ? f = parseInt(d.quantity) - parseInt(b.quantity) : b.quantity > d.quantity && (f = parseInt(b.quantity) - parseInt(d.quantity));
        d.quantity = f;
        return d
    }

    function M() {
        if (!e.querySelectorAll(".clevertap-payment-button").length) {
            var b;
            if (b = e.querySelector(".shopify-payment-button .shopify-payment-button__button.shopify-payment-button__button--unbranded")) b.classList.add("clevertap-payment-button"), b.addEventListener("click", function() {
                ea(function(d) {
                    void 0 !=
                        d && W([d])
                })
            })
        }
    }

    function ea(b) {
        b = void 0 === b ? new Function : b;
        var d = e.querySelector('form[action="/cart/add"]');
        d = new FormData(d);
        var f = d.get("quantity");
        f = Number.isNaN(parseInt(f)) ? 1 : parseInt(f);
        B = !1;
        c && c.product && c.product.price ? X(f, parseFloat(+c.product.price * f).toFixed(2)) : fetch("/cart/add.js", {
            method: "post",
            body: d
        }).then(function(h) {
            return h.json()
        }).then(function(h) {
            var r = new FormData;
            r.append("id", h.id);
            r.append("quantity", parseInt(h.quantity) - f);
            h.quantity = f;
            fetch("/cart/change.js", {
                method: "post",
                body: r
            }).then(function(v) {
                return v.json()
            }).then(function() {
                b(h);
                B = !0
            }).catch(function(v) {
                b();
                B = !0
            })
        }).catch(function(h) {
            b();
            B = !0
        })
    }

    function Y() {
        var b = [];
        try {
            var d = JSON.parse(localStorage.getItem("WZRK_LST_CHID") || "[]"),
                f = (new Date).getTime();
            b = d.filter(function(h) {
                return f < h.expiry
            })
        } catch (h) {
            d = localStorage.getItem("WZRK_LST_CHID"), null !== d && (b = [{
                chargedId: d,
                expiry: (new Date).getTime() + 1728E5
            }])
        }
        localStorage.setItem("WZRK_LST_CHID", JSON.stringify(b));
        return b
    }

    function fa(b) {
        if (localStorage) {
            var d =
                Y();
            b = {
                chargedId: b,
                expiry: (new Date).getTime() + 1728E5
            };
            localStorage.setItem("WZRK_LST_CHID", JSON.stringify([].concat($wzrkjscomp.arrayFromIterable(d), [b])))
        }
    }

    function ha() {
        var b = accountData.some(function(f) {
            return "W88-4Z5-9Z6Z" === f.accountId
        });
        if ("undefined" !== typeof Shopify.checkout && !b) {
            b = !0;
            var d = "" + Shopify.checkout.order_id;
            localStorage && null !== localStorage.getItem("WZRK_LST_CHID") && (b = !Y().some(function(f) {
                return f.chargedId === d
            }));
            b && (profile_push_checkout(), ia(), fa(d))
        }
    }

    function O(b, d) {
        function f() {
            if (b.length !==
                d.length) return !1;
            for (var v = 0; v < b.length; v++)
                if (!O(b[v], d[v])) return !1;
            return !0
        }

        function h() {
            if (Object.keys(b).length !== Object.keys(d).length) return !1;
            for (var v in b)
                if (Object.prototype.hasOwnProperty.call(b, v) && !O(b[v], d[v])) return !1;
            return !0
        }
        var r = Object.prototype.toString.call(b).slice(8, -1).toLowerCase();
        return r !== Object.prototype.toString.call(d).slice(8, -1).toLowerCase() ? !1 : "array" === r ? f() : "object" === r ? h() : "function" === r ? b.toString() === d.toString() : b === d
    }

    function Z() {
        var b = n("WZRK_CHECKOUT_CART_ITEMS") || [],
            d = n("WZRK_LOCAL_CART_ITEMS") || [];
        O(b, d) || (m("WZRK_CHECKOUT_CART_ITEMS", d, 2E3), W(d))
    }

    function X(b, d) {
        var f = "true" === __wzrk_webhook_enabled ? "Checkout SDK" : "Checkout";
        b = {
            "Total Items": b,
            Currency: c.config.currency,
            "Total Price": d
        };
        c.customer && (d = I(c.customer), console.log("Profile Push", d), clevertap.profile.push(d), fanOutProfile(d));
        return t(f, b)
    }

    function W(b) {
        var d = 0,
            f = 0;
        b.forEach(function(h) {
            d += h.price * h.quantity;
            f += h.quantity
        });
        X(f, parseFloat((parseInt(d) / 100).toFixed(2)))
    }
    var F, B, J, V = !1,
        ba = ["/cart.js",
            "/cart/add.js", "/cart/update.js", "/cart/change", "/cart/clear.js"
        ],
        R = accountData[0].multiCartPersonalisation,
        G = accountData[0].shopifyCartIdKey;
    var z = {
        customerLoginToken: "customer-login-event",
        customerRegisterToken: "customer-register-event",
        addToCartToken: "add-to-cart-event"
    };
    var ia = function() {
        for (var b = Shopify.checkout.line_items.length, d = [], f = 0; f < b; f++) {
            var h = {};
            h.Product_id = Shopify.checkout.line_items[f].product_id;
            h.Title = Shopify.checkout.line_items[f].title;
            h.Quantity = Shopify.checkout.line_items[f].quantity;
            h.Vendor = Shopify.checkout.line_items[f].vendor;
            d.push(h)
        }
        f = Shopify.checkout;
        "undefined" !== typeof f && (b = f.shipping_address, d = {
            Amount: f.total_price,
            Currency: f.currency,
            Email: f.email,
            "Charged ID": f.order_id,
            Items: d,
            "CT Source": "Shopify"
        }, "undefined" !== __wzrk_webhook_enabled && "" !== __wzrk_webhook_enabled && "true" == __wzrk_webhook_enabled && (eventName = "Charged SDK", delete d.Items), "undefined" !== typeof b && (d.Ship_country = b.country, d.Ship_region = b.province, d.Ship_city = b.city), clevertap.event.push(eventName,
            d), fanOutEvent(eventName, d))
    };
    (function() {
        null != u(z.customerRegisterToken) && c.customer && H();
        F = "true" == u(z.customerLoginToken) ? !0 : !1;
        c.customer && !0 !== F && ca();
        !0 !== F || c.customer || da();
        c.searchProduct && t("Searched Product", {
            Terms: c.searchProduct.terms,
            "Total Items": c.searchProduct.items.length,
            "CT Source": "Shopify"
        });
        c && c.collection && t("Category Viewed", {
            Id: c.collection.id,
            URL: c.collection.url,
            Title: c.collection.title,
            Image: c.collection.image,
            "Product Count": c.collection.productCount,
            "CT Source": "Shopify"
        });
        c && c.product && t("Product Viewed", {
            ID: c.product.id,
            URL: c.product.url,
            Price: c.product.price,
            Title: c.product.title,
            Handle: c.product.handle,
            Currency: c.config.currency,
            Available: c.product.available,
            "Total Variants": Object.keys(c.product.variants).length,
            "CT Source": "Shopify"
        });
        ha()
    })(t("Page Browsed", {
        URL: c.config.meta.url,
        Page: c.config.meta.type,
        Title: c.config.meta.title,
        "CT Source": "Shopify"
    }), Q(function() {
        if (c && c.config && c.config.meta && c.config.meta.type && "cart" == c.config.meta.type) {
            var b = !c.customer &&
                null !== J || c.hasOwnProperty("customer") && V,
                d = n("WZRK_LOCAL_CART_ITEMS") || [],
                f = parseInt(u(z.addToCartToken));
            !isNaN(parseFloat(f)) && isFinite(f) ? (b = (J || []).filter(function(h) {
                return h.id === f
            })[0], d = d.filter(function(h) {
                return h.id === f
            })[0], b ? (b = Math.abs(b.quantity - d.quantity)) && L(Object.assign({}, d, {
                quantity: b
            })) : L(d), C(z.addToCartToken)) : b && K(d)
        }
    }), setTimeout(M, 1500), function() {
        if (c && c.config && c.config.routes && c.config.routes.customer && c.config.routes.customer.account) var b = c.config.routes.customer.account;
        if (c && c.config && c.config.routes && c.config.routes.customer && c.config.routes.customer.login) var d = c.config.routes.customer.login;
        if (c && c.config && c.config.routes && c.config.routes.cart && c.config.routes.cart.add) var f = c.config.routes.cart.add;
        if (c && c.config && c.config.routes && c.config.routes.cart && c.config.routes.cart.list) var h = c.config.routes.cart.list;
        var r = a.XMLHttpRequest.prototype.open;
        a.XMLHttpRequest.prototype.open = function(A, P) {
            try {
                this.__wzrkXhrUrl = l(P)
            } catch (D) {}
            return r.apply(this, arguments)
        };
        var v = a.XMLHttpRequest.prototype.send;
        a.XMLHttpRequest.prototype.send = function(A) {
            this.addEventListener("load", function(P) {
                try {
                    var D = l(this.__wzrkXhrUrl || this._url);
                    if (!1 !== B && (k(D) || p(D, f)))
                        if (g(D)) try {
                            var E = JSON.parse(this.responseText);
                            E && Array.isArray(E.items) ? (N(E), K(n("WZRK_LOCAL_CART_ITEMS") || []), M()) : y()
                        } catch (w) {
                            console.error("Failed to update the local storage with items obtained from /cart.js call due to - ", w), y()
                        } else y()
                } catch (w) {
                    console.error("Failed to process the XHR cart change due to - ",
                        w)
                }
            });
            return v.apply(this, arguments)
        };
        var ja = a.fetch;
        a.fetch = function(A, P) {
            return ja.apply(window, arguments).then(function(D) {
                try {
                    var E = l(A);
                    if (!1 !== B && (k(E) || p(E, f)))
                        if (g(E)) try {
                            D.clone().json().then(function(w) {
                                w && Array.isArray(w.items) ? (N(w), K(n("WZRK_LOCAL_CART_ITEMS") || []), M()) : y()
                            }).catch(function(w) {
                                console.error("Failed to update the local storage with items obtained from /cart.js call due to - ", w);
                                y()
                            })
                        } catch (w) {
                            console.error("Failed to update the local storage with items obtained from /cart.js call due to - ",
                                w), y()
                        } else y()
                } catch (w) {
                    console.error("Failed to process the fetch cart change due to - ", w)
                }
                return D
            })
        };
        e.addEventListener("submit", function(A) {
            b && A.target.getAttribute("action") == b ? q(z.customerRegisterToken, "Yes", 10, "minute") : d && A.target.getAttribute("action") == b ? q(z.customerLoginToken, "Yes", 10, "minute") : f && A.target.getAttribute("action") == f ? q(z.addToCartToken, x(A.target).id, 2, "minute") : ("/cart" == A.target.getAttribute("action") || A.target.getAttribute("action") == h) && Z()
        });
        var aa = e.querySelector('[name="checkout"]');
        aa && aa.addEventListener("click", function() {
            Z()
        })
    }())
})(window, window.document, window.clevertapApp);