function S0(A, e) {
    for (var t = 0; t < e.length; t++) {
        const r = e[t];
        if (typeof r != "string" && !Array.isArray(r)) {
            for (const n in r)
                if (n !== "default" && !(n in A)) {
                    const i = Object.getOwnPropertyDescriptor(r, n);
                    i && Object.defineProperty(A, n, i.get ? i : {
                        enumerable: !0,
                        get: () => r[n]
                    })
                }
        }
    }
    return Object.freeze(Object.defineProperty(A, Symbol.toStringTag, {
        value: "Module"
    }))
}
(function() {
    const e = document.createElement("link").relList;
    if (e && e.supports && e.supports("modulepreload"))
        return;
    for (const n of document.querySelectorAll('link[rel="modulepreload"]'))
        r(n);
    new MutationObserver(n => {
        for (const i of n)
            if (i.type === "childList")
                for (const o of i.addedNodes)
                    o.tagName === "LINK" && o.rel === "modulepreload" && r(o)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function t(n) {
        const i = {};
        return n.integrity && (i.integrity = n.integrity),
        n.referrerPolicy && (i.referrerPolicy = n.referrerPolicy),
        n.crossOrigin === "use-credentials" ? i.credentials = "include" : n.crossOrigin === "anonymous" ? i.credentials = "omit" : i.credentials = "same-origin",
        i
    }
    function r(n) {
        if (n.ep)
            return;
        n.ep = !0;
        const i = t(n);
        fetch(n.href, i)
    }
}
)();
function L0(A) {
    return A && A.__esModule && Object.prototype.hasOwnProperty.call(A, "default") ? A.default : A
}
var Ld = {
    exports: {}
}
  , Qs = {}
  , Kd = {
    exports: {}
}
  , P = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var hi = Symbol.for("react.element")
  , K0 = Symbol.for("react.portal")
  , T0 = Symbol.for("react.fragment")
  , k0 = Symbol.for("react.strict_mode")
  , D0 = Symbol.for("react.profiler")
  , O0 = Symbol.for("react.provider")
  , M0 = Symbol.for("react.context")
  , R0 = Symbol.for("react.forward_ref")
  , b0 = Symbol.for("react.suspense")
  , N0 = Symbol.for("react.memo")
  , _0 = Symbol.for("react.lazy")
  , jc = Symbol.iterator;
function P0(A) {
    return A === null || typeof A != "object" ? null : (A = jc && A[jc] || A["@@iterator"],
    typeof A == "function" ? A : null)
}
var Td = {
    isMounted: function() {
        return !1
    },
    enqueueForceUpdate: function() {},
    enqueueReplaceState: function() {},
    enqueueSetState: function() {}
}
  , kd = Object.assign
  , Dd = {};
function rn(A, e, t) {
    this.props = A,
    this.context = e,
    this.refs = Dd,
    this.updater = t || Td
}
rn.prototype.isReactComponent = {};
rn.prototype.setState = function(A, e) {
    if (typeof A != "object" && typeof A != "function" && A != null)
        throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, A, e, "setState")
}
;
rn.prototype.forceUpdate = function(A) {
    this.updater.enqueueForceUpdate(this, A, "forceUpdate")
}
;
function Od() {}
Od.prototype = rn.prototype;
function Iu(A, e, t) {
    this.props = A,
    this.context = e,
    this.refs = Dd,
    this.updater = t || Td
}
var xu = Iu.prototype = new Od;
xu.constructor = Iu;
kd(xu, rn.prototype);
xu.isPureReactComponent = !0;
var Zc = Array.isArray
  , Md = Object.prototype.hasOwnProperty
  , Su = {
    current: null
}
  , Rd = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function bd(A, e, t) {
    var r, n = {}, i = null, o = null;
    if (e != null)
        for (r in e.ref !== void 0 && (o = e.ref),
        e.key !== void 0 && (i = "" + e.key),
        e)
            Md.call(e, r) && !Rd.hasOwnProperty(r) && (n[r] = e[r]);
    var s = arguments.length - 2;
    if (s === 1)
        n.children = t;
    else if (1 < s) {
        for (var a = Array(s), l = 0; l < s; l++)
            a[l] = arguments[l + 2];
        n.children = a
    }
    if (A && A.defaultProps)
        for (r in s = A.defaultProps,
        s)
            n[r] === void 0 && (n[r] = s[r]);
    return {
        $$typeof: hi,
        type: A,
        key: i,
        ref: o,
        props: n,
        _owner: Su.current
    }
}
function V0(A, e) {
    return {
        $$typeof: hi,
        type: A.type,
        key: e,
        ref: A.ref,
        props: A.props,
        _owner: A._owner
    }
}
function Lu(A) {
    return typeof A == "object" && A !== null && A.$$typeof === hi
}
function G0(A) {
    var e = {
        "=": "=0",
        ":": "=2"
    };
    return "$" + A.replace(/[=:]/g, function(t) {
        return e[t]
    })
}
var qc = /\/+/g;
function Ca(A, e) {
    return typeof A == "object" && A !== null && A.key != null ? G0("" + A.key) : e.toString(36)
}
function ho(A, e, t, r, n) {
    var i = typeof A;
    (i === "undefined" || i === "boolean") && (A = null);
    var o = !1;
    if (A === null)
        o = !0;
    else
        switch (i) {
        case "string":
        case "number":
            o = !0;
            break;
        case "object":
            switch (A.$$typeof) {
            case hi:
            case K0:
                o = !0
            }
        }
    if (o)
        return o = A,
        n = n(o),
        A = r === "" ? "." + Ca(o, 0) : r,
        Zc(n) ? (t = "",
        A != null && (t = A.replace(qc, "$&/") + "/"),
        ho(n, e, t, "", function(l) {
            return l
        })) : n != null && (Lu(n) && (n = V0(n, t + (!n.key || o && o.key === n.key ? "" : ("" + n.key).replace(qc, "$&/") + "/") + A)),
        e.push(n)),
        1;
    if (o = 0,
    r = r === "" ? "." : r + ":",
    Zc(A))
        for (var s = 0; s < A.length; s++) {
            i = A[s];
            var a = r + Ca(i, s);
            o += ho(i, e, t, a, n)
        }
    else if (a = P0(A),
    typeof a == "function")
        for (A = a.call(A),
        s = 0; !(i = A.next()).done; )
            i = i.value,
            a = r + Ca(i, s++),
            o += ho(i, e, t, a, n);
    else if (i === "object")
        throw e = String(A),
        Error("Objects are not valid as a React child (found: " + (e === "[object Object]" ? "object with keys {" + Object.keys(A).join(", ") + "}" : e) + "). If you meant to render a collection of children, use an array instead.");
    return o
}
function Ii(A, e, t) {
    if (A == null)
        return A;
    var r = []
      , n = 0;
    return ho(A, r, "", "", function(i) {
        return e.call(t, i, n++)
    }),
    r
}
function X0(A) {
    if (A._status === -1) {
        var e = A._result;
        e = e(),
        e.then(function(t) {
            (A._status === 0 || A._status === -1) && (A._status = 1,
            A._result = t)
        }, function(t) {
            (A._status === 0 || A._status === -1) && (A._status = 2,
            A._result = t)
        }),
        A._status === -1 && (A._status = 0,
        A._result = e)
    }
    if (A._status === 1)
        return A._result.default;
    throw A._result
}
var XA = {
    current: null
}
  , wo = {
    transition: null
}
  , z0 = {
    ReactCurrentDispatcher: XA,
    ReactCurrentBatchConfig: wo,
    ReactCurrentOwner: Su
};
P.Children = {
    map: Ii,
    forEach: function(A, e, t) {
        Ii(A, function() {
            e.apply(this, arguments)
        }, t)
    },
    count: function(A) {
        var e = 0;
        return Ii(A, function() {
            e++
        }),
        e
    },
    toArray: function(A) {
        return Ii(A, function(e) {
            return e
        }) || []
    },
    only: function(A) {
        if (!Lu(A))
            throw Error("React.Children.only expected to receive a single React element child.");
        return A
    }
};
P.Component = rn;
P.Fragment = T0;
P.Profiler = D0;
P.PureComponent = Iu;
P.StrictMode = k0;
P.Suspense = b0;
P.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = z0;
P.cloneElement = function(A, e, t) {
    if (A == null)
        throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + A + ".");
    var r = kd({}, A.props)
      , n = A.key
      , i = A.ref
      , o = A._owner;
    if (e != null) {
        if (e.ref !== void 0 && (i = e.ref,
        o = Su.current),
        e.key !== void 0 && (n = "" + e.key),
        A.type && A.type.defaultProps)
            var s = A.type.defaultProps;
        for (a in e)
            Md.call(e, a) && !Rd.hasOwnProperty(a) && (r[a] = e[a] === void 0 && s !== void 0 ? s[a] : e[a])
    }
    var a = arguments.length - 2;
    if (a === 1)
        r.children = t;
    else if (1 < a) {
        s = Array(a);
        for (var l = 0; l < a; l++)
            s[l] = arguments[l + 2];
        r.children = s
    }
    return {
        $$typeof: hi,
        type: A.type,
        key: n,
        ref: i,
        props: r,
        _owner: o
    }
}
;
P.createContext = function(A) {
    return A = {
        $$typeof: M0,
        _currentValue: A,
        _currentValue2: A,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null
    },
    A.Provider = {
        $$typeof: O0,
        _context: A
    },
    A.Consumer = A
}
;
P.createElement = bd;
P.createFactory = function(A) {
    var e = bd.bind(null, A);
    return e.type = A,
    e
}
;
P.createRef = function() {
    return {
        current: null
    }
}
;
P.forwardRef = function(A) {
    return {
        $$typeof: R0,
        render: A
    }
}
;
P.isValidElement = Lu;
P.lazy = function(A) {
    return {
        $$typeof: _0,
        _payload: {
            _status: -1,
            _result: A
        },
        _init: X0
    }
}
;
P.memo = function(A, e) {
    return {
        $$typeof: N0,
        type: A,
        compare: e === void 0 ? null : e
    }
}
;
P.startTransition = function(A) {
    var e = wo.transition;
    wo.transition = {};
    try {
        A()
    } finally {
        wo.transition = e
    }
}
;
P.unstable_act = function() {
    throw Error("act(...) is not supported in production builds of React.")
}
;
P.useCallback = function(A, e) {
    return XA.current.useCallback(A, e)
}
;
P.useContext = function(A) {
    return XA.current.useContext(A)
}
;
P.useDebugValue = function() {}
;
P.useDeferredValue = function(A) {
    return XA.current.useDeferredValue(A)
}
;
P.useEffect = function(A, e) {
    return XA.current.useEffect(A, e)
}
;
P.useId = function() {
    return XA.current.useId()
}
;
P.useImperativeHandle = function(A, e, t) {
    return XA.current.useImperativeHandle(A, e, t)
}
;
P.useInsertionEffect = function(A, e) {
    return XA.current.useInsertionEffect(A, e)
}
;
P.useLayoutEffect = function(A, e) {
    return XA.current.useLayoutEffect(A, e)
}
;
P.useMemo = function(A, e) {
    return XA.current.useMemo(A, e)
}
;
P.useReducer = function(A, e, t) {
    return XA.current.useReducer(A, e, t)
}
;
P.useRef = function(A) {
    return XA.current.useRef(A)
}
;
P.useState = function(A) {
    return XA.current.useState(A)
}
;
P.useSyncExternalStore = function(A, e, t) {
    return XA.current.useSyncExternalStore(A, e, t)
}
;
P.useTransition = function() {
    return XA.current.useTransition()
}
;
P.version = "18.2.0";
Kd.exports = P;
var T = Kd.exports;
const Xt = L0(T)
  , Af = S0({
    __proto__: null,
    default: Xt
}, [T]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var W0 = T
  , J0 = Symbol.for("react.element")
  , $0 = Symbol.for("react.fragment")
  , Y0 = Object.prototype.hasOwnProperty
  , j0 = W0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner
  , Z0 = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function Nd(A, e, t) {
    var r, n = {}, i = null, o = null;
    t !== void 0 && (i = "" + t),
    e.key !== void 0 && (i = "" + e.key),
    e.ref !== void 0 && (o = e.ref);
    for (r in e)
        Y0.call(e, r) && !Z0.hasOwnProperty(r) && (n[r] = e[r]);
    if (A && A.defaultProps)
        for (r in e = A.defaultProps,
        e)
            n[r] === void 0 && (n[r] = e[r]);
    return {
        $$typeof: J0,
        type: A,
        key: i,
        ref: o,
        props: n,
        _owner: j0.current
    }
}
Qs.Fragment = $0;
Qs.jsx = Nd;
Qs.jsxs = Nd;
Ld.exports = Qs;
var S = Ld.exports
  , Bl = {}
  , _d = {
    exports: {}
}
  , ue = {}
  , Pd = {
    exports: {}
}
  , Vd = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(A) {
    function e(I, D) {
        var O = I.length;
        I.push(D);
        A: for (; 0 < O; ) {
            var Y = O - 1 >>> 1
              , tA = I[Y];
            if (0 < n(tA, D))
                I[Y] = D,
                I[O] = tA,
                O = Y;
            else
                break A
        }
    }
    function t(I) {
        return I.length === 0 ? null : I[0]
    }
    function r(I) {
        if (I.length === 0)
            return null;
        var D = I[0]
          , O = I.pop();
        if (O !== D) {
            I[0] = O;
            A: for (var Y = 0, tA = I.length, de = tA >>> 1; Y < de; ) {
                var FA = 2 * (Y + 1) - 1
                  , ge = I[FA]
                  , EA = FA + 1
                  , pe = I[EA];
                if (0 > n(ge, O))
                    EA < tA && 0 > n(pe, ge) ? (I[Y] = pe,
                    I[EA] = O,
                    Y = EA) : (I[Y] = ge,
                    I[FA] = O,
                    Y = FA);
                else if (EA < tA && 0 > n(pe, O))
                    I[Y] = pe,
                    I[EA] = O,
                    Y = EA;
                else
                    break A
            }
        }
        return D
    }
    function n(I, D) {
        var O = I.sortIndex - D.sortIndex;
        return O !== 0 ? O : I.id - D.id
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
        var i = performance;
        A.unstable_now = function() {
            return i.now()
        }
    } else {
        var o = Date
          , s = o.now();
        A.unstable_now = function() {
            return o.now() - s
        }
    }
    var a = []
      , l = []
      , u = 1
      , c = null
      , f = 3
      , w = !1
      , p = !1
      , g = !1
      , v = typeof setTimeout == "function" ? setTimeout : null
      , d = typeof clearTimeout == "function" ? clearTimeout : null
      , B = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function h(I) {
        for (var D = t(l); D !== null; ) {
            if (D.callback === null)
                r(l);
            else if (D.startTime <= I)
                r(l),
                D.sortIndex = D.expirationTime,
                e(a, D);
            else
                break;
            D = t(l)
        }
    }
    function Q(I) {
        if (g = !1,
        h(I),
        !p)
            if (t(a) !== null)
                p = !0,
                j(U);
            else {
                var D = t(l);
                D !== null && hA(Q, D.startTime - I)
            }
    }
    function U(I, D) {
        p = !1,
        g && (g = !1,
        d(y),
        y = -1),
        w = !0;
        var O = f;
        try {
            for (h(D),
            c = t(a); c !== null && (!(c.expirationTime > D) || I && !R()); ) {
                var Y = c.callback;
                if (typeof Y == "function") {
                    c.callback = null,
                    f = c.priorityLevel;
                    var tA = Y(c.expirationTime <= D);
                    D = A.unstable_now(),
                    typeof tA == "function" ? c.callback = tA : c === t(a) && r(a),
                    h(D)
                } else
                    r(a);
                c = t(a)
            }
            if (c !== null)
                var de = !0;
            else {
                var FA = t(l);
                FA !== null && hA(Q, FA.startTime - D),
                de = !1
            }
            return de
        } finally {
            c = null,
            f = O,
            w = !1
        }
    }
    var C = !1
      , F = null
      , y = -1
      , H = 5
      , m = -1;
    function R() {
        return !(A.unstable_now() - m < H)
    }
    function N() {
        if (F !== null) {
            var I = A.unstable_now();
            m = I;
            var D = !0;
            try {
                D = F(!0, I)
            } finally {
                D ? M() : (C = !1,
                F = null)
            }
        } else
            C = !1
    }
    var M;
    if (typeof B == "function")
        M = function() {
            B(N)
        }
        ;
    else if (typeof MessageChannel < "u") {
        var V = new MessageChannel
          , UA = V.port2;
        V.port1.onmessage = N,
        M = function() {
            UA.postMessage(null)
        }
    } else
        M = function() {
            v(N, 0)
        }
        ;
    function j(I) {
        F = I,
        C || (C = !0,
        M())
    }
    function hA(I, D) {
        y = v(function() {
            I(A.unstable_now())
        }, D)
    }
    A.unstable_IdlePriority = 5,
    A.unstable_ImmediatePriority = 1,
    A.unstable_LowPriority = 4,
    A.unstable_NormalPriority = 3,
    A.unstable_Profiling = null,
    A.unstable_UserBlockingPriority = 2,
    A.unstable_cancelCallback = function(I) {
        I.callback = null
    }
    ,
    A.unstable_continueExecution = function() {
        p || w || (p = !0,
        j(U))
    }
    ,
    A.unstable_forceFrameRate = function(I) {
        0 > I || 125 < I ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : H = 0 < I ? Math.floor(1e3 / I) : 5
    }
    ,
    A.unstable_getCurrentPriorityLevel = function() {
        return f
    }
    ,
    A.unstable_getFirstCallbackNode = function() {
        return t(a)
    }
    ,
    A.unstable_next = function(I) {
        switch (f) {
        case 1:
        case 2:
        case 3:
            var D = 3;
            break;
        default:
            D = f
        }
        var O = f;
        f = D;
        try {
            return I()
        } finally {
            f = O
        }
    }
    ,
    A.unstable_pauseExecution = function() {}
    ,
    A.unstable_requestPaint = function() {}
    ,
    A.unstable_runWithPriority = function(I, D) {
        switch (I) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
            break;
        default:
            I = 3
        }
        var O = f;
        f = I;
        try {
            return D()
        } finally {
            f = O
        }
    }
    ,
    A.unstable_scheduleCallback = function(I, D, O) {
        var Y = A.unstable_now();
        switch (typeof O == "object" && O !== null ? (O = O.delay,
        O = typeof O == "number" && 0 < O ? Y + O : Y) : O = Y,
        I) {
        case 1:
            var tA = -1;
            break;
        case 2:
            tA = 250;
            break;
        case 5:
            tA = 1073741823;
            break;
        case 4:
            tA = 1e4;
            break;
        default:
            tA = 5e3
        }
        return tA = O + tA,
        I = {
            id: u++,
            callback: D,
            priorityLevel: I,
            startTime: O,
            expirationTime: tA,
            sortIndex: -1
        },
        O > Y ? (I.sortIndex = O,
        e(l, I),
        t(a) === null && I === t(l) && (g ? (d(y),
        y = -1) : g = !0,
        hA(Q, O - Y))) : (I.sortIndex = tA,
        e(a, I),
        p || w || (p = !0,
        j(U))),
        I
    }
    ,
    A.unstable_shouldYield = R,
    A.unstable_wrapCallback = function(I) {
        var D = f;
        return function() {
            var O = f;
            f = D;
            try {
                return I.apply(this, arguments)
            } finally {
                f = O
            }
        }
    }
}
)(Vd);
Pd.exports = Vd;
var q0 = Pd.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Gd = T
  , le = q0;
function E(A) {
    for (var e = "https://reactjs.org/docs/error-decoder.html?invariant=" + A, t = 1; t < arguments.length; t++)
        e += "&args[]=" + encodeURIComponent(arguments[t]);
    return "Minified React error #" + A + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var Xd = new Set
  , Wn = {};
function ar(A, e) {
    Jr(A, e),
    Jr(A + "Capture", e)
}
function Jr(A, e) {
    for (Wn[A] = e,
    A = 0; A < e.length; A++)
        Xd.add(e[A])
}
var ot = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
  , dl = Object.prototype.hasOwnProperty
  , Aw = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/
  , ef = {}
  , tf = {};
function ew(A) {
    return dl.call(tf, A) ? !0 : dl.call(ef, A) ? !1 : Aw.test(A) ? tf[A] = !0 : (ef[A] = !0,
    !1)
}
function tw(A, e, t, r) {
    if (t !== null && t.type === 0)
        return !1;
    switch (typeof e) {
    case "function":
    case "symbol":
        return !0;
    case "boolean":
        return r ? !1 : t !== null ? !t.acceptsBooleans : (A = A.toLowerCase().slice(0, 5),
        A !== "data-" && A !== "aria-");
    default:
        return !1
    }
}
function rw(A, e, t, r) {
    if (e === null || typeof e > "u" || tw(A, e, t, r))
        return !0;
    if (r)
        return !1;
    if (t !== null)
        switch (t.type) {
        case 3:
            return !e;
        case 4:
            return e === !1;
        case 5:
            return isNaN(e);
        case 6:
            return isNaN(e) || 1 > e
        }
    return !1
}
function zA(A, e, t, r, n, i, o) {
    this.acceptsBooleans = e === 2 || e === 3 || e === 4,
    this.attributeName = r,
    this.attributeNamespace = n,
    this.mustUseProperty = t,
    this.propertyName = A,
    this.type = e,
    this.sanitizeURL = i,
    this.removeEmptyString = o
}
var DA = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(A) {
    DA[A] = new zA(A,0,!1,A,null,!1,!1)
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(A) {
    var e = A[0];
    DA[e] = new zA(e,1,!1,A[1],null,!1,!1)
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(A) {
    DA[A] = new zA(A,2,!1,A.toLowerCase(),null,!1,!1)
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(A) {
    DA[A] = new zA(A,2,!1,A,null,!1,!1)
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(A) {
    DA[A] = new zA(A,3,!1,A.toLowerCase(),null,!1,!1)
});
["checked", "multiple", "muted", "selected"].forEach(function(A) {
    DA[A] = new zA(A,3,!0,A,null,!1,!1)
});
["capture", "download"].forEach(function(A) {
    DA[A] = new zA(A,4,!1,A,null,!1,!1)
});
["cols", "rows", "size", "span"].forEach(function(A) {
    DA[A] = new zA(A,6,!1,A,null,!1,!1)
});
["rowSpan", "start"].forEach(function(A) {
    DA[A] = new zA(A,5,!1,A.toLowerCase(),null,!1,!1)
});
var Ku = /[\-:]([a-z])/g;
function Tu(A) {
    return A[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(A) {
    var e = A.replace(Ku, Tu);
    DA[e] = new zA(e,1,!1,A,null,!1,!1)
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(A) {
    var e = A.replace(Ku, Tu);
    DA[e] = new zA(e,1,!1,A,"http://www.w3.org/1999/xlink",!1,!1)
});
["xml:base", "xml:lang", "xml:space"].forEach(function(A) {
    var e = A.replace(Ku, Tu);
    DA[e] = new zA(e,1,!1,A,"http://www.w3.org/XML/1998/namespace",!1,!1)
});
["tabIndex", "crossOrigin"].forEach(function(A) {
    DA[A] = new zA(A,1,!1,A.toLowerCase(),null,!1,!1)
});
DA.xlinkHref = new zA("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);
["src", "href", "action", "formAction"].forEach(function(A) {
    DA[A] = new zA(A,1,!1,A.toLowerCase(),null,!0,!0)
});
function ku(A, e, t, r) {
    var n = DA.hasOwnProperty(e) ? DA[e] : null;
    (n !== null ? n.type !== 0 : r || !(2 < e.length) || e[0] !== "o" && e[0] !== "O" || e[1] !== "n" && e[1] !== "N") && (rw(e, t, n, r) && (t = null),
    r || n === null ? ew(e) && (t === null ? A.removeAttribute(e) : A.setAttribute(e, "" + t)) : n.mustUseProperty ? A[n.propertyName] = t === null ? n.type === 3 ? !1 : "" : t : (e = n.attributeName,
    r = n.attributeNamespace,
    t === null ? A.removeAttribute(e) : (n = n.type,
    t = n === 3 || n === 4 && t === !0 ? "" : "" + t,
    r ? A.setAttributeNS(r, e, t) : A.setAttribute(e, t))))
}
var ct = Gd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
  , xi = Symbol.for("react.element")
  , yr = Symbol.for("react.portal")
  , Er = Symbol.for("react.fragment")
  , Du = Symbol.for("react.strict_mode")
  , gl = Symbol.for("react.profiler")
  , zd = Symbol.for("react.provider")
  , Wd = Symbol.for("react.context")
  , Ou = Symbol.for("react.forward_ref")
  , pl = Symbol.for("react.suspense")
  , hl = Symbol.for("react.suspense_list")
  , Mu = Symbol.for("react.memo")
  , gt = Symbol.for("react.lazy")
  , Jd = Symbol.for("react.offscreen")
  , rf = Symbol.iterator;
function ln(A) {
    return A === null || typeof A != "object" ? null : (A = rf && A[rf] || A["@@iterator"],
    typeof A == "function" ? A : null)
}
var aA = Object.assign, Ua;
function mn(A) {
    if (Ua === void 0)
        try {
            throw Error()
        } catch (t) {
            var e = t.stack.trim().match(/\n( *(at )?)/);
            Ua = e && e[1] || ""
        }
    return `
` + Ua + A
}
var Fa = !1;
function ma(A, e) {
    if (!A || Fa)
        return "";
    Fa = !0;
    var t = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
        if (e)
            if (e = function() {
                throw Error()
            }
            ,
            Object.defineProperty(e.prototype, "props", {
                set: function() {
                    throw Error()
                }
            }),
            typeof Reflect == "object" && Reflect.construct) {
                try {
                    Reflect.construct(e, [])
                } catch (l) {
                    var r = l
                }
                Reflect.construct(A, [], e)
            } else {
                try {
                    e.call()
                } catch (l) {
                    r = l
                }
                A.call(e.prototype)
            }
        else {
            try {
                throw Error()
            } catch (l) {
                r = l
            }
            A()
        }
    } catch (l) {
        if (l && r && typeof l.stack == "string") {
            for (var n = l.stack.split(`
`), i = r.stack.split(`
`), o = n.length - 1, s = i.length - 1; 1 <= o && 0 <= s && n[o] !== i[s]; )
                s--;
            for (; 1 <= o && 0 <= s; o--,
            s--)
                if (n[o] !== i[s]) {
                    if (o !== 1 || s !== 1)
                        do
                            if (o--,
                            s--,
                            0 > s || n[o] !== i[s]) {
                                var a = `
` + n[o].replace(" at new ", " at ");
                                return A.displayName && a.includes("<anonymous>") && (a = a.replace("<anonymous>", A.displayName)),
                                a
                            }
                        while (1 <= o && 0 <= s);
                    break
                }
        }
    } finally {
        Fa = !1,
        Error.prepareStackTrace = t
    }
    return (A = A ? A.displayName || A.name : "") ? mn(A) : ""
}
function nw(A) {
    switch (A.tag) {
    case 5:
        return mn(A.type);
    case 16:
        return mn("Lazy");
    case 13:
        return mn("Suspense");
    case 19:
        return mn("SuspenseList");
    case 0:
    case 2:
    case 15:
        return A = ma(A.type, !1),
        A;
    case 11:
        return A = ma(A.type.render, !1),
        A;
    case 1:
        return A = ma(A.type, !0),
        A;
    default:
        return ""
    }
}
function wl(A) {
    if (A == null)
        return null;
    if (typeof A == "function")
        return A.displayName || A.name || null;
    if (typeof A == "string")
        return A;
    switch (A) {
    case Er:
        return "Fragment";
    case yr:
        return "Portal";
    case gl:
        return "Profiler";
    case Du:
        return "StrictMode";
    case pl:
        return "Suspense";
    case hl:
        return "SuspenseList"
    }
    if (typeof A == "object")
        switch (A.$$typeof) {
        case Wd:
            return (A.displayName || "Context") + ".Consumer";
        case zd:
            return (A._context.displayName || "Context") + ".Provider";
        case Ou:
            var e = A.render;
            return A = A.displayName,
            A || (A = e.displayName || e.name || "",
            A = A !== "" ? "ForwardRef(" + A + ")" : "ForwardRef"),
            A;
        case Mu:
            return e = A.displayName || null,
            e !== null ? e : wl(A.type) || "Memo";
        case gt:
            e = A._payload,
            A = A._init;
            try {
                return wl(A(e))
            } catch {}
        }
    return null
}
function iw(A) {
    var e = A.type;
    switch (A.tag) {
    case 24:
        return "Cache";
    case 9:
        return (e.displayName || "Context") + ".Consumer";
    case 10:
        return (e._context.displayName || "Context") + ".Provider";
    case 18:
        return "DehydratedFragment";
    case 11:
        return A = e.render,
        A = A.displayName || A.name || "",
        e.displayName || (A !== "" ? "ForwardRef(" + A + ")" : "ForwardRef");
    case 7:
        return "Fragment";
    case 5:
        return e;
    case 4:
        return "Portal";
    case 3:
        return "Root";
    case 6:
        return "Text";
    case 16:
        return wl(e);
    case 8:
        return e === Du ? "StrictMode" : "Mode";
    case 22:
        return "Offscreen";
    case 12:
        return "Profiler";
    case 21:
        return "Scope";
    case 13:
        return "Suspense";
    case 19:
        return "SuspenseList";
    case 25:
        return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
        if (typeof e == "function")
            return e.displayName || e.name || null;
        if (typeof e == "string")
            return e
    }
    return null
}
function Dt(A) {
    switch (typeof A) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
        return A;
    case "object":
        return A;
    default:
        return ""
    }
}
function $d(A) {
    var e = A.type;
    return (A = A.nodeName) && A.toLowerCase() === "input" && (e === "checkbox" || e === "radio")
}
function ow(A) {
    var e = $d(A) ? "checked" : "value"
      , t = Object.getOwnPropertyDescriptor(A.constructor.prototype, e)
      , r = "" + A[e];
    if (!A.hasOwnProperty(e) && typeof t < "u" && typeof t.get == "function" && typeof t.set == "function") {
        var n = t.get
          , i = t.set;
        return Object.defineProperty(A, e, {
            configurable: !0,
            get: function() {
                return n.call(this)
            },
            set: function(o) {
                r = "" + o,
                i.call(this, o)
            }
        }),
        Object.defineProperty(A, e, {
            enumerable: t.enumerable
        }),
        {
            getValue: function() {
                return r
            },
            setValue: function(o) {
                r = "" + o
            },
            stopTracking: function() {
                A._valueTracker = null,
                delete A[e]
            }
        }
    }
}
function Si(A) {
    A._valueTracker || (A._valueTracker = ow(A))
}
function Yd(A) {
    if (!A)
        return !1;
    var e = A._valueTracker;
    if (!e)
        return !0;
    var t = e.getValue()
      , r = "";
    return A && (r = $d(A) ? A.checked ? "true" : "false" : A.value),
    A = r,
    A !== t ? (e.setValue(A),
    !0) : !1
}
function Mo(A) {
    if (A = A || (typeof document < "u" ? document : void 0),
    typeof A > "u")
        return null;
    try {
        return A.activeElement || A.body
    } catch {
        return A.body
    }
}
function Ql(A, e) {
    var t = e.checked;
    return aA({}, e, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: t ?? A._wrapperState.initialChecked
    })
}
function nf(A, e) {
    var t = e.defaultValue == null ? "" : e.defaultValue
      , r = e.checked != null ? e.checked : e.defaultChecked;
    t = Dt(e.value != null ? e.value : t),
    A._wrapperState = {
        initialChecked: r,
        initialValue: t,
        controlled: e.type === "checkbox" || e.type === "radio" ? e.checked != null : e.value != null
    }
}
function jd(A, e) {
    e = e.checked,
    e != null && ku(A, "checked", e, !1)
}
function Cl(A, e) {
    jd(A, e);
    var t = Dt(e.value)
      , r = e.type;
    if (t != null)
        r === "number" ? (t === 0 && A.value === "" || A.value != t) && (A.value = "" + t) : A.value !== "" + t && (A.value = "" + t);
    else if (r === "submit" || r === "reset") {
        A.removeAttribute("value");
        return
    }
    e.hasOwnProperty("value") ? Ul(A, e.type, t) : e.hasOwnProperty("defaultValue") && Ul(A, e.type, Dt(e.defaultValue)),
    e.checked == null && e.defaultChecked != null && (A.defaultChecked = !!e.defaultChecked)
}
function of(A, e, t) {
    if (e.hasOwnProperty("value") || e.hasOwnProperty("defaultValue")) {
        var r = e.type;
        if (!(r !== "submit" && r !== "reset" || e.value !== void 0 && e.value !== null))
            return;
        e = "" + A._wrapperState.initialValue,
        t || e === A.value || (A.value = e),
        A.defaultValue = e
    }
    t = A.name,
    t !== "" && (A.name = ""),
    A.defaultChecked = !!A._wrapperState.initialChecked,
    t !== "" && (A.name = t)
}
function Ul(A, e, t) {
    (e !== "number" || Mo(A.ownerDocument) !== A) && (t == null ? A.defaultValue = "" + A._wrapperState.initialValue : A.defaultValue !== "" + t && (A.defaultValue = "" + t))
}
var vn = Array.isArray;
function Rr(A, e, t, r) {
    if (A = A.options,
    e) {
        e = {};
        for (var n = 0; n < t.length; n++)
            e["$" + t[n]] = !0;
        for (t = 0; t < A.length; t++)
            n = e.hasOwnProperty("$" + A[t].value),
            A[t].selected !== n && (A[t].selected = n),
            n && r && (A[t].defaultSelected = !0)
    } else {
        for (t = "" + Dt(t),
        e = null,
        n = 0; n < A.length; n++) {
            if (A[n].value === t) {
                A[n].selected = !0,
                r && (A[n].defaultSelected = !0);
                return
            }
            e !== null || A[n].disabled || (e = A[n])
        }
        e !== null && (e.selected = !0)
    }
}
function Fl(A, e) {
    if (e.dangerouslySetInnerHTML != null)
        throw Error(E(91));
    return aA({}, e, {
        value: void 0,
        defaultValue: void 0,
        children: "" + A._wrapperState.initialValue
    })
}
function sf(A, e) {
    var t = e.value;
    if (t == null) {
        if (t = e.children,
        e = e.defaultValue,
        t != null) {
            if (e != null)
                throw Error(E(92));
            if (vn(t)) {
                if (1 < t.length)
                    throw Error(E(93));
                t = t[0]
            }
            e = t
        }
        e == null && (e = ""),
        t = e
    }
    A._wrapperState = {
        initialValue: Dt(t)
    }
}
function Zd(A, e) {
    var t = Dt(e.value)
      , r = Dt(e.defaultValue);
    t != null && (t = "" + t,
    t !== A.value && (A.value = t),
    e.defaultValue == null && A.defaultValue !== t && (A.defaultValue = t)),
    r != null && (A.defaultValue = "" + r)
}
function af(A) {
    var e = A.textContent;
    e === A._wrapperState.initialValue && e !== "" && e !== null && (A.value = e)
}
function qd(A) {
    switch (A) {
    case "svg":
        return "http://www.w3.org/2000/svg";
    case "math":
        return "http://www.w3.org/1998/Math/MathML";
    default:
        return "http://www.w3.org/1999/xhtml"
    }
}
function ml(A, e) {
    return A == null || A === "http://www.w3.org/1999/xhtml" ? qd(e) : A === "http://www.w3.org/2000/svg" && e === "foreignObject" ? "http://www.w3.org/1999/xhtml" : A
}
var Li, Ag = function(A) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(e, t, r, n) {
        MSApp.execUnsafeLocalFunction(function() {
            return A(e, t, r, n)
        })
    }
    : A
}(function(A, e) {
    if (A.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML"in A)
        A.innerHTML = e;
    else {
        for (Li = Li || document.createElement("div"),
        Li.innerHTML = "<svg>" + e.valueOf().toString() + "</svg>",
        e = Li.firstChild; A.firstChild; )
            A.removeChild(A.firstChild);
        for (; e.firstChild; )
            A.appendChild(e.firstChild)
    }
});
function Jn(A, e) {
    if (e) {
        var t = A.firstChild;
        if (t && t === A.lastChild && t.nodeType === 3) {
            t.nodeValue = e;
            return
        }
    }
    A.textContent = e
}
var kn = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
}
  , sw = ["Webkit", "ms", "Moz", "O"];
Object.keys(kn).forEach(function(A) {
    sw.forEach(function(e) {
        e = e + A.charAt(0).toUpperCase() + A.substring(1),
        kn[e] = kn[A]
    })
});
function eg(A, e, t) {
    return e == null || typeof e == "boolean" || e === "" ? "" : t || typeof e != "number" || e === 0 || kn.hasOwnProperty(A) && kn[A] ? ("" + e).trim() : e + "px"
}
function tg(A, e) {
    A = A.style;
    for (var t in e)
        if (e.hasOwnProperty(t)) {
            var r = t.indexOf("--") === 0
              , n = eg(t, e[t], r);
            t === "float" && (t = "cssFloat"),
            r ? A.setProperty(t, n) : A[t] = n
        }
}
var aw = aA({
    menuitem: !0
}, {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0
});
function vl(A, e) {
    if (e) {
        if (aw[A] && (e.children != null || e.dangerouslySetInnerHTML != null))
            throw Error(E(137, A));
        if (e.dangerouslySetInnerHTML != null) {
            if (e.children != null)
                throw Error(E(60));
            if (typeof e.dangerouslySetInnerHTML != "object" || !("__html"in e.dangerouslySetInnerHTML))
                throw Error(E(61))
        }
        if (e.style != null && typeof e.style != "object")
            throw Error(E(62))
    }
}
function yl(A, e) {
    if (A.indexOf("-") === -1)
        return typeof e.is == "string";
    switch (A) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
        return !1;
    default:
        return !0
    }
}
var El = null;
function Ru(A) {
    return A = A.target || A.srcElement || window,
    A.correspondingUseElement && (A = A.correspondingUseElement),
    A.nodeType === 3 ? A.parentNode : A
}
var Hl = null
  , br = null
  , Nr = null;
function lf(A) {
    if (A = Ci(A)) {
        if (typeof Hl != "function")
            throw Error(E(280));
        var e = A.stateNode;
        e && (e = vs(e),
        Hl(A.stateNode, A.type, e))
    }
}
function rg(A) {
    br ? Nr ? Nr.push(A) : Nr = [A] : br = A
}
function ng() {
    if (br) {
        var A = br
          , e = Nr;
        if (Nr = br = null,
        lf(A),
        e)
            for (A = 0; A < e.length; A++)
                lf(e[A])
    }
}
function ig(A, e) {
    return A(e)
}
function og() {}
var va = !1;
function sg(A, e, t) {
    if (va)
        return A(e, t);
    va = !0;
    try {
        return ig(A, e, t)
    } finally {
        va = !1,
        (br !== null || Nr !== null) && (og(),
        ng())
    }
}
function $n(A, e) {
    var t = A.stateNode;
    if (t === null)
        return null;
    var r = vs(t);
    if (r === null)
        return null;
    t = r[e];
    A: switch (e) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
        (r = !r.disabled) || (A = A.type,
        r = !(A === "button" || A === "input" || A === "select" || A === "textarea")),
        A = !r;
        break A;
    default:
        A = !1
    }
    if (A)
        return null;
    if (t && typeof t != "function")
        throw Error(E(231, e, typeof t));
    return t
}
var Il = !1;
if (ot)
    try {
        var un = {};
        Object.defineProperty(un, "passive", {
            get: function() {
                Il = !0
            }
        }),
        window.addEventListener("test", un, un),
        window.removeEventListener("test", un, un)
    } catch {
        Il = !1
    }
function lw(A, e, t, r, n, i, o, s, a) {
    var l = Array.prototype.slice.call(arguments, 3);
    try {
        e.apply(t, l)
    } catch (u) {
        this.onError(u)
    }
}
var Dn = !1
  , Ro = null
  , bo = !1
  , xl = null
  , uw = {
    onError: function(A) {
        Dn = !0,
        Ro = A
    }
};
function cw(A, e, t, r, n, i, o, s, a) {
    Dn = !1,
    Ro = null,
    lw.apply(uw, arguments)
}
function fw(A, e, t, r, n, i, o, s, a) {
    if (cw.apply(this, arguments),
    Dn) {
        if (Dn) {
            var l = Ro;
            Dn = !1,
            Ro = null
        } else
            throw Error(E(198));
        bo || (bo = !0,
        xl = l)
    }
}
function lr(A) {
    var e = A
      , t = A;
    if (A.alternate)
        for (; e.return; )
            e = e.return;
    else {
        A = e;
        do
            e = A,
            e.flags & 4098 && (t = e.return),
            A = e.return;
        while (A)
    }
    return e.tag === 3 ? t : null
}
function ag(A) {
    if (A.tag === 13) {
        var e = A.memoizedState;
        if (e === null && (A = A.alternate,
        A !== null && (e = A.memoizedState)),
        e !== null)
            return e.dehydrated
    }
    return null
}
function uf(A) {
    if (lr(A) !== A)
        throw Error(E(188))
}
function Bw(A) {
    var e = A.alternate;
    if (!e) {
        if (e = lr(A),
        e === null)
            throw Error(E(188));
        return e !== A ? null : A
    }
    for (var t = A, r = e; ; ) {
        var n = t.return;
        if (n === null)
            break;
        var i = n.alternate;
        if (i === null) {
            if (r = n.return,
            r !== null) {
                t = r;
                continue
            }
            break
        }
        if (n.child === i.child) {
            for (i = n.child; i; ) {
                if (i === t)
                    return uf(n),
                    A;
                if (i === r)
                    return uf(n),
                    e;
                i = i.sibling
            }
            throw Error(E(188))
        }
        if (t.return !== r.return)
            t = n,
            r = i;
        else {
            for (var o = !1, s = n.child; s; ) {
                if (s === t) {
                    o = !0,
                    t = n,
                    r = i;
                    break
                }
                if (s === r) {
                    o = !0,
                    r = n,
                    t = i;
                    break
                }
                s = s.sibling
            }
            if (!o) {
                for (s = i.child; s; ) {
                    if (s === t) {
                        o = !0,
                        t = i,
                        r = n;
                        break
                    }
                    if (s === r) {
                        o = !0,
                        r = i,
                        t = n;
                        break
                    }
                    s = s.sibling
                }
                if (!o)
                    throw Error(E(189))
            }
        }
        if (t.alternate !== r)
            throw Error(E(190))
    }
    if (t.tag !== 3)
        throw Error(E(188));
    return t.stateNode.current === t ? A : e
}
function lg(A) {
    return A = Bw(A),
    A !== null ? ug(A) : null
}
function ug(A) {
    if (A.tag === 5 || A.tag === 6)
        return A;
    for (A = A.child; A !== null; ) {
        var e = ug(A);
        if (e !== null)
            return e;
        A = A.sibling
    }
    return null
}
var cg = le.unstable_scheduleCallback
  , cf = le.unstable_cancelCallback
  , dw = le.unstable_shouldYield
  , gw = le.unstable_requestPaint
  , gA = le.unstable_now
  , pw = le.unstable_getCurrentPriorityLevel
  , bu = le.unstable_ImmediatePriority
  , fg = le.unstable_UserBlockingPriority
  , No = le.unstable_NormalPriority
  , hw = le.unstable_LowPriority
  , Bg = le.unstable_IdlePriority
  , Cs = null
  , We = null;
function ww(A) {
    if (We && typeof We.onCommitFiberRoot == "function")
        try {
            We.onCommitFiberRoot(Cs, A, void 0, (A.current.flags & 128) === 128)
        } catch {}
}
var Oe = Math.clz32 ? Math.clz32 : Uw
  , Qw = Math.log
  , Cw = Math.LN2;
function Uw(A) {
    return A >>>= 0,
    A === 0 ? 32 : 31 - (Qw(A) / Cw | 0) | 0
}
var Ki = 64
  , Ti = 4194304;
function yn(A) {
    switch (A & -A) {
    case 1:
        return 1;
    case 2:
        return 2;
    case 4:
        return 4;
    case 8:
        return 8;
    case 16:
        return 16;
    case 32:
        return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
        return A & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
        return A & 130023424;
    case 134217728:
        return 134217728;
    case 268435456:
        return 268435456;
    case 536870912:
        return 536870912;
    case 1073741824:
        return 1073741824;
    default:
        return A
    }
}
function _o(A, e) {
    var t = A.pendingLanes;
    if (t === 0)
        return 0;
    var r = 0
      , n = A.suspendedLanes
      , i = A.pingedLanes
      , o = t & 268435455;
    if (o !== 0) {
        var s = o & ~n;
        s !== 0 ? r = yn(s) : (i &= o,
        i !== 0 && (r = yn(i)))
    } else
        o = t & ~n,
        o !== 0 ? r = yn(o) : i !== 0 && (r = yn(i));
    if (r === 0)
        return 0;
    if (e !== 0 && e !== r && !(e & n) && (n = r & -r,
    i = e & -e,
    n >= i || n === 16 && (i & 4194240) !== 0))
        return e;
    if (r & 4 && (r |= t & 16),
    e = A.entangledLanes,
    e !== 0)
        for (A = A.entanglements,
        e &= r; 0 < e; )
            t = 31 - Oe(e),
            n = 1 << t,
            r |= A[t],
            e &= ~n;
    return r
}
function Fw(A, e) {
    switch (A) {
    case 1:
    case 2:
    case 4:
        return e + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
        return e + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
        return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
        return -1;
    default:
        return -1
    }
}
function mw(A, e) {
    for (var t = A.suspendedLanes, r = A.pingedLanes, n = A.expirationTimes, i = A.pendingLanes; 0 < i; ) {
        var o = 31 - Oe(i)
          , s = 1 << o
          , a = n[o];
        a === -1 ? (!(s & t) || s & r) && (n[o] = Fw(s, e)) : a <= e && (A.expiredLanes |= s),
        i &= ~s
    }
}
function Sl(A) {
    return A = A.pendingLanes & -1073741825,
    A !== 0 ? A : A & 1073741824 ? 1073741824 : 0
}
function dg() {
    var A = Ki;
    return Ki <<= 1,
    !(Ki & 4194240) && (Ki = 64),
    A
}
function ya(A) {
    for (var e = [], t = 0; 31 > t; t++)
        e.push(A);
    return e
}
function wi(A, e, t) {
    A.pendingLanes |= e,
    e !== 536870912 && (A.suspendedLanes = 0,
    A.pingedLanes = 0),
    A = A.eventTimes,
    e = 31 - Oe(e),
    A[e] = t
}
function vw(A, e) {
    var t = A.pendingLanes & ~e;
    A.pendingLanes = e,
    A.suspendedLanes = 0,
    A.pingedLanes = 0,
    A.expiredLanes &= e,
    A.mutableReadLanes &= e,
    A.entangledLanes &= e,
    e = A.entanglements;
    var r = A.eventTimes;
    for (A = A.expirationTimes; 0 < t; ) {
        var n = 31 - Oe(t)
          , i = 1 << n;
        e[n] = 0,
        r[n] = -1,
        A[n] = -1,
        t &= ~i
    }
}
function Nu(A, e) {
    var t = A.entangledLanes |= e;
    for (A = A.entanglements; t; ) {
        var r = 31 - Oe(t)
          , n = 1 << r;
        n & e | A[r] & e && (A[r] |= e),
        t &= ~n
    }
}
var J = 0;
function gg(A) {
    return A &= -A,
    1 < A ? 4 < A ? A & 268435455 ? 16 : 536870912 : 4 : 1
}
var pg, _u, hg, wg, Qg, Ll = !1, ki = [], Et = null, Ht = null, It = null, Yn = new Map, jn = new Map, wt = [], yw = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function ff(A, e) {
    switch (A) {
    case "focusin":
    case "focusout":
        Et = null;
        break;
    case "dragenter":
    case "dragleave":
        Ht = null;
        break;
    case "mouseover":
    case "mouseout":
        It = null;
        break;
    case "pointerover":
    case "pointerout":
        Yn.delete(e.pointerId);
        break;
    case "gotpointercapture":
    case "lostpointercapture":
        jn.delete(e.pointerId)
    }
}
function cn(A, e, t, r, n, i) {
    return A === null || A.nativeEvent !== i ? (A = {
        blockedOn: e,
        domEventName: t,
        eventSystemFlags: r,
        nativeEvent: i,
        targetContainers: [n]
    },
    e !== null && (e = Ci(e),
    e !== null && _u(e)),
    A) : (A.eventSystemFlags |= r,
    e = A.targetContainers,
    n !== null && e.indexOf(n) === -1 && e.push(n),
    A)
}
function Ew(A, e, t, r, n) {
    switch (e) {
    case "focusin":
        return Et = cn(Et, A, e, t, r, n),
        !0;
    case "dragenter":
        return Ht = cn(Ht, A, e, t, r, n),
        !0;
    case "mouseover":
        return It = cn(It, A, e, t, r, n),
        !0;
    case "pointerover":
        var i = n.pointerId;
        return Yn.set(i, cn(Yn.get(i) || null, A, e, t, r, n)),
        !0;
    case "gotpointercapture":
        return i = n.pointerId,
        jn.set(i, cn(jn.get(i) || null, A, e, t, r, n)),
        !0
    }
    return !1
}
function Cg(A) {
    var e = zt(A.target);
    if (e !== null) {
        var t = lr(e);
        if (t !== null) {
            if (e = t.tag,
            e === 13) {
                if (e = ag(t),
                e !== null) {
                    A.blockedOn = e,
                    Qg(A.priority, function() {
                        hg(t)
                    });
                    return
                }
            } else if (e === 3 && t.stateNode.current.memoizedState.isDehydrated) {
                A.blockedOn = t.tag === 3 ? t.stateNode.containerInfo : null;
                return
            }
        }
    }
    A.blockedOn = null
}
function Qo(A) {
    if (A.blockedOn !== null)
        return !1;
    for (var e = A.targetContainers; 0 < e.length; ) {
        var t = Kl(A.domEventName, A.eventSystemFlags, e[0], A.nativeEvent);
        if (t === null) {
            t = A.nativeEvent;
            var r = new t.constructor(t.type,t);
            El = r,
            t.target.dispatchEvent(r),
            El = null
        } else
            return e = Ci(t),
            e !== null && _u(e),
            A.blockedOn = t,
            !1;
        e.shift()
    }
    return !0
}
function Bf(A, e, t) {
    Qo(A) && t.delete(e)
}
function Hw() {
    Ll = !1,
    Et !== null && Qo(Et) && (Et = null),
    Ht !== null && Qo(Ht) && (Ht = null),
    It !== null && Qo(It) && (It = null),
    Yn.forEach(Bf),
    jn.forEach(Bf)
}
function fn(A, e) {
    A.blockedOn === e && (A.blockedOn = null,
    Ll || (Ll = !0,
    le.unstable_scheduleCallback(le.unstable_NormalPriority, Hw)))
}
function Zn(A) {
    function e(n) {
        return fn(n, A)
    }
    if (0 < ki.length) {
        fn(ki[0], A);
        for (var t = 1; t < ki.length; t++) {
            var r = ki[t];
            r.blockedOn === A && (r.blockedOn = null)
        }
    }
    for (Et !== null && fn(Et, A),
    Ht !== null && fn(Ht, A),
    It !== null && fn(It, A),
    Yn.forEach(e),
    jn.forEach(e),
    t = 0; t < wt.length; t++)
        r = wt[t],
        r.blockedOn === A && (r.blockedOn = null);
    for (; 0 < wt.length && (t = wt[0],
    t.blockedOn === null); )
        Cg(t),
        t.blockedOn === null && wt.shift()
}
var _r = ct.ReactCurrentBatchConfig
  , Po = !0;
function Iw(A, e, t, r) {
    var n = J
      , i = _r.transition;
    _r.transition = null;
    try {
        J = 1,
        Pu(A, e, t, r)
    } finally {
        J = n,
        _r.transition = i
    }
}
function xw(A, e, t, r) {
    var n = J
      , i = _r.transition;
    _r.transition = null;
    try {
        J = 4,
        Pu(A, e, t, r)
    } finally {
        J = n,
        _r.transition = i
    }
}
function Pu(A, e, t, r) {
    if (Po) {
        var n = Kl(A, e, t, r);
        if (n === null)
            Da(A, e, r, Vo, t),
            ff(A, r);
        else if (Ew(n, A, e, t, r))
            r.stopPropagation();
        else if (ff(A, r),
        e & 4 && -1 < yw.indexOf(A)) {
            for (; n !== null; ) {
                var i = Ci(n);
                if (i !== null && pg(i),
                i = Kl(A, e, t, r),
                i === null && Da(A, e, r, Vo, t),
                i === n)
                    break;
                n = i
            }
            n !== null && r.stopPropagation()
        } else
            Da(A, e, r, null, t)
    }
}
var Vo = null;
function Kl(A, e, t, r) {
    if (Vo = null,
    A = Ru(r),
    A = zt(A),
    A !== null)
        if (e = lr(A),
        e === null)
            A = null;
        else if (t = e.tag,
        t === 13) {
            if (A = ag(e),
            A !== null)
                return A;
            A = null
        } else if (t === 3) {
            if (e.stateNode.current.memoizedState.isDehydrated)
                return e.tag === 3 ? e.stateNode.containerInfo : null;
            A = null
        } else
            e !== A && (A = null);
    return Vo = A,
    null
}
function Ug(A) {
    switch (A) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
        return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
        return 4;
    case "message":
        switch (pw()) {
        case bu:
            return 1;
        case fg:
            return 4;
        case No:
        case hw:
            return 16;
        case Bg:
            return 536870912;
        default:
            return 16
        }
    default:
        return 16
    }
}
var Ut = null
  , Vu = null
  , Co = null;
function Fg() {
    if (Co)
        return Co;
    var A, e = Vu, t = e.length, r, n = "value"in Ut ? Ut.value : Ut.textContent, i = n.length;
    for (A = 0; A < t && e[A] === n[A]; A++)
        ;
    var o = t - A;
    for (r = 1; r <= o && e[t - r] === n[i - r]; r++)
        ;
    return Co = n.slice(A, 1 < r ? 1 - r : void 0)
}
function Uo(A) {
    var e = A.keyCode;
    return "charCode"in A ? (A = A.charCode,
    A === 0 && e === 13 && (A = 13)) : A = e,
    A === 10 && (A = 13),
    32 <= A || A === 13 ? A : 0
}
function Di() {
    return !0
}
function df() {
    return !1
}
function ce(A) {
    function e(t, r, n, i, o) {
        this._reactName = t,
        this._targetInst = n,
        this.type = r,
        this.nativeEvent = i,
        this.target = o,
        this.currentTarget = null;
        for (var s in A)
            A.hasOwnProperty(s) && (t = A[s],
            this[s] = t ? t(i) : i[s]);
        return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? Di : df,
        this.isPropagationStopped = df,
        this
    }
    return aA(e.prototype, {
        preventDefault: function() {
            this.defaultPrevented = !0;
            var t = this.nativeEvent;
            t && (t.preventDefault ? t.preventDefault() : typeof t.returnValue != "unknown" && (t.returnValue = !1),
            this.isDefaultPrevented = Di)
        },
        stopPropagation: function() {
            var t = this.nativeEvent;
            t && (t.stopPropagation ? t.stopPropagation() : typeof t.cancelBubble != "unknown" && (t.cancelBubble = !0),
            this.isPropagationStopped = Di)
        },
        persist: function() {},
        isPersistent: Di
    }),
    e
}
var nn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(A) {
        return A.timeStamp || Date.now()
    },
    defaultPrevented: 0,
    isTrusted: 0
}, Gu = ce(nn), Qi = aA({}, nn, {
    view: 0,
    detail: 0
}), Sw = ce(Qi), Ea, Ha, Bn, Us = aA({}, Qi, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Xu,
    button: 0,
    buttons: 0,
    relatedTarget: function(A) {
        return A.relatedTarget === void 0 ? A.fromElement === A.srcElement ? A.toElement : A.fromElement : A.relatedTarget
    },
    movementX: function(A) {
        return "movementX"in A ? A.movementX : (A !== Bn && (Bn && A.type === "mousemove" ? (Ea = A.screenX - Bn.screenX,
        Ha = A.screenY - Bn.screenY) : Ha = Ea = 0,
        Bn = A),
        Ea)
    },
    movementY: function(A) {
        return "movementY"in A ? A.movementY : Ha
    }
}), gf = ce(Us), Lw = aA({}, Us, {
    dataTransfer: 0
}), Kw = ce(Lw), Tw = aA({}, Qi, {
    relatedTarget: 0
}), Ia = ce(Tw), kw = aA({}, nn, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
}), Dw = ce(kw), Ow = aA({}, nn, {
    clipboardData: function(A) {
        return "clipboardData"in A ? A.clipboardData : window.clipboardData
    }
}), Mw = ce(Ow), Rw = aA({}, nn, {
    data: 0
}), pf = ce(Rw), bw = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
}, Nw = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
}, _w = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
};
function Pw(A) {
    var e = this.nativeEvent;
    return e.getModifierState ? e.getModifierState(A) : (A = _w[A]) ? !!e[A] : !1
}
function Xu() {
    return Pw
}
var Vw = aA({}, Qi, {
    key: function(A) {
        if (A.key) {
            var e = bw[A.key] || A.key;
            if (e !== "Unidentified")
                return e
        }
        return A.type === "keypress" ? (A = Uo(A),
        A === 13 ? "Enter" : String.fromCharCode(A)) : A.type === "keydown" || A.type === "keyup" ? Nw[A.keyCode] || "Unidentified" : ""
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Xu,
    charCode: function(A) {
        return A.type === "keypress" ? Uo(A) : 0
    },
    keyCode: function(A) {
        return A.type === "keydown" || A.type === "keyup" ? A.keyCode : 0
    },
    which: function(A) {
        return A.type === "keypress" ? Uo(A) : A.type === "keydown" || A.type === "keyup" ? A.keyCode : 0
    }
})
  , Gw = ce(Vw)
  , Xw = aA({}, Us, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
})
  , hf = ce(Xw)
  , zw = aA({}, Qi, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Xu
})
  , Ww = ce(zw)
  , Jw = aA({}, nn, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
})
  , $w = ce(Jw)
  , Yw = aA({}, Us, {
    deltaX: function(A) {
        return "deltaX"in A ? A.deltaX : "wheelDeltaX"in A ? -A.wheelDeltaX : 0
    },
    deltaY: function(A) {
        return "deltaY"in A ? A.deltaY : "wheelDeltaY"in A ? -A.wheelDeltaY : "wheelDelta"in A ? -A.wheelDelta : 0
    },
    deltaZ: 0,
    deltaMode: 0
})
  , jw = ce(Yw)
  , Zw = [9, 13, 27, 32]
  , zu = ot && "CompositionEvent"in window
  , On = null;
ot && "documentMode"in document && (On = document.documentMode);
var qw = ot && "TextEvent"in window && !On
  , mg = ot && (!zu || On && 8 < On && 11 >= On)
  , wf = " "
  , Qf = !1;
function vg(A, e) {
    switch (A) {
    case "keyup":
        return Zw.indexOf(e.keyCode) !== -1;
    case "keydown":
        return e.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
        return !0;
    default:
        return !1
    }
}
function yg(A) {
    return A = A.detail,
    typeof A == "object" && "data"in A ? A.data : null
}
var Hr = !1;
function AQ(A, e) {
    switch (A) {
    case "compositionend":
        return yg(e);
    case "keypress":
        return e.which !== 32 ? null : (Qf = !0,
        wf);
    case "textInput":
        return A = e.data,
        A === wf && Qf ? null : A;
    default:
        return null
    }
}
function eQ(A, e) {
    if (Hr)
        return A === "compositionend" || !zu && vg(A, e) ? (A = Fg(),
        Co = Vu = Ut = null,
        Hr = !1,
        A) : null;
    switch (A) {
    case "paste":
        return null;
    case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
            if (e.char && 1 < e.char.length)
                return e.char;
            if (e.which)
                return String.fromCharCode(e.which)
        }
        return null;
    case "compositionend":
        return mg && e.locale !== "ko" ? null : e.data;
    default:
        return null
    }
}
var tQ = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
};
function Cf(A) {
    var e = A && A.nodeName && A.nodeName.toLowerCase();
    return e === "input" ? !!tQ[A.type] : e === "textarea"
}
function Eg(A, e, t, r) {
    rg(r),
    e = Go(e, "onChange"),
    0 < e.length && (t = new Gu("onChange","change",null,t,r),
    A.push({
        event: t,
        listeners: e
    }))
}
var Mn = null
  , qn = null;
function rQ(A) {
    Mg(A, 0)
}
function Fs(A) {
    var e = Sr(A);
    if (Yd(e))
        return A
}
function nQ(A, e) {
    if (A === "change")
        return e
}
var Hg = !1;
if (ot) {
    var xa;
    if (ot) {
        var Sa = "oninput"in document;
        if (!Sa) {
            var Uf = document.createElement("div");
            Uf.setAttribute("oninput", "return;"),
            Sa = typeof Uf.oninput == "function"
        }
        xa = Sa
    } else
        xa = !1;
    Hg = xa && (!document.documentMode || 9 < document.documentMode)
}
function Ff() {
    Mn && (Mn.detachEvent("onpropertychange", Ig),
    qn = Mn = null)
}
function Ig(A) {
    if (A.propertyName === "value" && Fs(qn)) {
        var e = [];
        Eg(e, qn, A, Ru(A)),
        sg(rQ, e)
    }
}
function iQ(A, e, t) {
    A === "focusin" ? (Ff(),
    Mn = e,
    qn = t,
    Mn.attachEvent("onpropertychange", Ig)) : A === "focusout" && Ff()
}
function oQ(A) {
    if (A === "selectionchange" || A === "keyup" || A === "keydown")
        return Fs(qn)
}
function sQ(A, e) {
    if (A === "click")
        return Fs(e)
}
function aQ(A, e) {
    if (A === "input" || A === "change")
        return Fs(e)
}
function lQ(A, e) {
    return A === e && (A !== 0 || 1 / A === 1 / e) || A !== A && e !== e
}
var be = typeof Object.is == "function" ? Object.is : lQ;
function Ai(A, e) {
    if (be(A, e))
        return !0;
    if (typeof A != "object" || A === null || typeof e != "object" || e === null)
        return !1;
    var t = Object.keys(A)
      , r = Object.keys(e);
    if (t.length !== r.length)
        return !1;
    for (r = 0; r < t.length; r++) {
        var n = t[r];
        if (!dl.call(e, n) || !be(A[n], e[n]))
            return !1
    }
    return !0
}
function mf(A) {
    for (; A && A.firstChild; )
        A = A.firstChild;
    return A
}
function vf(A, e) {
    var t = mf(A);
    A = 0;
    for (var r; t; ) {
        if (t.nodeType === 3) {
            if (r = A + t.textContent.length,
            A <= e && r >= e)
                return {
                    node: t,
                    offset: e - A
                };
            A = r
        }
        A: {
            for (; t; ) {
                if (t.nextSibling) {
                    t = t.nextSibling;
                    break A
                }
                t = t.parentNode
            }
            t = void 0
        }
        t = mf(t)
    }
}
function xg(A, e) {
    return A && e ? A === e ? !0 : A && A.nodeType === 3 ? !1 : e && e.nodeType === 3 ? xg(A, e.parentNode) : "contains"in A ? A.contains(e) : A.compareDocumentPosition ? !!(A.compareDocumentPosition(e) & 16) : !1 : !1
}
function Sg() {
    for (var A = window, e = Mo(); e instanceof A.HTMLIFrameElement; ) {
        try {
            var t = typeof e.contentWindow.location.href == "string"
        } catch {
            t = !1
        }
        if (t)
            A = e.contentWindow;
        else
            break;
        e = Mo(A.document)
    }
    return e
}
function Wu(A) {
    var e = A && A.nodeName && A.nodeName.toLowerCase();
    return e && (e === "input" && (A.type === "text" || A.type === "search" || A.type === "tel" || A.type === "url" || A.type === "password") || e === "textarea" || A.contentEditable === "true")
}
function uQ(A) {
    var e = Sg()
      , t = A.focusedElem
      , r = A.selectionRange;
    if (e !== t && t && t.ownerDocument && xg(t.ownerDocument.documentElement, t)) {
        if (r !== null && Wu(t)) {
            if (e = r.start,
            A = r.end,
            A === void 0 && (A = e),
            "selectionStart"in t)
                t.selectionStart = e,
                t.selectionEnd = Math.min(A, t.value.length);
            else if (A = (e = t.ownerDocument || document) && e.defaultView || window,
            A.getSelection) {
                A = A.getSelection();
                var n = t.textContent.length
                  , i = Math.min(r.start, n);
                r = r.end === void 0 ? i : Math.min(r.end, n),
                !A.extend && i > r && (n = r,
                r = i,
                i = n),
                n = vf(t, i);
                var o = vf(t, r);
                n && o && (A.rangeCount !== 1 || A.anchorNode !== n.node || A.anchorOffset !== n.offset || A.focusNode !== o.node || A.focusOffset !== o.offset) && (e = e.createRange(),
                e.setStart(n.node, n.offset),
                A.removeAllRanges(),
                i > r ? (A.addRange(e),
                A.extend(o.node, o.offset)) : (e.setEnd(o.node, o.offset),
                A.addRange(e)))
            }
        }
        for (e = [],
        A = t; A = A.parentNode; )
            A.nodeType === 1 && e.push({
                element: A,
                left: A.scrollLeft,
                top: A.scrollTop
            });
        for (typeof t.focus == "function" && t.focus(),
        t = 0; t < e.length; t++)
            A = e[t],
            A.element.scrollLeft = A.left,
            A.element.scrollTop = A.top
    }
}
var cQ = ot && "documentMode"in document && 11 >= document.documentMode
  , Ir = null
  , Tl = null
  , Rn = null
  , kl = !1;
function yf(A, e, t) {
    var r = t.window === t ? t.document : t.nodeType === 9 ? t : t.ownerDocument;
    kl || Ir == null || Ir !== Mo(r) || (r = Ir,
    "selectionStart"in r && Wu(r) ? r = {
        start: r.selectionStart,
        end: r.selectionEnd
    } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(),
    r = {
        anchorNode: r.anchorNode,
        anchorOffset: r.anchorOffset,
        focusNode: r.focusNode,
        focusOffset: r.focusOffset
    }),
    Rn && Ai(Rn, r) || (Rn = r,
    r = Go(Tl, "onSelect"),
    0 < r.length && (e = new Gu("onSelect","select",null,e,t),
    A.push({
        event: e,
        listeners: r
    }),
    e.target = Ir)))
}
function Oi(A, e) {
    var t = {};
    return t[A.toLowerCase()] = e.toLowerCase(),
    t["Webkit" + A] = "webkit" + e,
    t["Moz" + A] = "moz" + e,
    t
}
var xr = {
    animationend: Oi("Animation", "AnimationEnd"),
    animationiteration: Oi("Animation", "AnimationIteration"),
    animationstart: Oi("Animation", "AnimationStart"),
    transitionend: Oi("Transition", "TransitionEnd")
}
  , La = {}
  , Lg = {};
ot && (Lg = document.createElement("div").style,
"AnimationEvent"in window || (delete xr.animationend.animation,
delete xr.animationiteration.animation,
delete xr.animationstart.animation),
"TransitionEvent"in window || delete xr.transitionend.transition);
function ms(A) {
    if (La[A])
        return La[A];
    if (!xr[A])
        return A;
    var e = xr[A], t;
    for (t in e)
        if (e.hasOwnProperty(t) && t in Lg)
            return La[A] = e[t];
    return A
}
var Kg = ms("animationend")
  , Tg = ms("animationiteration")
  , kg = ms("animationstart")
  , Dg = ms("transitionend")
  , Og = new Map
  , Ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function Rt(A, e) {
    Og.set(A, e),
    ar(e, [A])
}
for (var Ka = 0; Ka < Ef.length; Ka++) {
    var Ta = Ef[Ka]
      , fQ = Ta.toLowerCase()
      , BQ = Ta[0].toUpperCase() + Ta.slice(1);
    Rt(fQ, "on" + BQ)
}
Rt(Kg, "onAnimationEnd");
Rt(Tg, "onAnimationIteration");
Rt(kg, "onAnimationStart");
Rt("dblclick", "onDoubleClick");
Rt("focusin", "onFocus");
Rt("focusout", "onBlur");
Rt(Dg, "onTransitionEnd");
Jr("onMouseEnter", ["mouseout", "mouseover"]);
Jr("onMouseLeave", ["mouseout", "mouseover"]);
Jr("onPointerEnter", ["pointerout", "pointerover"]);
Jr("onPointerLeave", ["pointerout", "pointerover"]);
ar("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
ar("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
ar("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
ar("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
ar("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
ar("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var En = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
  , dQ = new Set("cancel close invalid load scroll toggle".split(" ").concat(En));
function Hf(A, e, t) {
    var r = A.type || "unknown-event";
    A.currentTarget = t,
    fw(r, e, void 0, A),
    A.currentTarget = null
}
function Mg(A, e) {
    e = (e & 4) !== 0;
    for (var t = 0; t < A.length; t++) {
        var r = A[t]
          , n = r.event;
        r = r.listeners;
        A: {
            var i = void 0;
            if (e)
                for (var o = r.length - 1; 0 <= o; o--) {
                    var s = r[o]
                      , a = s.instance
                      , l = s.currentTarget;
                    if (s = s.listener,
                    a !== i && n.isPropagationStopped())
                        break A;
                    Hf(n, s, l),
                    i = a
                }
            else
                for (o = 0; o < r.length; o++) {
                    if (s = r[o],
                    a = s.instance,
                    l = s.currentTarget,
                    s = s.listener,
                    a !== i && n.isPropagationStopped())
                        break A;
                    Hf(n, s, l),
                    i = a
                }
        }
    }
    if (bo)
        throw A = xl,
        bo = !1,
        xl = null,
        A
}
function AA(A, e) {
    var t = e[bl];
    t === void 0 && (t = e[bl] = new Set);
    var r = A + "__bubble";
    t.has(r) || (Rg(e, A, 2, !1),
    t.add(r))
}
function ka(A, e, t) {
    var r = 0;
    e && (r |= 4),
    Rg(t, A, r, e)
}
var Mi = "_reactListening" + Math.random().toString(36).slice(2);
function ei(A) {
    if (!A[Mi]) {
        A[Mi] = !0,
        Xd.forEach(function(t) {
            t !== "selectionchange" && (dQ.has(t) || ka(t, !1, A),
            ka(t, !0, A))
        });
        var e = A.nodeType === 9 ? A : A.ownerDocument;
        e === null || e[Mi] || (e[Mi] = !0,
        ka("selectionchange", !1, e))
    }
}
function Rg(A, e, t, r) {
    switch (Ug(e)) {
    case 1:
        var n = Iw;
        break;
    case 4:
        n = xw;
        break;
    default:
        n = Pu
    }
    t = n.bind(null, e, t, A),
    n = void 0,
    !Il || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (n = !0),
    r ? n !== void 0 ? A.addEventListener(e, t, {
        capture: !0,
        passive: n
    }) : A.addEventListener(e, t, !0) : n !== void 0 ? A.addEventListener(e, t, {
        passive: n
    }) : A.addEventListener(e, t, !1)
}
function Da(A, e, t, r, n) {
    var i = r;
    if (!(e & 1) && !(e & 2) && r !== null)
        A: for (; ; ) {
            if (r === null)
                return;
            var o = r.tag;
            if (o === 3 || o === 4) {
                var s = r.stateNode.containerInfo;
                if (s === n || s.nodeType === 8 && s.parentNode === n)
                    break;
                if (o === 4)
                    for (o = r.return; o !== null; ) {
                        var a = o.tag;
                        if ((a === 3 || a === 4) && (a = o.stateNode.containerInfo,
                        a === n || a.nodeType === 8 && a.parentNode === n))
                            return;
                        o = o.return
                    }
                for (; s !== null; ) {
                    if (o = zt(s),
                    o === null)
                        return;
                    if (a = o.tag,
                    a === 5 || a === 6) {
                        r = i = o;
                        continue A
                    }
                    s = s.parentNode
                }
            }
            r = r.return
        }
    sg(function() {
        var l = i
          , u = Ru(t)
          , c = [];
        A: {
            var f = Og.get(A);
            if (f !== void 0) {
                var w = Gu
                  , p = A;
                switch (A) {
                case "keypress":
                    if (Uo(t) === 0)
                        break A;
                case "keydown":
                case "keyup":
                    w = Gw;
                    break;
                case "focusin":
                    p = "focus",
                    w = Ia;
                    break;
                case "focusout":
                    p = "blur",
                    w = Ia;
                    break;
                case "beforeblur":
                case "afterblur":
                    w = Ia;
                    break;
                case "click":
                    if (t.button === 2)
                        break A;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                    w = gf;
                    break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                    w = Kw;
                    break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                    w = Ww;
                    break;
                case Kg:
                case Tg:
                case kg:
                    w = Dw;
                    break;
                case Dg:
                    w = $w;
                    break;
                case "scroll":
                    w = Sw;
                    break;
                case "wheel":
                    w = jw;
                    break;
                case "copy":
                case "cut":
                case "paste":
                    w = Mw;
                    break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                    w = hf
                }
                var g = (e & 4) !== 0
                  , v = !g && A === "scroll"
                  , d = g ? f !== null ? f + "Capture" : null : f;
                g = [];
                for (var B = l, h; B !== null; ) {
                    h = B;
                    var Q = h.stateNode;
                    if (h.tag === 5 && Q !== null && (h = Q,
                    d !== null && (Q = $n(B, d),
                    Q != null && g.push(ti(B, Q, h)))),
                    v)
                        break;
                    B = B.return
                }
                0 < g.length && (f = new w(f,p,null,t,u),
                c.push({
                    event: f,
                    listeners: g
                }))
            }
        }
        if (!(e & 7)) {
            A: {
                if (f = A === "mouseover" || A === "pointerover",
                w = A === "mouseout" || A === "pointerout",
                f && t !== El && (p = t.relatedTarget || t.fromElement) && (zt(p) || p[st]))
                    break A;
                if ((w || f) && (f = u.window === u ? u : (f = u.ownerDocument) ? f.defaultView || f.parentWindow : window,
                w ? (p = t.relatedTarget || t.toElement,
                w = l,
                p = p ? zt(p) : null,
                p !== null && (v = lr(p),
                p !== v || p.tag !== 5 && p.tag !== 6) && (p = null)) : (w = null,
                p = l),
                w !== p)) {
                    if (g = gf,
                    Q = "onMouseLeave",
                    d = "onMouseEnter",
                    B = "mouse",
                    (A === "pointerout" || A === "pointerover") && (g = hf,
                    Q = "onPointerLeave",
                    d = "onPointerEnter",
                    B = "pointer"),
                    v = w == null ? f : Sr(w),
                    h = p == null ? f : Sr(p),
                    f = new g(Q,B + "leave",w,t,u),
                    f.target = v,
                    f.relatedTarget = h,
                    Q = null,
                    zt(u) === l && (g = new g(d,B + "enter",p,t,u),
                    g.target = h,
                    g.relatedTarget = v,
                    Q = g),
                    v = Q,
                    w && p)
                        e: {
                            for (g = w,
                            d = p,
                            B = 0,
                            h = g; h; h = cr(h))
                                B++;
                            for (h = 0,
                            Q = d; Q; Q = cr(Q))
                                h++;
                            for (; 0 < B - h; )
                                g = cr(g),
                                B--;
                            for (; 0 < h - B; )
                                d = cr(d),
                                h--;
                            for (; B--; ) {
                                if (g === d || d !== null && g === d.alternate)
                                    break e;
                                g = cr(g),
                                d = cr(d)
                            }
                            g = null
                        }
                    else
                        g = null;
                    w !== null && If(c, f, w, g, !1),
                    p !== null && v !== null && If(c, v, p, g, !0)
                }
            }
            A: {
                if (f = l ? Sr(l) : window,
                w = f.nodeName && f.nodeName.toLowerCase(),
                w === "select" || w === "input" && f.type === "file")
                    var U = nQ;
                else if (Cf(f))
                    if (Hg)
                        U = aQ;
                    else {
                        U = oQ;
                        var C = iQ
                    }
                else
                    (w = f.nodeName) && w.toLowerCase() === "input" && (f.type === "checkbox" || f.type === "radio") && (U = sQ);
                if (U && (U = U(A, l))) {
                    Eg(c, U, t, u);
                    break A
                }
                C && C(A, f, l),
                A === "focusout" && (C = f._wrapperState) && C.controlled && f.type === "number" && Ul(f, "number", f.value)
            }
            switch (C = l ? Sr(l) : window,
            A) {
            case "focusin":
                (Cf(C) || C.contentEditable === "true") && (Ir = C,
                Tl = l,
                Rn = null);
                break;
            case "focusout":
                Rn = Tl = Ir = null;
                break;
            case "mousedown":
                kl = !0;
                break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
                kl = !1,
                yf(c, t, u);
                break;
            case "selectionchange":
                if (cQ)
                    break;
            case "keydown":
            case "keyup":
                yf(c, t, u)
            }
            var F;
            if (zu)
                A: {
                    switch (A) {
                    case "compositionstart":
                        var y = "onCompositionStart";
                        break A;
                    case "compositionend":
                        y = "onCompositionEnd";
                        break A;
                    case "compositionupdate":
                        y = "onCompositionUpdate";
                        break A
                    }
                    y = void 0
                }
            else
                Hr ? vg(A, t) && (y = "onCompositionEnd") : A === "keydown" && t.keyCode === 229 && (y = "onCompositionStart");
            y && (mg && t.locale !== "ko" && (Hr || y !== "onCompositionStart" ? y === "onCompositionEnd" && Hr && (F = Fg()) : (Ut = u,
            Vu = "value"in Ut ? Ut.value : Ut.textContent,
            Hr = !0)),
            C = Go(l, y),
            0 < C.length && (y = new pf(y,A,null,t,u),
            c.push({
                event: y,
                listeners: C
            }),
            F ? y.data = F : (F = yg(t),
            F !== null && (y.data = F)))),
            (F = qw ? AQ(A, t) : eQ(A, t)) && (l = Go(l, "onBeforeInput"),
            0 < l.length && (u = new pf("onBeforeInput","beforeinput",null,t,u),
            c.push({
                event: u,
                listeners: l
            }),
            u.data = F))
        }
        Mg(c, e)
    })
}
function ti(A, e, t) {
    return {
        instance: A,
        listener: e,
        currentTarget: t
    }
}
function Go(A, e) {
    for (var t = e + "Capture", r = []; A !== null; ) {
        var n = A
          , i = n.stateNode;
        n.tag === 5 && i !== null && (n = i,
        i = $n(A, t),
        i != null && r.unshift(ti(A, i, n)),
        i = $n(A, e),
        i != null && r.push(ti(A, i, n))),
        A = A.return
    }
    return r
}
function cr(A) {
    if (A === null)
        return null;
    do
        A = A.return;
    while (A && A.tag !== 5);
    return A || null
}
function If(A, e, t, r, n) {
    for (var i = e._reactName, o = []; t !== null && t !== r; ) {
        var s = t
          , a = s.alternate
          , l = s.stateNode;
        if (a !== null && a === r)
            break;
        s.tag === 5 && l !== null && (s = l,
        n ? (a = $n(t, i),
        a != null && o.unshift(ti(t, a, s))) : n || (a = $n(t, i),
        a != null && o.push(ti(t, a, s)))),
        t = t.return
    }
    o.length !== 0 && A.push({
        event: e,
        listeners: o
    })
}
var gQ = /\r\n?/g
  , pQ = /\u0000|\uFFFD/g;
function xf(A) {
    return (typeof A == "string" ? A : "" + A).replace(gQ, `
`).replace(pQ, "")
}
function Ri(A, e, t) {
    if (e = xf(e),
    xf(A) !== e && t)
        throw Error(E(425))
}
function Xo() {}
var Dl = null
  , Ol = null;
function Ml(A, e) {
    return A === "textarea" || A === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null
}
var Rl = typeof setTimeout == "function" ? setTimeout : void 0
  , hQ = typeof clearTimeout == "function" ? clearTimeout : void 0
  , Sf = typeof Promise == "function" ? Promise : void 0
  , wQ = typeof queueMicrotask == "function" ? queueMicrotask : typeof Sf < "u" ? function(A) {
    return Sf.resolve(null).then(A).catch(QQ)
}
: Rl;
function QQ(A) {
    setTimeout(function() {
        throw A
    })
}
function Oa(A, e) {
    var t = e
      , r = 0;
    do {
        var n = t.nextSibling;
        if (A.removeChild(t),
        n && n.nodeType === 8)
            if (t = n.data,
            t === "/$") {
                if (r === 0) {
                    A.removeChild(n),
                    Zn(e);
                    return
                }
                r--
            } else
                t !== "$" && t !== "$?" && t !== "$!" || r++;
        t = n
    } while (t);
    Zn(e)
}
function xt(A) {
    for (; A != null; A = A.nextSibling) {
        var e = A.nodeType;
        if (e === 1 || e === 3)
            break;
        if (e === 8) {
            if (e = A.data,
            e === "$" || e === "$!" || e === "$?")
                break;
            if (e === "/$")
                return null
        }
    }
    return A
}
function Lf(A) {
    A = A.previousSibling;
    for (var e = 0; A; ) {
        if (A.nodeType === 8) {
            var t = A.data;
            if (t === "$" || t === "$!" || t === "$?") {
                if (e === 0)
                    return A;
                e--
            } else
                t === "/$" && e++
        }
        A = A.previousSibling
    }
    return null
}
var on = Math.random().toString(36).slice(2)
  , ze = "__reactFiber$" + on
  , ri = "__reactProps$" + on
  , st = "__reactContainer$" + on
  , bl = "__reactEvents$" + on
  , CQ = "__reactListeners$" + on
  , UQ = "__reactHandles$" + on;
function zt(A) {
    var e = A[ze];
    if (e)
        return e;
    for (var t = A.parentNode; t; ) {
        if (e = t[st] || t[ze]) {
            if (t = e.alternate,
            e.child !== null || t !== null && t.child !== null)
                for (A = Lf(A); A !== null; ) {
                    if (t = A[ze])
                        return t;
                    A = Lf(A)
                }
            return e
        }
        A = t,
        t = A.parentNode
    }
    return null
}
function Ci(A) {
    return A = A[ze] || A[st],
    !A || A.tag !== 5 && A.tag !== 6 && A.tag !== 13 && A.tag !== 3 ? null : A
}
function Sr(A) {
    if (A.tag === 5 || A.tag === 6)
        return A.stateNode;
    throw Error(E(33))
}
function vs(A) {
    return A[ri] || null
}
var Nl = []
  , Lr = -1;
function bt(A) {
    return {
        current: A
    }
}
function eA(A) {
    0 > Lr || (A.current = Nl[Lr],
    Nl[Lr] = null,
    Lr--)
}
function q(A, e) {
    Lr++,
    Nl[Lr] = A.current,
    A.current = e
}
var Ot = {}
  , _A = bt(Ot)
  , YA = bt(!1)
  , er = Ot;
function $r(A, e) {
    var t = A.type.contextTypes;
    if (!t)
        return Ot;
    var r = A.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === e)
        return r.__reactInternalMemoizedMaskedChildContext;
    var n = {}, i;
    for (i in t)
        n[i] = e[i];
    return r && (A = A.stateNode,
    A.__reactInternalMemoizedUnmaskedChildContext = e,
    A.__reactInternalMemoizedMaskedChildContext = n),
    n
}
function jA(A) {
    return A = A.childContextTypes,
    A != null
}
function zo() {
    eA(YA),
    eA(_A)
}
function Kf(A, e, t) {
    if (_A.current !== Ot)
        throw Error(E(168));
    q(_A, e),
    q(YA, t)
}
function bg(A, e, t) {
    var r = A.stateNode;
    if (e = e.childContextTypes,
    typeof r.getChildContext != "function")
        return t;
    r = r.getChildContext();
    for (var n in r)
        if (!(n in e))
            throw Error(E(108, iw(A) || "Unknown", n));
    return aA({}, t, r)
}
function Wo(A) {
    return A = (A = A.stateNode) && A.__reactInternalMemoizedMergedChildContext || Ot,
    er = _A.current,
    q(_A, A),
    q(YA, YA.current),
    !0
}
function Tf(A, e, t) {
    var r = A.stateNode;
    if (!r)
        throw Error(E(169));
    t ? (A = bg(A, e, er),
    r.__reactInternalMemoizedMergedChildContext = A,
    eA(YA),
    eA(_A),
    q(_A, A)) : eA(YA),
    q(YA, t)
}
var tt = null
  , ys = !1
  , Ma = !1;
function Ng(A) {
    tt === null ? tt = [A] : tt.push(A)
}
function FQ(A) {
    ys = !0,
    Ng(A)
}
function Nt() {
    if (!Ma && tt !== null) {
        Ma = !0;
        var A = 0
          , e = J;
        try {
            var t = tt;
            for (J = 1; A < t.length; A++) {
                var r = t[A];
                do
                    r = r(!0);
                while (r !== null)
            }
            tt = null,
            ys = !1
        } catch (n) {
            throw tt !== null && (tt = tt.slice(A + 1)),
            cg(bu, Nt),
            n
        } finally {
            J = e,
            Ma = !1
        }
    }
    return null
}
var Kr = []
  , Tr = 0
  , Jo = null
  , $o = 0
  , Ce = []
  , Ue = 0
  , tr = null
  , rt = 1
  , nt = "";
function Pt(A, e) {
    Kr[Tr++] = $o,
    Kr[Tr++] = Jo,
    Jo = A,
    $o = e
}
function _g(A, e, t) {
    Ce[Ue++] = rt,
    Ce[Ue++] = nt,
    Ce[Ue++] = tr,
    tr = A;
    var r = rt;
    A = nt;
    var n = 32 - Oe(r) - 1;
    r &= ~(1 << n),
    t += 1;
    var i = 32 - Oe(e) + n;
    if (30 < i) {
        var o = n - n % 5;
        i = (r & (1 << o) - 1).toString(32),
        r >>= o,
        n -= o,
        rt = 1 << 32 - Oe(e) + n | t << n | r,
        nt = i + A
    } else
        rt = 1 << i | t << n | r,
        nt = A
}
function Ju(A) {
    A.return !== null && (Pt(A, 1),
    _g(A, 1, 0))
}
function $u(A) {
    for (; A === Jo; )
        Jo = Kr[--Tr],
        Kr[Tr] = null,
        $o = Kr[--Tr],
        Kr[Tr] = null;
    for (; A === tr; )
        tr = Ce[--Ue],
        Ce[Ue] = null,
        nt = Ce[--Ue],
        Ce[Ue] = null,
        rt = Ce[--Ue],
        Ce[Ue] = null
}
var se = null
  , oe = null
  , iA = !1
  , De = null;
function Pg(A, e) {
    var t = ve(5, null, null, 0);
    t.elementType = "DELETED",
    t.stateNode = e,
    t.return = A,
    e = A.deletions,
    e === null ? (A.deletions = [t],
    A.flags |= 16) : e.push(t)
}
function kf(A, e) {
    switch (A.tag) {
    case 5:
        var t = A.type;
        return e = e.nodeType !== 1 || t.toLowerCase() !== e.nodeName.toLowerCase() ? null : e,
        e !== null ? (A.stateNode = e,
        se = A,
        oe = xt(e.firstChild),
        !0) : !1;
    case 6:
        return e = A.pendingProps === "" || e.nodeType !== 3 ? null : e,
        e !== null ? (A.stateNode = e,
        se = A,
        oe = null,
        !0) : !1;
    case 13:
        return e = e.nodeType !== 8 ? null : e,
        e !== null ? (t = tr !== null ? {
            id: rt,
            overflow: nt
        } : null,
        A.memoizedState = {
            dehydrated: e,
            treeContext: t,
            retryLane: 1073741824
        },
        t = ve(18, null, null, 0),
        t.stateNode = e,
        t.return = A,
        A.child = t,
        se = A,
        oe = null,
        !0) : !1;
    default:
        return !1
    }
}
function _l(A) {
    return (A.mode & 1) !== 0 && (A.flags & 128) === 0
}
function Pl(A) {
    if (iA) {
        var e = oe;
        if (e) {
            var t = e;
            if (!kf(A, e)) {
                if (_l(A))
                    throw Error(E(418));
                e = xt(t.nextSibling);
                var r = se;
                e && kf(A, e) ? Pg(r, t) : (A.flags = A.flags & -4097 | 2,
                iA = !1,
                se = A)
            }
        } else {
            if (_l(A))
                throw Error(E(418));
            A.flags = A.flags & -4097 | 2,
            iA = !1,
            se = A
        }
    }
}
function Df(A) {
    for (A = A.return; A !== null && A.tag !== 5 && A.tag !== 3 && A.tag !== 13; )
        A = A.return;
    se = A
}
function bi(A) {
    if (A !== se)
        return !1;
    if (!iA)
        return Df(A),
        iA = !0,
        !1;
    var e;
    if ((e = A.tag !== 3) && !(e = A.tag !== 5) && (e = A.type,
    e = e !== "head" && e !== "body" && !Ml(A.type, A.memoizedProps)),
    e && (e = oe)) {
        if (_l(A))
            throw Vg(),
            Error(E(418));
        for (; e; )
            Pg(A, e),
            e = xt(e.nextSibling)
    }
    if (Df(A),
    A.tag === 13) {
        if (A = A.memoizedState,
        A = A !== null ? A.dehydrated : null,
        !A)
            throw Error(E(317));
        A: {
            for (A = A.nextSibling,
            e = 0; A; ) {
                if (A.nodeType === 8) {
                    var t = A.data;
                    if (t === "/$") {
                        if (e === 0) {
                            oe = xt(A.nextSibling);
                            break A
                        }
                        e--
                    } else
                        t !== "$" && t !== "$!" && t !== "$?" || e++
                }
                A = A.nextSibling
            }
            oe = null
        }
    } else
        oe = se ? xt(A.stateNode.nextSibling) : null;
    return !0
}
function Vg() {
    for (var A = oe; A; )
        A = xt(A.nextSibling)
}
function Yr() {
    oe = se = null,
    iA = !1
}
function Yu(A) {
    De === null ? De = [A] : De.push(A)
}
var mQ = ct.ReactCurrentBatchConfig;
function Te(A, e) {
    if (A && A.defaultProps) {
        e = aA({}, e),
        A = A.defaultProps;
        for (var t in A)
            e[t] === void 0 && (e[t] = A[t]);
        return e
    }
    return e
}
var Yo = bt(null)
  , jo = null
  , kr = null
  , ju = null;
function Zu() {
    ju = kr = jo = null
}
function qu(A) {
    var e = Yo.current;
    eA(Yo),
    A._currentValue = e
}
function Vl(A, e, t) {
    for (; A !== null; ) {
        var r = A.alternate;
        if ((A.childLanes & e) !== e ? (A.childLanes |= e,
        r !== null && (r.childLanes |= e)) : r !== null && (r.childLanes & e) !== e && (r.childLanes |= e),
        A === t)
            break;
        A = A.return
    }
}
function Pr(A, e) {
    jo = A,
    ju = kr = null,
    A = A.dependencies,
    A !== null && A.firstContext !== null && (A.lanes & e && ($A = !0),
    A.firstContext = null)
}
function Ie(A) {
    var e = A._currentValue;
    if (ju !== A)
        if (A = {
            context: A,
            memoizedValue: e,
            next: null
        },
        kr === null) {
            if (jo === null)
                throw Error(E(308));
            kr = A,
            jo.dependencies = {
                lanes: 0,
                firstContext: A
            }
        } else
            kr = kr.next = A;
    return e
}
var Wt = null;
function Ac(A) {
    Wt === null ? Wt = [A] : Wt.push(A)
}
function Gg(A, e, t, r) {
    var n = e.interleaved;
    return n === null ? (t.next = t,
    Ac(e)) : (t.next = n.next,
    n.next = t),
    e.interleaved = t,
    at(A, r)
}
function at(A, e) {
    A.lanes |= e;
    var t = A.alternate;
    for (t !== null && (t.lanes |= e),
    t = A,
    A = A.return; A !== null; )
        A.childLanes |= e,
        t = A.alternate,
        t !== null && (t.childLanes |= e),
        t = A,
        A = A.return;
    return t.tag === 3 ? t.stateNode : null
}
var pt = !1;
function ec(A) {
    A.updateQueue = {
        baseState: A.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
            pending: null,
            interleaved: null,
            lanes: 0
        },
        effects: null
    }
}
function Xg(A, e) {
    A = A.updateQueue,
    e.updateQueue === A && (e.updateQueue = {
        baseState: A.baseState,
        firstBaseUpdate: A.firstBaseUpdate,
        lastBaseUpdate: A.lastBaseUpdate,
        shared: A.shared,
        effects: A.effects
    })
}
function it(A, e) {
    return {
        eventTime: A,
        lane: e,
        tag: 0,
        payload: null,
        callback: null,
        next: null
    }
}
function St(A, e, t) {
    var r = A.updateQueue;
    if (r === null)
        return null;
    if (r = r.shared,
    G & 2) {
        var n = r.pending;
        return n === null ? e.next = e : (e.next = n.next,
        n.next = e),
        r.pending = e,
        at(A, t)
    }
    return n = r.interleaved,
    n === null ? (e.next = e,
    Ac(r)) : (e.next = n.next,
    n.next = e),
    r.interleaved = e,
    at(A, t)
}
function Fo(A, e, t) {
    if (e = e.updateQueue,
    e !== null && (e = e.shared,
    (t & 4194240) !== 0)) {
        var r = e.lanes;
        r &= A.pendingLanes,
        t |= r,
        e.lanes = t,
        Nu(A, t)
    }
}
function Of(A, e) {
    var t = A.updateQueue
      , r = A.alternate;
    if (r !== null && (r = r.updateQueue,
    t === r)) {
        var n = null
          , i = null;
        if (t = t.firstBaseUpdate,
        t !== null) {
            do {
                var o = {
                    eventTime: t.eventTime,
                    lane: t.lane,
                    tag: t.tag,
                    payload: t.payload,
                    callback: t.callback,
                    next: null
                };
                i === null ? n = i = o : i = i.next = o,
                t = t.next
            } while (t !== null);
            i === null ? n = i = e : i = i.next = e
        } else
            n = i = e;
        t = {
            baseState: r.baseState,
            firstBaseUpdate: n,
            lastBaseUpdate: i,
            shared: r.shared,
            effects: r.effects
        },
        A.updateQueue = t;
        return
    }
    A = t.lastBaseUpdate,
    A === null ? t.firstBaseUpdate = e : A.next = e,
    t.lastBaseUpdate = e
}
function Zo(A, e, t, r) {
    var n = A.updateQueue;
    pt = !1;
    var i = n.firstBaseUpdate
      , o = n.lastBaseUpdate
      , s = n.shared.pending;
    if (s !== null) {
        n.shared.pending = null;
        var a = s
          , l = a.next;
        a.next = null,
        o === null ? i = l : o.next = l,
        o = a;
        var u = A.alternate;
        u !== null && (u = u.updateQueue,
        s = u.lastBaseUpdate,
        s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l,
        u.lastBaseUpdate = a))
    }
    if (i !== null) {
        var c = n.baseState;
        o = 0,
        u = l = a = null,
        s = i;
        do {
            var f = s.lane
              , w = s.eventTime;
            if ((r & f) === f) {
                u !== null && (u = u.next = {
                    eventTime: w,
                    lane: 0,
                    tag: s.tag,
                    payload: s.payload,
                    callback: s.callback,
                    next: null
                });
                A: {
                    var p = A
                      , g = s;
                    switch (f = e,
                    w = t,
                    g.tag) {
                    case 1:
                        if (p = g.payload,
                        typeof p == "function") {
                            c = p.call(w, c, f);
                            break A
                        }
                        c = p;
                        break A;
                    case 3:
                        p.flags = p.flags & -65537 | 128;
                    case 0:
                        if (p = g.payload,
                        f = typeof p == "function" ? p.call(w, c, f) : p,
                        f == null)
                            break A;
                        c = aA({}, c, f);
                        break A;
                    case 2:
                        pt = !0
                    }
                }
                s.callback !== null && s.lane !== 0 && (A.flags |= 64,
                f = n.effects,
                f === null ? n.effects = [s] : f.push(s))
            } else
                w = {
                    eventTime: w,
                    lane: f,
                    tag: s.tag,
                    payload: s.payload,
                    callback: s.callback,
                    next: null
                },
                u === null ? (l = u = w,
                a = c) : u = u.next = w,
                o |= f;
            if (s = s.next,
            s === null) {
                if (s = n.shared.pending,
                s === null)
                    break;
                f = s,
                s = f.next,
                f.next = null,
                n.lastBaseUpdate = f,
                n.shared.pending = null
            }
        } while (!0);
        if (u === null && (a = c),
        n.baseState = a,
        n.firstBaseUpdate = l,
        n.lastBaseUpdate = u,
        e = n.shared.interleaved,
        e !== null) {
            n = e;
            do
                o |= n.lane,
                n = n.next;
            while (n !== e)
        } else
            i === null && (n.shared.lanes = 0);
        nr |= o,
        A.lanes = o,
        A.memoizedState = c
    }
}
function Mf(A, e, t) {
    if (A = e.effects,
    e.effects = null,
    A !== null)
        for (e = 0; e < A.length; e++) {
            var r = A[e]
              , n = r.callback;
            if (n !== null) {
                if (r.callback = null,
                r = t,
                typeof n != "function")
                    throw Error(E(191, n));
                n.call(r)
            }
        }
}
var zg = new Gd.Component().refs;
function Gl(A, e, t, r) {
    e = A.memoizedState,
    t = t(r, e),
    t = t == null ? e : aA({}, e, t),
    A.memoizedState = t,
    A.lanes === 0 && (A.updateQueue.baseState = t)
}
var Es = {
    isMounted: function(A) {
        return (A = A._reactInternals) ? lr(A) === A : !1
    },
    enqueueSetState: function(A, e, t) {
        A = A._reactInternals;
        var r = GA()
          , n = Kt(A)
          , i = it(r, n);
        i.payload = e,
        t != null && (i.callback = t),
        e = St(A, i, n),
        e !== null && (Me(e, A, n, r),
        Fo(e, A, n))
    },
    enqueueReplaceState: function(A, e, t) {
        A = A._reactInternals;
        var r = GA()
          , n = Kt(A)
          , i = it(r, n);
        i.tag = 1,
        i.payload = e,
        t != null && (i.callback = t),
        e = St(A, i, n),
        e !== null && (Me(e, A, n, r),
        Fo(e, A, n))
    },
    enqueueForceUpdate: function(A, e) {
        A = A._reactInternals;
        var t = GA()
          , r = Kt(A)
          , n = it(t, r);
        n.tag = 2,
        e != null && (n.callback = e),
        e = St(A, n, r),
        e !== null && (Me(e, A, r, t),
        Fo(e, A, r))
    }
};
function Rf(A, e, t, r, n, i, o) {
    return A = A.stateNode,
    typeof A.shouldComponentUpdate == "function" ? A.shouldComponentUpdate(r, i, o) : e.prototype && e.prototype.isPureReactComponent ? !Ai(t, r) || !Ai(n, i) : !0
}
function Wg(A, e, t) {
    var r = !1
      , n = Ot
      , i = e.contextType;
    return typeof i == "object" && i !== null ? i = Ie(i) : (n = jA(e) ? er : _A.current,
    r = e.contextTypes,
    i = (r = r != null) ? $r(A, n) : Ot),
    e = new e(t,i),
    A.memoizedState = e.state !== null && e.state !== void 0 ? e.state : null,
    e.updater = Es,
    A.stateNode = e,
    e._reactInternals = A,
    r && (A = A.stateNode,
    A.__reactInternalMemoizedUnmaskedChildContext = n,
    A.__reactInternalMemoizedMaskedChildContext = i),
    e
}
function bf(A, e, t, r) {
    A = e.state,
    typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(t, r),
    typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(t, r),
    e.state !== A && Es.enqueueReplaceState(e, e.state, null)
}
function Xl(A, e, t, r) {
    var n = A.stateNode;
    n.props = t,
    n.state = A.memoizedState,
    n.refs = zg,
    ec(A);
    var i = e.contextType;
    typeof i == "object" && i !== null ? n.context = Ie(i) : (i = jA(e) ? er : _A.current,
    n.context = $r(A, i)),
    n.state = A.memoizedState,
    i = e.getDerivedStateFromProps,
    typeof i == "function" && (Gl(A, e, i, t),
    n.state = A.memoizedState),
    typeof e.getDerivedStateFromProps == "function" || typeof n.getSnapshotBeforeUpdate == "function" || typeof n.UNSAFE_componentWillMount != "function" && typeof n.componentWillMount != "function" || (e = n.state,
    typeof n.componentWillMount == "function" && n.componentWillMount(),
    typeof n.UNSAFE_componentWillMount == "function" && n.UNSAFE_componentWillMount(),
    e !== n.state && Es.enqueueReplaceState(n, n.state, null),
    Zo(A, t, n, r),
    n.state = A.memoizedState),
    typeof n.componentDidMount == "function" && (A.flags |= 4194308)
}
function dn(A, e, t) {
    if (A = t.ref,
    A !== null && typeof A != "function" && typeof A != "object") {
        if (t._owner) {
            if (t = t._owner,
            t) {
                if (t.tag !== 1)
                    throw Error(E(309));
                var r = t.stateNode
            }
            if (!r)
                throw Error(E(147, A));
            var n = r
              , i = "" + A;
            return e !== null && e.ref !== null && typeof e.ref == "function" && e.ref._stringRef === i ? e.ref : (e = function(o) {
                var s = n.refs;
                s === zg && (s = n.refs = {}),
                o === null ? delete s[i] : s[i] = o
            }
            ,
            e._stringRef = i,
            e)
        }
        if (typeof A != "string")
            throw Error(E(284));
        if (!t._owner)
            throw Error(E(290, A))
    }
    return A
}
function Ni(A, e) {
    throw A = Object.prototype.toString.call(e),
    Error(E(31, A === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : A))
}
function Nf(A) {
    var e = A._init;
    return e(A._payload)
}
function Jg(A) {
    function e(d, B) {
        if (A) {
            var h = d.deletions;
            h === null ? (d.deletions = [B],
            d.flags |= 16) : h.push(B)
        }
    }
    function t(d, B) {
        if (!A)
            return null;
        for (; B !== null; )
            e(d, B),
            B = B.sibling;
        return null
    }
    function r(d, B) {
        for (d = new Map; B !== null; )
            B.key !== null ? d.set(B.key, B) : d.set(B.index, B),
            B = B.sibling;
        return d
    }
    function n(d, B) {
        return d = Tt(d, B),
        d.index = 0,
        d.sibling = null,
        d
    }
    function i(d, B, h) {
        return d.index = h,
        A ? (h = d.alternate,
        h !== null ? (h = h.index,
        h < B ? (d.flags |= 2,
        B) : h) : (d.flags |= 2,
        B)) : (d.flags |= 1048576,
        B)
    }
    function o(d) {
        return A && d.alternate === null && (d.flags |= 2),
        d
    }
    function s(d, B, h, Q) {
        return B === null || B.tag !== 6 ? (B = Ga(h, d.mode, Q),
        B.return = d,
        B) : (B = n(B, h),
        B.return = d,
        B)
    }
    function a(d, B, h, Q) {
        var U = h.type;
        return U === Er ? u(d, B, h.props.children, Q, h.key) : B !== null && (B.elementType === U || typeof U == "object" && U !== null && U.$$typeof === gt && Nf(U) === B.type) ? (Q = n(B, h.props),
        Q.ref = dn(d, B, h),
        Q.return = d,
        Q) : (Q = Io(h.type, h.key, h.props, null, d.mode, Q),
        Q.ref = dn(d, B, h),
        Q.return = d,
        Q)
    }
    function l(d, B, h, Q) {
        return B === null || B.tag !== 4 || B.stateNode.containerInfo !== h.containerInfo || B.stateNode.implementation !== h.implementation ? (B = Xa(h, d.mode, Q),
        B.return = d,
        B) : (B = n(B, h.children || []),
        B.return = d,
        B)
    }
    function u(d, B, h, Q, U) {
        return B === null || B.tag !== 7 ? (B = Zt(h, d.mode, Q, U),
        B.return = d,
        B) : (B = n(B, h),
        B.return = d,
        B)
    }
    function c(d, B, h) {
        if (typeof B == "string" && B !== "" || typeof B == "number")
            return B = Ga("" + B, d.mode, h),
            B.return = d,
            B;
        if (typeof B == "object" && B !== null) {
            switch (B.$$typeof) {
            case xi:
                return h = Io(B.type, B.key, B.props, null, d.mode, h),
                h.ref = dn(d, null, B),
                h.return = d,
                h;
            case yr:
                return B = Xa(B, d.mode, h),
                B.return = d,
                B;
            case gt:
                var Q = B._init;
                return c(d, Q(B._payload), h)
            }
            if (vn(B) || ln(B))
                return B = Zt(B, d.mode, h, null),
                B.return = d,
                B;
            Ni(d, B)
        }
        return null
    }
    function f(d, B, h, Q) {
        var U = B !== null ? B.key : null;
        if (typeof h == "string" && h !== "" || typeof h == "number")
            return U !== null ? null : s(d, B, "" + h, Q);
        if (typeof h == "object" && h !== null) {
            switch (h.$$typeof) {
            case xi:
                return h.key === U ? a(d, B, h, Q) : null;
            case yr:
                return h.key === U ? l(d, B, h, Q) : null;
            case gt:
                return U = h._init,
                f(d, B, U(h._payload), Q)
            }
            if (vn(h) || ln(h))
                return U !== null ? null : u(d, B, h, Q, null);
            Ni(d, h)
        }
        return null
    }
    function w(d, B, h, Q, U) {
        if (typeof Q == "string" && Q !== "" || typeof Q == "number")
            return d = d.get(h) || null,
            s(B, d, "" + Q, U);
        if (typeof Q == "object" && Q !== null) {
            switch (Q.$$typeof) {
            case xi:
                return d = d.get(Q.key === null ? h : Q.key) || null,
                a(B, d, Q, U);
            case yr:
                return d = d.get(Q.key === null ? h : Q.key) || null,
                l(B, d, Q, U);
            case gt:
                var C = Q._init;
                return w(d, B, h, C(Q._payload), U)
            }
            if (vn(Q) || ln(Q))
                return d = d.get(h) || null,
                u(B, d, Q, U, null);
            Ni(B, Q)
        }
        return null
    }
    function p(d, B, h, Q) {
        for (var U = null, C = null, F = B, y = B = 0, H = null; F !== null && y < h.length; y++) {
            F.index > y ? (H = F,
            F = null) : H = F.sibling;
            var m = f(d, F, h[y], Q);
            if (m === null) {
                F === null && (F = H);
                break
            }
            A && F && m.alternate === null && e(d, F),
            B = i(m, B, y),
            C === null ? U = m : C.sibling = m,
            C = m,
            F = H
        }
        if (y === h.length)
            return t(d, F),
            iA && Pt(d, y),
            U;
        if (F === null) {
            for (; y < h.length; y++)
                F = c(d, h[y], Q),
                F !== null && (B = i(F, B, y),
                C === null ? U = F : C.sibling = F,
                C = F);
            return iA && Pt(d, y),
            U
        }
        for (F = r(d, F); y < h.length; y++)
            H = w(F, d, y, h[y], Q),
            H !== null && (A && H.alternate !== null && F.delete(H.key === null ? y : H.key),
            B = i(H, B, y),
            C === null ? U = H : C.sibling = H,
            C = H);
        return A && F.forEach(function(R) {
            return e(d, R)
        }),
        iA && Pt(d, y),
        U
    }
    function g(d, B, h, Q) {
        var U = ln(h);
        if (typeof U != "function")
            throw Error(E(150));
        if (h = U.call(h),
        h == null)
            throw Error(E(151));
        for (var C = U = null, F = B, y = B = 0, H = null, m = h.next(); F !== null && !m.done; y++,
        m = h.next()) {
            F.index > y ? (H = F,
            F = null) : H = F.sibling;
            var R = f(d, F, m.value, Q);
            if (R === null) {
                F === null && (F = H);
                break
            }
            A && F && R.alternate === null && e(d, F),
            B = i(R, B, y),
            C === null ? U = R : C.sibling = R,
            C = R,
            F = H
        }
        if (m.done)
            return t(d, F),
            iA && Pt(d, y),
            U;
        if (F === null) {
            for (; !m.done; y++,
            m = h.next())
                m = c(d, m.value, Q),
                m !== null && (B = i(m, B, y),
                C === null ? U = m : C.sibling = m,
                C = m);
            return iA && Pt(d, y),
            U
        }
        for (F = r(d, F); !m.done; y++,
        m = h.next())
            m = w(F, d, y, m.value, Q),
            m !== null && (A && m.alternate !== null && F.delete(m.key === null ? y : m.key),
            B = i(m, B, y),
            C === null ? U = m : C.sibling = m,
            C = m);
        return A && F.forEach(function(N) {
            return e(d, N)
        }),
        iA && Pt(d, y),
        U
    }
    function v(d, B, h, Q) {
        if (typeof h == "object" && h !== null && h.type === Er && h.key === null && (h = h.props.children),
        typeof h == "object" && h !== null) {
            switch (h.$$typeof) {
            case xi:
                A: {
                    for (var U = h.key, C = B; C !== null; ) {
                        if (C.key === U) {
                            if (U = h.type,
                            U === Er) {
                                if (C.tag === 7) {
                                    t(d, C.sibling),
                                    B = n(C, h.props.children),
                                    B.return = d,
                                    d = B;
                                    break A
                                }
                            } else if (C.elementType === U || typeof U == "object" && U !== null && U.$$typeof === gt && Nf(U) === C.type) {
                                t(d, C.sibling),
                                B = n(C, h.props),
                                B.ref = dn(d, C, h),
                                B.return = d,
                                d = B;
                                break A
                            }
                            t(d, C);
                            break
                        } else
                            e(d, C);
                        C = C.sibling
                    }
                    h.type === Er ? (B = Zt(h.props.children, d.mode, Q, h.key),
                    B.return = d,
                    d = B) : (Q = Io(h.type, h.key, h.props, null, d.mode, Q),
                    Q.ref = dn(d, B, h),
                    Q.return = d,
                    d = Q)
                }
                return o(d);
            case yr:
                A: {
                    for (C = h.key; B !== null; ) {
                        if (B.key === C)
                            if (B.tag === 4 && B.stateNode.containerInfo === h.containerInfo && B.stateNode.implementation === h.implementation) {
                                t(d, B.sibling),
                                B = n(B, h.children || []),
                                B.return = d,
                                d = B;
                                break A
                            } else {
                                t(d, B);
                                break
                            }
                        else
                            e(d, B);
                        B = B.sibling
                    }
                    B = Xa(h, d.mode, Q),
                    B.return = d,
                    d = B
                }
                return o(d);
            case gt:
                return C = h._init,
                v(d, B, C(h._payload), Q)
            }
            if (vn(h))
                return p(d, B, h, Q);
            if (ln(h))
                return g(d, B, h, Q);
            Ni(d, h)
        }
        return typeof h == "string" && h !== "" || typeof h == "number" ? (h = "" + h,
        B !== null && B.tag === 6 ? (t(d, B.sibling),
        B = n(B, h),
        B.return = d,
        d = B) : (t(d, B),
        B = Ga(h, d.mode, Q),
        B.return = d,
        d = B),
        o(d)) : t(d, B)
    }
    return v
}
var jr = Jg(!0)
  , $g = Jg(!1)
  , Ui = {}
  , Je = bt(Ui)
  , ni = bt(Ui)
  , ii = bt(Ui);
function Jt(A) {
    if (A === Ui)
        throw Error(E(174));
    return A
}
function tc(A, e) {
    switch (q(ii, e),
    q(ni, A),
    q(Je, Ui),
    A = e.nodeType,
    A) {
    case 9:
    case 11:
        e = (e = e.documentElement) ? e.namespaceURI : ml(null, "");
        break;
    default:
        A = A === 8 ? e.parentNode : e,
        e = A.namespaceURI || null,
        A = A.tagName,
        e = ml(e, A)
    }
    eA(Je),
    q(Je, e)
}
function Zr() {
    eA(Je),
    eA(ni),
    eA(ii)
}
function Yg(A) {
    Jt(ii.current);
    var e = Jt(Je.current)
      , t = ml(e, A.type);
    e !== t && (q(ni, A),
    q(Je, t))
}
function rc(A) {
    ni.current === A && (eA(Je),
    eA(ni))
}
var oA = bt(0);
function qo(A) {
    for (var e = A; e !== null; ) {
        if (e.tag === 13) {
            var t = e.memoizedState;
            if (t !== null && (t = t.dehydrated,
            t === null || t.data === "$?" || t.data === "$!"))
                return e
        } else if (e.tag === 19 && e.memoizedProps.revealOrder !== void 0) {
            if (e.flags & 128)
                return e
        } else if (e.child !== null) {
            e.child.return = e,
            e = e.child;
            continue
        }
        if (e === A)
            break;
        for (; e.sibling === null; ) {
            if (e.return === null || e.return === A)
                return null;
            e = e.return
        }
        e.sibling.return = e.return,
        e = e.sibling
    }
    return null
}
var Ra = [];
function nc() {
    for (var A = 0; A < Ra.length; A++)
        Ra[A]._workInProgressVersionPrimary = null;
    Ra.length = 0
}
var mo = ct.ReactCurrentDispatcher
  , ba = ct.ReactCurrentBatchConfig
  , rr = 0
  , sA = null
  , mA = null
  , IA = null
  , As = !1
  , bn = !1
  , oi = 0
  , vQ = 0;
function OA() {
    throw Error(E(321))
}
function ic(A, e) {
    if (e === null)
        return !1;
    for (var t = 0; t < e.length && t < A.length; t++)
        if (!be(A[t], e[t]))
            return !1;
    return !0
}
function oc(A, e, t, r, n, i) {
    if (rr = i,
    sA = e,
    e.memoizedState = null,
    e.updateQueue = null,
    e.lanes = 0,
    mo.current = A === null || A.memoizedState === null ? IQ : xQ,
    A = t(r, n),
    bn) {
        i = 0;
        do {
            if (bn = !1,
            oi = 0,
            25 <= i)
                throw Error(E(301));
            i += 1,
            IA = mA = null,
            e.updateQueue = null,
            mo.current = SQ,
            A = t(r, n)
        } while (bn)
    }
    if (mo.current = es,
    e = mA !== null && mA.next !== null,
    rr = 0,
    IA = mA = sA = null,
    As = !1,
    e)
        throw Error(E(300));
    return A
}
function sc() {
    var A = oi !== 0;
    return oi = 0,
    A
}
function Ve() {
    var A = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
    };
    return IA === null ? sA.memoizedState = IA = A : IA = IA.next = A,
    IA
}
function xe() {
    if (mA === null) {
        var A = sA.alternate;
        A = A !== null ? A.memoizedState : null
    } else
        A = mA.next;
    var e = IA === null ? sA.memoizedState : IA.next;
    if (e !== null)
        IA = e,
        mA = A;
    else {
        if (A === null)
            throw Error(E(310));
        mA = A,
        A = {
            memoizedState: mA.memoizedState,
            baseState: mA.baseState,
            baseQueue: mA.baseQueue,
            queue: mA.queue,
            next: null
        },
        IA === null ? sA.memoizedState = IA = A : IA = IA.next = A
    }
    return IA
}
function si(A, e) {
    return typeof e == "function" ? e(A) : e
}
function Na(A) {
    var e = xe()
      , t = e.queue;
    if (t === null)
        throw Error(E(311));
    t.lastRenderedReducer = A;
    var r = mA
      , n = r.baseQueue
      , i = t.pending;
    if (i !== null) {
        if (n !== null) {
            var o = n.next;
            n.next = i.next,
            i.next = o
        }
        r.baseQueue = n = i,
        t.pending = null
    }
    if (n !== null) {
        i = n.next,
        r = r.baseState;
        var s = o = null
          , a = null
          , l = i;
        do {
            var u = l.lane;
            if ((rr & u) === u)
                a !== null && (a = a.next = {
                    lane: 0,
                    action: l.action,
                    hasEagerState: l.hasEagerState,
                    eagerState: l.eagerState,
                    next: null
                }),
                r = l.hasEagerState ? l.eagerState : A(r, l.action);
            else {
                var c = {
                    lane: u,
                    action: l.action,
                    hasEagerState: l.hasEagerState,
                    eagerState: l.eagerState,
                    next: null
                };
                a === null ? (s = a = c,
                o = r) : a = a.next = c,
                sA.lanes |= u,
                nr |= u
            }
            l = l.next
        } while (l !== null && l !== i);
        a === null ? o = r : a.next = s,
        be(r, e.memoizedState) || ($A = !0),
        e.memoizedState = r,
        e.baseState = o,
        e.baseQueue = a,
        t.lastRenderedState = r
    }
    if (A = t.interleaved,
    A !== null) {
        n = A;
        do
            i = n.lane,
            sA.lanes |= i,
            nr |= i,
            n = n.next;
        while (n !== A)
    } else
        n === null && (t.lanes = 0);
    return [e.memoizedState, t.dispatch]
}
function _a(A) {
    var e = xe()
      , t = e.queue;
    if (t === null)
        throw Error(E(311));
    t.lastRenderedReducer = A;
    var r = t.dispatch
      , n = t.pending
      , i = e.memoizedState;
    if (n !== null) {
        t.pending = null;
        var o = n = n.next;
        do
            i = A(i, o.action),
            o = o.next;
        while (o !== n);
        be(i, e.memoizedState) || ($A = !0),
        e.memoizedState = i,
        e.baseQueue === null && (e.baseState = i),
        t.lastRenderedState = i
    }
    return [i, r]
}
function jg() {}
function Zg(A, e) {
    var t = sA
      , r = xe()
      , n = e()
      , i = !be(r.memoizedState, n);
    if (i && (r.memoizedState = n,
    $A = !0),
    r = r.queue,
    ac(ep.bind(null, t, r, A), [A]),
    r.getSnapshot !== e || i || IA !== null && IA.memoizedState.tag & 1) {
        if (t.flags |= 2048,
        ai(9, Ap.bind(null, t, r, n, e), void 0, null),
        xA === null)
            throw Error(E(349));
        rr & 30 || qg(t, e, n)
    }
    return n
}
function qg(A, e, t) {
    A.flags |= 16384,
    A = {
        getSnapshot: e,
        value: t
    },
    e = sA.updateQueue,
    e === null ? (e = {
        lastEffect: null,
        stores: null
    },
    sA.updateQueue = e,
    e.stores = [A]) : (t = e.stores,
    t === null ? e.stores = [A] : t.push(A))
}
function Ap(A, e, t, r) {
    e.value = t,
    e.getSnapshot = r,
    tp(e) && rp(A)
}
function ep(A, e, t) {
    return t(function() {
        tp(e) && rp(A)
    })
}
function tp(A) {
    var e = A.getSnapshot;
    A = A.value;
    try {
        var t = e();
        return !be(A, t)
    } catch {
        return !0
    }
}
function rp(A) {
    var e = at(A, 1);
    e !== null && Me(e, A, 1, -1)
}
function _f(A) {
    var e = Ve();
    return typeof A == "function" && (A = A()),
    e.memoizedState = e.baseState = A,
    A = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: si,
        lastRenderedState: A
    },
    e.queue = A,
    A = A.dispatch = HQ.bind(null, sA, A),
    [e.memoizedState, A]
}
function ai(A, e, t, r) {
    return A = {
        tag: A,
        create: e,
        destroy: t,
        deps: r,
        next: null
    },
    e = sA.updateQueue,
    e === null ? (e = {
        lastEffect: null,
        stores: null
    },
    sA.updateQueue = e,
    e.lastEffect = A.next = A) : (t = e.lastEffect,
    t === null ? e.lastEffect = A.next = A : (r = t.next,
    t.next = A,
    A.next = r,
    e.lastEffect = A)),
    A
}
function np() {
    return xe().memoizedState
}
function vo(A, e, t, r) {
    var n = Ve();
    sA.flags |= A,
    n.memoizedState = ai(1 | e, t, void 0, r === void 0 ? null : r)
}
function Hs(A, e, t, r) {
    var n = xe();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (mA !== null) {
        var o = mA.memoizedState;
        if (i = o.destroy,
        r !== null && ic(r, o.deps)) {
            n.memoizedState = ai(e, t, i, r);
            return
        }
    }
    sA.flags |= A,
    n.memoizedState = ai(1 | e, t, i, r)
}
function Pf(A, e) {
    return vo(8390656, 8, A, e)
}
function ac(A, e) {
    return Hs(2048, 8, A, e)
}
function ip(A, e) {
    return Hs(4, 2, A, e)
}
function op(A, e) {
    return Hs(4, 4, A, e)
}
function sp(A, e) {
    if (typeof e == "function")
        return A = A(),
        e(A),
        function() {
            e(null)
        }
        ;
    if (e != null)
        return A = A(),
        e.current = A,
        function() {
            e.current = null
        }
}
function ap(A, e, t) {
    return t = t != null ? t.concat([A]) : null,
    Hs(4, 4, sp.bind(null, e, A), t)
}
function lc() {}
function lp(A, e) {
    var t = xe();
    e = e === void 0 ? null : e;
    var r = t.memoizedState;
    return r !== null && e !== null && ic(e, r[1]) ? r[0] : (t.memoizedState = [A, e],
    A)
}
function up(A, e) {
    var t = xe();
    e = e === void 0 ? null : e;
    var r = t.memoizedState;
    return r !== null && e !== null && ic(e, r[1]) ? r[0] : (A = A(),
    t.memoizedState = [A, e],
    A)
}
function cp(A, e, t) {
    return rr & 21 ? (be(t, e) || (t = dg(),
    sA.lanes |= t,
    nr |= t,
    A.baseState = !0),
    e) : (A.baseState && (A.baseState = !1,
    $A = !0),
    A.memoizedState = t)
}
function yQ(A, e) {
    var t = J;
    J = t !== 0 && 4 > t ? t : 4,
    A(!0);
    var r = ba.transition;
    ba.transition = {};
    try {
        A(!1),
        e()
    } finally {
        J = t,
        ba.transition = r
    }
}
function fp() {
    return xe().memoizedState
}
function EQ(A, e, t) {
    var r = Kt(A);
    if (t = {
        lane: r,
        action: t,
        hasEagerState: !1,
        eagerState: null,
        next: null
    },
    Bp(A))
        dp(e, t);
    else if (t = Gg(A, e, t, r),
    t !== null) {
        var n = GA();
        Me(t, A, r, n),
        gp(t, e, r)
    }
}
function HQ(A, e, t) {
    var r = Kt(A)
      , n = {
        lane: r,
        action: t,
        hasEagerState: !1,
        eagerState: null,
        next: null
    };
    if (Bp(A))
        dp(e, n);
    else {
        var i = A.alternate;
        if (A.lanes === 0 && (i === null || i.lanes === 0) && (i = e.lastRenderedReducer,
        i !== null))
            try {
                var o = e.lastRenderedState
                  , s = i(o, t);
                if (n.hasEagerState = !0,
                n.eagerState = s,
                be(s, o)) {
                    var a = e.interleaved;
                    a === null ? (n.next = n,
                    Ac(e)) : (n.next = a.next,
                    a.next = n),
                    e.interleaved = n;
                    return
                }
            } catch {} finally {}
        t = Gg(A, e, n, r),
        t !== null && (n = GA(),
        Me(t, A, r, n),
        gp(t, e, r))
    }
}
function Bp(A) {
    var e = A.alternate;
    return A === sA || e !== null && e === sA
}
function dp(A, e) {
    bn = As = !0;
    var t = A.pending;
    t === null ? e.next = e : (e.next = t.next,
    t.next = e),
    A.pending = e
}
function gp(A, e, t) {
    if (t & 4194240) {
        var r = e.lanes;
        r &= A.pendingLanes,
        t |= r,
        e.lanes = t,
        Nu(A, t)
    }
}
var es = {
    readContext: Ie,
    useCallback: OA,
    useContext: OA,
    useEffect: OA,
    useImperativeHandle: OA,
    useInsertionEffect: OA,
    useLayoutEffect: OA,
    useMemo: OA,
    useReducer: OA,
    useRef: OA,
    useState: OA,
    useDebugValue: OA,
    useDeferredValue: OA,
    useTransition: OA,
    useMutableSource: OA,
    useSyncExternalStore: OA,
    useId: OA,
    unstable_isNewReconciler: !1
}
  , IQ = {
    readContext: Ie,
    useCallback: function(A, e) {
        return Ve().memoizedState = [A, e === void 0 ? null : e],
        A
    },
    useContext: Ie,
    useEffect: Pf,
    useImperativeHandle: function(A, e, t) {
        return t = t != null ? t.concat([A]) : null,
        vo(4194308, 4, sp.bind(null, e, A), t)
    },
    useLayoutEffect: function(A, e) {
        return vo(4194308, 4, A, e)
    },
    useInsertionEffect: function(A, e) {
        return vo(4, 2, A, e)
    },
    useMemo: function(A, e) {
        var t = Ve();
        return e = e === void 0 ? null : e,
        A = A(),
        t.memoizedState = [A, e],
        A
    },
    useReducer: function(A, e, t) {
        var r = Ve();
        return e = t !== void 0 ? t(e) : e,
        r.memoizedState = r.baseState = e,
        A = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: A,
            lastRenderedState: e
        },
        r.queue = A,
        A = A.dispatch = EQ.bind(null, sA, A),
        [r.memoizedState, A]
    },
    useRef: function(A) {
        var e = Ve();
        return A = {
            current: A
        },
        e.memoizedState = A
    },
    useState: _f,
    useDebugValue: lc,
    useDeferredValue: function(A) {
        return Ve().memoizedState = A
    },
    useTransition: function() {
        var A = _f(!1)
          , e = A[0];
        return A = yQ.bind(null, A[1]),
        Ve().memoizedState = A,
        [e, A]
    },
    useMutableSource: function() {},
    useSyncExternalStore: function(A, e, t) {
        var r = sA
          , n = Ve();
        if (iA) {
            if (t === void 0)
                throw Error(E(407));
            t = t()
        } else {
            if (t = e(),
            xA === null)
                throw Error(E(349));
            rr & 30 || qg(r, e, t)
        }
        n.memoizedState = t;
        var i = {
            value: t,
            getSnapshot: e
        };
        return n.queue = i,
        Pf(ep.bind(null, r, i, A), [A]),
        r.flags |= 2048,
        ai(9, Ap.bind(null, r, i, t, e), void 0, null),
        t
    },
    useId: function() {
        var A = Ve()
          , e = xA.identifierPrefix;
        if (iA) {
            var t = nt
              , r = rt;
            t = (r & ~(1 << 32 - Oe(r) - 1)).toString(32) + t,
            e = ":" + e + "R" + t,
            t = oi++,
            0 < t && (e += "H" + t.toString(32)),
            e += ":"
        } else
            t = vQ++,
            e = ":" + e + "r" + t.toString(32) + ":";
        return A.memoizedState = e
    },
    unstable_isNewReconciler: !1
}
  , xQ = {
    readContext: Ie,
    useCallback: lp,
    useContext: Ie,
    useEffect: ac,
    useImperativeHandle: ap,
    useInsertionEffect: ip,
    useLayoutEffect: op,
    useMemo: up,
    useReducer: Na,
    useRef: np,
    useState: function() {
        return Na(si)
    },
    useDebugValue: lc,
    useDeferredValue: function(A) {
        var e = xe();
        return cp(e, mA.memoizedState, A)
    },
    useTransition: function() {
        var A = Na(si)[0]
          , e = xe().memoizedState;
        return [A, e]
    },
    useMutableSource: jg,
    useSyncExternalStore: Zg,
    useId: fp,
    unstable_isNewReconciler: !1
}
  , SQ = {
    readContext: Ie,
    useCallback: lp,
    useContext: Ie,
    useEffect: ac,
    useImperativeHandle: ap,
    useInsertionEffect: ip,
    useLayoutEffect: op,
    useMemo: up,
    useReducer: _a,
    useRef: np,
    useState: function() {
        return _a(si)
    },
    useDebugValue: lc,
    useDeferredValue: function(A) {
        var e = xe();
        return mA === null ? e.memoizedState = A : cp(e, mA.memoizedState, A)
    },
    useTransition: function() {
        var A = _a(si)[0]
          , e = xe().memoizedState;
        return [A, e]
    },
    useMutableSource: jg,
    useSyncExternalStore: Zg,
    useId: fp,
    unstable_isNewReconciler: !1
};
function qr(A, e) {
    try {
        var t = ""
          , r = e;
        do
            t += nw(r),
            r = r.return;
        while (r);
        var n = t
    } catch (i) {
        n = `
Error generating stack: ` + i.message + `
` + i.stack
    }
    return {
        value: A,
        source: e,
        stack: n,
        digest: null
    }
}
function Pa(A, e, t) {
    return {
        value: A,
        source: null,
        stack: t ?? null,
        digest: e ?? null
    }
}
function zl(A, e) {
    try {
        console.error(e.value)
    } catch (t) {
        setTimeout(function() {
            throw t
        })
    }
}
var LQ = typeof WeakMap == "function" ? WeakMap : Map;
function pp(A, e, t) {
    t = it(-1, t),
    t.tag = 3,
    t.payload = {
        element: null
    };
    var r = e.value;
    return t.callback = function() {
        rs || (rs = !0,
        tu = r),
        zl(A, e)
    }
    ,
    t
}
function hp(A, e, t) {
    t = it(-1, t),
    t.tag = 3;
    var r = A.type.getDerivedStateFromError;
    if (typeof r == "function") {
        var n = e.value;
        t.payload = function() {
            return r(n)
        }
        ,
        t.callback = function() {
            zl(A, e)
        }
    }
    var i = A.stateNode;
    return i !== null && typeof i.componentDidCatch == "function" && (t.callback = function() {
        zl(A, e),
        typeof r != "function" && (Lt === null ? Lt = new Set([this]) : Lt.add(this));
        var o = e.stack;
        this.componentDidCatch(e.value, {
            componentStack: o !== null ? o : ""
        })
    }
    ),
    t
}
function Vf(A, e, t) {
    var r = A.pingCache;
    if (r === null) {
        r = A.pingCache = new LQ;
        var n = new Set;
        r.set(e, n)
    } else
        n = r.get(e),
        n === void 0 && (n = new Set,
        r.set(e, n));
    n.has(t) || (n.add(t),
    A = XQ.bind(null, A, e, t),
    e.then(A, A))
}
function Gf(A) {
    do {
        var e;
        if ((e = A.tag === 13) && (e = A.memoizedState,
        e = e !== null ? e.dehydrated !== null : !0),
        e)
            return A;
        A = A.return
    } while (A !== null);
    return null
}
function Xf(A, e, t, r, n) {
    return A.mode & 1 ? (A.flags |= 65536,
    A.lanes = n,
    A) : (A === e ? A.flags |= 65536 : (A.flags |= 128,
    t.flags |= 131072,
    t.flags &= -52805,
    t.tag === 1 && (t.alternate === null ? t.tag = 17 : (e = it(-1, 1),
    e.tag = 2,
    St(t, e, 1))),
    t.lanes |= 1),
    A)
}
var KQ = ct.ReactCurrentOwner
  , $A = !1;
function PA(A, e, t, r) {
    e.child = A === null ? $g(e, null, t, r) : jr(e, A.child, t, r)
}
function zf(A, e, t, r, n) {
    t = t.render;
    var i = e.ref;
    return Pr(e, n),
    r = oc(A, e, t, r, i, n),
    t = sc(),
    A !== null && !$A ? (e.updateQueue = A.updateQueue,
    e.flags &= -2053,
    A.lanes &= ~n,
    lt(A, e, n)) : (iA && t && Ju(e),
    e.flags |= 1,
    PA(A, e, r, n),
    e.child)
}
function Wf(A, e, t, r, n) {
    if (A === null) {
        var i = t.type;
        return typeof i == "function" && !hc(i) && i.defaultProps === void 0 && t.compare === null && t.defaultProps === void 0 ? (e.tag = 15,
        e.type = i,
        wp(A, e, i, r, n)) : (A = Io(t.type, null, r, e, e.mode, n),
        A.ref = e.ref,
        A.return = e,
        e.child = A)
    }
    if (i = A.child,
    !(A.lanes & n)) {
        var o = i.memoizedProps;
        if (t = t.compare,
        t = t !== null ? t : Ai,
        t(o, r) && A.ref === e.ref)
            return lt(A, e, n)
    }
    return e.flags |= 1,
    A = Tt(i, r),
    A.ref = e.ref,
    A.return = e,
    e.child = A
}
function wp(A, e, t, r, n) {
    if (A !== null) {
        var i = A.memoizedProps;
        if (Ai(i, r) && A.ref === e.ref)
            if ($A = !1,
            e.pendingProps = r = i,
            (A.lanes & n) !== 0)
                A.flags & 131072 && ($A = !0);
            else
                return e.lanes = A.lanes,
                lt(A, e, n)
    }
    return Wl(A, e, t, r, n)
}
function Qp(A, e, t) {
    var r = e.pendingProps
      , n = r.children
      , i = A !== null ? A.memoizedState : null;
    if (r.mode === "hidden")
        if (!(e.mode & 1))
            e.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            q(Or, re),
            re |= t;
        else {
            if (!(t & 1073741824))
                return A = i !== null ? i.baseLanes | t : t,
                e.lanes = e.childLanes = 1073741824,
                e.memoizedState = {
                    baseLanes: A,
                    cachePool: null,
                    transitions: null
                },
                e.updateQueue = null,
                q(Or, re),
                re |= A,
                null;
            e.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            r = i !== null ? i.baseLanes : t,
            q(Or, re),
            re |= r
        }
    else
        i !== null ? (r = i.baseLanes | t,
        e.memoizedState = null) : r = t,
        q(Or, re),
        re |= r;
    return PA(A, e, n, t),
    e.child
}
function Cp(A, e) {
    var t = e.ref;
    (A === null && t !== null || A !== null && A.ref !== t) && (e.flags |= 512,
    e.flags |= 2097152)
}
function Wl(A, e, t, r, n) {
    var i = jA(t) ? er : _A.current;
    return i = $r(e, i),
    Pr(e, n),
    t = oc(A, e, t, r, i, n),
    r = sc(),
    A !== null && !$A ? (e.updateQueue = A.updateQueue,
    e.flags &= -2053,
    A.lanes &= ~n,
    lt(A, e, n)) : (iA && r && Ju(e),
    e.flags |= 1,
    PA(A, e, t, n),
    e.child)
}
function Jf(A, e, t, r, n) {
    if (jA(t)) {
        var i = !0;
        Wo(e)
    } else
        i = !1;
    if (Pr(e, n),
    e.stateNode === null)
        yo(A, e),
        Wg(e, t, r),
        Xl(e, t, r, n),
        r = !0;
    else if (A === null) {
        var o = e.stateNode
          , s = e.memoizedProps;
        o.props = s;
        var a = o.context
          , l = t.contextType;
        typeof l == "object" && l !== null ? l = Ie(l) : (l = jA(t) ? er : _A.current,
        l = $r(e, l));
        var u = t.getDerivedStateFromProps
          , c = typeof u == "function" || typeof o.getSnapshotBeforeUpdate == "function";
        c || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (s !== r || a !== l) && bf(e, o, r, l),
        pt = !1;
        var f = e.memoizedState;
        o.state = f,
        Zo(e, r, o, n),
        a = e.memoizedState,
        s !== r || f !== a || YA.current || pt ? (typeof u == "function" && (Gl(e, t, u, r),
        a = e.memoizedState),
        (s = pt || Rf(e, t, s, r, f, a, l)) ? (c || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (typeof o.componentWillMount == "function" && o.componentWillMount(),
        typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()),
        typeof o.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof o.componentDidMount == "function" && (e.flags |= 4194308),
        e.memoizedProps = r,
        e.memoizedState = a),
        o.props = r,
        o.state = a,
        o.context = l,
        r = s) : (typeof o.componentDidMount == "function" && (e.flags |= 4194308),
        r = !1)
    } else {
        o = e.stateNode,
        Xg(A, e),
        s = e.memoizedProps,
        l = e.type === e.elementType ? s : Te(e.type, s),
        o.props = l,
        c = e.pendingProps,
        f = o.context,
        a = t.contextType,
        typeof a == "object" && a !== null ? a = Ie(a) : (a = jA(t) ? er : _A.current,
        a = $r(e, a));
        var w = t.getDerivedStateFromProps;
        (u = typeof w == "function" || typeof o.getSnapshotBeforeUpdate == "function") || typeof o.UNSAFE_componentWillReceiveProps != "function" && typeof o.componentWillReceiveProps != "function" || (s !== c || f !== a) && bf(e, o, r, a),
        pt = !1,
        f = e.memoizedState,
        o.state = f,
        Zo(e, r, o, n);
        var p = e.memoizedState;
        s !== c || f !== p || YA.current || pt ? (typeof w == "function" && (Gl(e, t, w, r),
        p = e.memoizedState),
        (l = pt || Rf(e, t, l, r, f, p, a) || !1) ? (u || typeof o.UNSAFE_componentWillUpdate != "function" && typeof o.componentWillUpdate != "function" || (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(r, p, a),
        typeof o.UNSAFE_componentWillUpdate == "function" && o.UNSAFE_componentWillUpdate(r, p, a)),
        typeof o.componentDidUpdate == "function" && (e.flags |= 4),
        typeof o.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof o.componentDidUpdate != "function" || s === A.memoizedProps && f === A.memoizedState || (e.flags |= 4),
        typeof o.getSnapshotBeforeUpdate != "function" || s === A.memoizedProps && f === A.memoizedState || (e.flags |= 1024),
        e.memoizedProps = r,
        e.memoizedState = p),
        o.props = r,
        o.state = p,
        o.context = a,
        r = l) : (typeof o.componentDidUpdate != "function" || s === A.memoizedProps && f === A.memoizedState || (e.flags |= 4),
        typeof o.getSnapshotBeforeUpdate != "function" || s === A.memoizedProps && f === A.memoizedState || (e.flags |= 1024),
        r = !1)
    }
    return Jl(A, e, t, r, i, n)
}
function Jl(A, e, t, r, n, i) {
    Cp(A, e);
    var o = (e.flags & 128) !== 0;
    if (!r && !o)
        return n && Tf(e, t, !1),
        lt(A, e, i);
    r = e.stateNode,
    KQ.current = e;
    var s = o && typeof t.getDerivedStateFromError != "function" ? null : r.render();
    return e.flags |= 1,
    A !== null && o ? (e.child = jr(e, A.child, null, i),
    e.child = jr(e, null, s, i)) : PA(A, e, s, i),
    e.memoizedState = r.state,
    n && Tf(e, t, !0),
    e.child
}
function Up(A) {
    var e = A.stateNode;
    e.pendingContext ? Kf(A, e.pendingContext, e.pendingContext !== e.context) : e.context && Kf(A, e.context, !1),
    tc(A, e.containerInfo)
}
function $f(A, e, t, r, n) {
    return Yr(),
    Yu(n),
    e.flags |= 256,
    PA(A, e, t, r),
    e.child
}
var $l = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
};
function Yl(A) {
    return {
        baseLanes: A,
        cachePool: null,
        transitions: null
    }
}
function Fp(A, e, t) {
    var r = e.pendingProps, n = oA.current, i = !1, o = (e.flags & 128) !== 0, s;
    if ((s = o) || (s = A !== null && A.memoizedState === null ? !1 : (n & 2) !== 0),
    s ? (i = !0,
    e.flags &= -129) : (A === null || A.memoizedState !== null) && (n |= 1),
    q(oA, n & 1),
    A === null)
        return Pl(e),
        A = e.memoizedState,
        A !== null && (A = A.dehydrated,
        A !== null) ? (e.mode & 1 ? A.data === "$!" ? e.lanes = 8 : e.lanes = 1073741824 : e.lanes = 1,
        null) : (o = r.children,
        A = r.fallback,
        i ? (r = e.mode,
        i = e.child,
        o = {
            mode: "hidden",
            children: o
        },
        !(r & 1) && i !== null ? (i.childLanes = 0,
        i.pendingProps = o) : i = Ss(o, r, 0, null),
        A = Zt(A, r, t, null),
        i.return = e,
        A.return = e,
        i.sibling = A,
        e.child = i,
        e.child.memoizedState = Yl(t),
        e.memoizedState = $l,
        A) : uc(e, o));
    if (n = A.memoizedState,
    n !== null && (s = n.dehydrated,
    s !== null))
        return TQ(A, e, o, r, s, n, t);
    if (i) {
        i = r.fallback,
        o = e.mode,
        n = A.child,
        s = n.sibling;
        var a = {
            mode: "hidden",
            children: r.children
        };
        return !(o & 1) && e.child !== n ? (r = e.child,
        r.childLanes = 0,
        r.pendingProps = a,
        e.deletions = null) : (r = Tt(n, a),
        r.subtreeFlags = n.subtreeFlags & 14680064),
        s !== null ? i = Tt(s, i) : (i = Zt(i, o, t, null),
        i.flags |= 2),
        i.return = e,
        r.return = e,
        r.sibling = i,
        e.child = r,
        r = i,
        i = e.child,
        o = A.child.memoizedState,
        o = o === null ? Yl(t) : {
            baseLanes: o.baseLanes | t,
            cachePool: null,
            transitions: o.transitions
        },
        i.memoizedState = o,
        i.childLanes = A.childLanes & ~t,
        e.memoizedState = $l,
        r
    }
    return i = A.child,
    A = i.sibling,
    r = Tt(i, {
        mode: "visible",
        children: r.children
    }),
    !(e.mode & 1) && (r.lanes = t),
    r.return = e,
    r.sibling = null,
    A !== null && (t = e.deletions,
    t === null ? (e.deletions = [A],
    e.flags |= 16) : t.push(A)),
    e.child = r,
    e.memoizedState = null,
    r
}
function uc(A, e) {
    return e = Ss({
        mode: "visible",
        children: e
    }, A.mode, 0, null),
    e.return = A,
    A.child = e
}
function _i(A, e, t, r) {
    return r !== null && Yu(r),
    jr(e, A.child, null, t),
    A = uc(e, e.pendingProps.children),
    A.flags |= 2,
    e.memoizedState = null,
    A
}
function TQ(A, e, t, r, n, i, o) {
    if (t)
        return e.flags & 256 ? (e.flags &= -257,
        r = Pa(Error(E(422))),
        _i(A, e, o, r)) : e.memoizedState !== null ? (e.child = A.child,
        e.flags |= 128,
        null) : (i = r.fallback,
        n = e.mode,
        r = Ss({
            mode: "visible",
            children: r.children
        }, n, 0, null),
        i = Zt(i, n, o, null),
        i.flags |= 2,
        r.return = e,
        i.return = e,
        r.sibling = i,
        e.child = r,
        e.mode & 1 && jr(e, A.child, null, o),
        e.child.memoizedState = Yl(o),
        e.memoizedState = $l,
        i);
    if (!(e.mode & 1))
        return _i(A, e, o, null);
    if (n.data === "$!") {
        if (r = n.nextSibling && n.nextSibling.dataset,
        r)
            var s = r.dgst;
        return r = s,
        i = Error(E(419)),
        r = Pa(i, r, void 0),
        _i(A, e, o, r)
    }
    if (s = (o & A.childLanes) !== 0,
    $A || s) {
        if (r = xA,
        r !== null) {
            switch (o & -o) {
            case 4:
                n = 2;
                break;
            case 16:
                n = 8;
                break;
            case 64:
            case 128:
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
            case 67108864:
                n = 32;
                break;
            case 536870912:
                n = 268435456;
                break;
            default:
                n = 0
            }
            n = n & (r.suspendedLanes | o) ? 0 : n,
            n !== 0 && n !== i.retryLane && (i.retryLane = n,
            at(A, n),
            Me(r, A, n, -1))
        }
        return pc(),
        r = Pa(Error(E(421))),
        _i(A, e, o, r)
    }
    return n.data === "$?" ? (e.flags |= 128,
    e.child = A.child,
    e = zQ.bind(null, A),
    n._reactRetry = e,
    null) : (A = i.treeContext,
    oe = xt(n.nextSibling),
    se = e,
    iA = !0,
    De = null,
    A !== null && (Ce[Ue++] = rt,
    Ce[Ue++] = nt,
    Ce[Ue++] = tr,
    rt = A.id,
    nt = A.overflow,
    tr = e),
    e = uc(e, r.children),
    e.flags |= 4096,
    e)
}
function Yf(A, e, t) {
    A.lanes |= e;
    var r = A.alternate;
    r !== null && (r.lanes |= e),
    Vl(A.return, e, t)
}
function Va(A, e, t, r, n) {
    var i = A.memoizedState;
    i === null ? A.memoizedState = {
        isBackwards: e,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: t,
        tailMode: n
    } : (i.isBackwards = e,
    i.rendering = null,
    i.renderingStartTime = 0,
    i.last = r,
    i.tail = t,
    i.tailMode = n)
}
function mp(A, e, t) {
    var r = e.pendingProps
      , n = r.revealOrder
      , i = r.tail;
    if (PA(A, e, r.children, t),
    r = oA.current,
    r & 2)
        r = r & 1 | 2,
        e.flags |= 128;
    else {
        if (A !== null && A.flags & 128)
            A: for (A = e.child; A !== null; ) {
                if (A.tag === 13)
                    A.memoizedState !== null && Yf(A, t, e);
                else if (A.tag === 19)
                    Yf(A, t, e);
                else if (A.child !== null) {
                    A.child.return = A,
                    A = A.child;
                    continue
                }
                if (A === e)
                    break A;
                for (; A.sibling === null; ) {
                    if (A.return === null || A.return === e)
                        break A;
                    A = A.return
                }
                A.sibling.return = A.return,
                A = A.sibling
            }
        r &= 1
    }
    if (q(oA, r),
    !(e.mode & 1))
        e.memoizedState = null;
    else
        switch (n) {
        case "forwards":
            for (t = e.child,
            n = null; t !== null; )
                A = t.alternate,
                A !== null && qo(A) === null && (n = t),
                t = t.sibling;
            t = n,
            t === null ? (n = e.child,
            e.child = null) : (n = t.sibling,
            t.sibling = null),
            Va(e, !1, n, t, i);
            break;
        case "backwards":
            for (t = null,
            n = e.child,
            e.child = null; n !== null; ) {
                if (A = n.alternate,
                A !== null && qo(A) === null) {
                    e.child = n;
                    break
                }
                A = n.sibling,
                n.sibling = t,
                t = n,
                n = A
            }
            Va(e, !0, t, null, i);
            break;
        case "together":
            Va(e, !1, null, null, void 0);
            break;
        default:
            e.memoizedState = null
        }
    return e.child
}
function yo(A, e) {
    !(e.mode & 1) && A !== null && (A.alternate = null,
    e.alternate = null,
    e.flags |= 2)
}
function lt(A, e, t) {
    if (A !== null && (e.dependencies = A.dependencies),
    nr |= e.lanes,
    !(t & e.childLanes))
        return null;
    if (A !== null && e.child !== A.child)
        throw Error(E(153));
    if (e.child !== null) {
        for (A = e.child,
        t = Tt(A, A.pendingProps),
        e.child = t,
        t.return = e; A.sibling !== null; )
            A = A.sibling,
            t = t.sibling = Tt(A, A.pendingProps),
            t.return = e;
        t.sibling = null
    }
    return e.child
}
function kQ(A, e, t) {
    switch (e.tag) {
    case 3:
        Up(e),
        Yr();
        break;
    case 5:
        Yg(e);
        break;
    case 1:
        jA(e.type) && Wo(e);
        break;
    case 4:
        tc(e, e.stateNode.containerInfo);
        break;
    case 10:
        var r = e.type._context
          , n = e.memoizedProps.value;
        q(Yo, r._currentValue),
        r._currentValue = n;
        break;
    case 13:
        if (r = e.memoizedState,
        r !== null)
            return r.dehydrated !== null ? (q(oA, oA.current & 1),
            e.flags |= 128,
            null) : t & e.child.childLanes ? Fp(A, e, t) : (q(oA, oA.current & 1),
            A = lt(A, e, t),
            A !== null ? A.sibling : null);
        q(oA, oA.current & 1);
        break;
    case 19:
        if (r = (t & e.childLanes) !== 0,
        A.flags & 128) {
            if (r)
                return mp(A, e, t);
            e.flags |= 128
        }
        if (n = e.memoizedState,
        n !== null && (n.rendering = null,
        n.tail = null,
        n.lastEffect = null),
        q(oA, oA.current),
        r)
            break;
        return null;
    case 22:
    case 23:
        return e.lanes = 0,
        Qp(A, e, t)
    }
    return lt(A, e, t)
}
var vp, jl, yp, Ep;
vp = function(A, e) {
    for (var t = e.child; t !== null; ) {
        if (t.tag === 5 || t.tag === 6)
            A.appendChild(t.stateNode);
        else if (t.tag !== 4 && t.child !== null) {
            t.child.return = t,
            t = t.child;
            continue
        }
        if (t === e)
            break;
        for (; t.sibling === null; ) {
            if (t.return === null || t.return === e)
                return;
            t = t.return
        }
        t.sibling.return = t.return,
        t = t.sibling
    }
}
;
jl = function() {}
;
yp = function(A, e, t, r) {
    var n = A.memoizedProps;
    if (n !== r) {
        A = e.stateNode,
        Jt(Je.current);
        var i = null;
        switch (t) {
        case "input":
            n = Ql(A, n),
            r = Ql(A, r),
            i = [];
            break;
        case "select":
            n = aA({}, n, {
                value: void 0
            }),
            r = aA({}, r, {
                value: void 0
            }),
            i = [];
            break;
        case "textarea":
            n = Fl(A, n),
            r = Fl(A, r),
            i = [];
            break;
        default:
            typeof n.onClick != "function" && typeof r.onClick == "function" && (A.onclick = Xo)
        }
        vl(t, r);
        var o;
        t = null;
        for (l in n)
            if (!r.hasOwnProperty(l) && n.hasOwnProperty(l) && n[l] != null)
                if (l === "style") {
                    var s = n[l];
                    for (o in s)
                        s.hasOwnProperty(o) && (t || (t = {}),
                        t[o] = "")
                } else
                    l !== "dangerouslySetInnerHTML" && l !== "children" && l !== "suppressContentEditableWarning" && l !== "suppressHydrationWarning" && l !== "autoFocus" && (Wn.hasOwnProperty(l) ? i || (i = []) : (i = i || []).push(l, null));
        for (l in r) {
            var a = r[l];
            if (s = n != null ? n[l] : void 0,
            r.hasOwnProperty(l) && a !== s && (a != null || s != null))
                if (l === "style")
                    if (s) {
                        for (o in s)
                            !s.hasOwnProperty(o) || a && a.hasOwnProperty(o) || (t || (t = {}),
                            t[o] = "");
                        for (o in a)
                            a.hasOwnProperty(o) && s[o] !== a[o] && (t || (t = {}),
                            t[o] = a[o])
                    } else
                        t || (i || (i = []),
                        i.push(l, t)),
                        t = a;
                else
                    l === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0,
                    s = s ? s.__html : void 0,
                    a != null && s !== a && (i = i || []).push(l, a)) : l === "children" ? typeof a != "string" && typeof a != "number" || (i = i || []).push(l, "" + a) : l !== "suppressContentEditableWarning" && l !== "suppressHydrationWarning" && (Wn.hasOwnProperty(l) ? (a != null && l === "onScroll" && AA("scroll", A),
                    i || s === a || (i = [])) : (i = i || []).push(l, a))
        }
        t && (i = i || []).push("style", t);
        var l = i;
        (e.updateQueue = l) && (e.flags |= 4)
    }
}
;
Ep = function(A, e, t, r) {
    t !== r && (e.flags |= 4)
}
;
function gn(A, e) {
    if (!iA)
        switch (A.tailMode) {
        case "hidden":
            e = A.tail;
            for (var t = null; e !== null; )
                e.alternate !== null && (t = e),
                e = e.sibling;
            t === null ? A.tail = null : t.sibling = null;
            break;
        case "collapsed":
            t = A.tail;
            for (var r = null; t !== null; )
                t.alternate !== null && (r = t),
                t = t.sibling;
            r === null ? e || A.tail === null ? A.tail = null : A.tail.sibling = null : r.sibling = null
        }
}
function MA(A) {
    var e = A.alternate !== null && A.alternate.child === A.child
      , t = 0
      , r = 0;
    if (e)
        for (var n = A.child; n !== null; )
            t |= n.lanes | n.childLanes,
            r |= n.subtreeFlags & 14680064,
            r |= n.flags & 14680064,
            n.return = A,
            n = n.sibling;
    else
        for (n = A.child; n !== null; )
            t |= n.lanes | n.childLanes,
            r |= n.subtreeFlags,
            r |= n.flags,
            n.return = A,
            n = n.sibling;
    return A.subtreeFlags |= r,
    A.childLanes = t,
    e
}
function DQ(A, e, t) {
    var r = e.pendingProps;
    switch ($u(e),
    e.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
        return MA(e),
        null;
    case 1:
        return jA(e.type) && zo(),
        MA(e),
        null;
    case 3:
        return r = e.stateNode,
        Zr(),
        eA(YA),
        eA(_A),
        nc(),
        r.pendingContext && (r.context = r.pendingContext,
        r.pendingContext = null),
        (A === null || A.child === null) && (bi(e) ? e.flags |= 4 : A === null || A.memoizedState.isDehydrated && !(e.flags & 256) || (e.flags |= 1024,
        De !== null && (iu(De),
        De = null))),
        jl(A, e),
        MA(e),
        null;
    case 5:
        rc(e);
        var n = Jt(ii.current);
        if (t = e.type,
        A !== null && e.stateNode != null)
            yp(A, e, t, r, n),
            A.ref !== e.ref && (e.flags |= 512,
            e.flags |= 2097152);
        else {
            if (!r) {
                if (e.stateNode === null)
                    throw Error(E(166));
                return MA(e),
                null
            }
            if (A = Jt(Je.current),
            bi(e)) {
                r = e.stateNode,
                t = e.type;
                var i = e.memoizedProps;
                switch (r[ze] = e,
                r[ri] = i,
                A = (e.mode & 1) !== 0,
                t) {
                case "dialog":
                    AA("cancel", r),
                    AA("close", r);
                    break;
                case "iframe":
                case "object":
                case "embed":
                    AA("load", r);
                    break;
                case "video":
                case "audio":
                    for (n = 0; n < En.length; n++)
                        AA(En[n], r);
                    break;
                case "source":
                    AA("error", r);
                    break;
                case "img":
                case "image":
                case "link":
                    AA("error", r),
                    AA("load", r);
                    break;
                case "details":
                    AA("toggle", r);
                    break;
                case "input":
                    nf(r, i),
                    AA("invalid", r);
                    break;
                case "select":
                    r._wrapperState = {
                        wasMultiple: !!i.multiple
                    },
                    AA("invalid", r);
                    break;
                case "textarea":
                    sf(r, i),
                    AA("invalid", r)
                }
                vl(t, i),
                n = null;
                for (var o in i)
                    if (i.hasOwnProperty(o)) {
                        var s = i[o];
                        o === "children" ? typeof s == "string" ? r.textContent !== s && (i.suppressHydrationWarning !== !0 && Ri(r.textContent, s, A),
                        n = ["children", s]) : typeof s == "number" && r.textContent !== "" + s && (i.suppressHydrationWarning !== !0 && Ri(r.textContent, s, A),
                        n = ["children", "" + s]) : Wn.hasOwnProperty(o) && s != null && o === "onScroll" && AA("scroll", r)
                    }
                switch (t) {
                case "input":
                    Si(r),
                    of(r, i, !0);
                    break;
                case "textarea":
                    Si(r),
                    af(r);
                    break;
                case "select":
                case "option":
                    break;
                default:
                    typeof i.onClick == "function" && (r.onclick = Xo)
                }
                r = n,
                e.updateQueue = r,
                r !== null && (e.flags |= 4)
            } else {
                o = n.nodeType === 9 ? n : n.ownerDocument,
                A === "http://www.w3.org/1999/xhtml" && (A = qd(t)),
                A === "http://www.w3.org/1999/xhtml" ? t === "script" ? (A = o.createElement("div"),
                A.innerHTML = "<script><\/script>",
                A = A.removeChild(A.firstChild)) : typeof r.is == "string" ? A = o.createElement(t, {
                    is: r.is
                }) : (A = o.createElement(t),
                t === "select" && (o = A,
                r.multiple ? o.multiple = !0 : r.size && (o.size = r.size))) : A = o.createElementNS(A, t),
                A[ze] = e,
                A[ri] = r,
                vp(A, e, !1, !1),
                e.stateNode = A;
                A: {
                    switch (o = yl(t, r),
                    t) {
                    case "dialog":
                        AA("cancel", A),
                        AA("close", A),
                        n = r;
                        break;
                    case "iframe":
                    case "object":
                    case "embed":
                        AA("load", A),
                        n = r;
                        break;
                    case "video":
                    case "audio":
                        for (n = 0; n < En.length; n++)
                            AA(En[n], A);
                        n = r;
                        break;
                    case "source":
                        AA("error", A),
                        n = r;
                        break;
                    case "img":
                    case "image":
                    case "link":
                        AA("error", A),
                        AA("load", A),
                        n = r;
                        break;
                    case "details":
                        AA("toggle", A),
                        n = r;
                        break;
                    case "input":
                        nf(A, r),
                        n = Ql(A, r),
                        AA("invalid", A);
                        break;
                    case "option":
                        n = r;
                        break;
                    case "select":
                        A._wrapperState = {
                            wasMultiple: !!r.multiple
                        },
                        n = aA({}, r, {
                            value: void 0
                        }),
                        AA("invalid", A);
                        break;
                    case "textarea":
                        sf(A, r),
                        n = Fl(A, r),
                        AA("invalid", A);
                        break;
                    default:
                        n = r
                    }
                    vl(t, n),
                    s = n;
                    for (i in s)
                        if (s.hasOwnProperty(i)) {
                            var a = s[i];
                            i === "style" ? tg(A, a) : i === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0,
                            a != null && Ag(A, a)) : i === "children" ? typeof a == "string" ? (t !== "textarea" || a !== "") && Jn(A, a) : typeof a == "number" && Jn(A, "" + a) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (Wn.hasOwnProperty(i) ? a != null && i === "onScroll" && AA("scroll", A) : a != null && ku(A, i, a, o))
                        }
                    switch (t) {
                    case "input":
                        Si(A),
                        of(A, r, !1);
                        break;
                    case "textarea":
                        Si(A),
                        af(A);
                        break;
                    case "option":
                        r.value != null && A.setAttribute("value", "" + Dt(r.value));
                        break;
                    case "select":
                        A.multiple = !!r.multiple,
                        i = r.value,
                        i != null ? Rr(A, !!r.multiple, i, !1) : r.defaultValue != null && Rr(A, !!r.multiple, r.defaultValue, !0);
                        break;
                    default:
                        typeof n.onClick == "function" && (A.onclick = Xo)
                    }
                    switch (t) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        r = !!r.autoFocus;
                        break A;
                    case "img":
                        r = !0;
                        break A;
                    default:
                        r = !1
                    }
                }
                r && (e.flags |= 4)
            }
            e.ref !== null && (e.flags |= 512,
            e.flags |= 2097152)
        }
        return MA(e),
        null;
    case 6:
        if (A && e.stateNode != null)
            Ep(A, e, A.memoizedProps, r);
        else {
            if (typeof r != "string" && e.stateNode === null)
                throw Error(E(166));
            if (t = Jt(ii.current),
            Jt(Je.current),
            bi(e)) {
                if (r = e.stateNode,
                t = e.memoizedProps,
                r[ze] = e,
                (i = r.nodeValue !== t) && (A = se,
                A !== null))
                    switch (A.tag) {
                    case 3:
                        Ri(r.nodeValue, t, (A.mode & 1) !== 0);
                        break;
                    case 5:
                        A.memoizedProps.suppressHydrationWarning !== !0 && Ri(r.nodeValue, t, (A.mode & 1) !== 0)
                    }
                i && (e.flags |= 4)
            } else
                r = (t.nodeType === 9 ? t : t.ownerDocument).createTextNode(r),
                r[ze] = e,
                e.stateNode = r
        }
        return MA(e),
        null;
    case 13:
        if (eA(oA),
        r = e.memoizedState,
        A === null || A.memoizedState !== null && A.memoizedState.dehydrated !== null) {
            if (iA && oe !== null && e.mode & 1 && !(e.flags & 128))
                Vg(),
                Yr(),
                e.flags |= 98560,
                i = !1;
            else if (i = bi(e),
            r !== null && r.dehydrated !== null) {
                if (A === null) {
                    if (!i)
                        throw Error(E(318));
                    if (i = e.memoizedState,
                    i = i !== null ? i.dehydrated : null,
                    !i)
                        throw Error(E(317));
                    i[ze] = e
                } else
                    Yr(),
                    !(e.flags & 128) && (e.memoizedState = null),
                    e.flags |= 4;
                MA(e),
                i = !1
            } else
                De !== null && (iu(De),
                De = null),
                i = !0;
            if (!i)
                return e.flags & 65536 ? e : null
        }
        return e.flags & 128 ? (e.lanes = t,
        e) : (r = r !== null,
        r !== (A !== null && A.memoizedState !== null) && r && (e.child.flags |= 8192,
        e.mode & 1 && (A === null || oA.current & 1 ? yA === 0 && (yA = 3) : pc())),
        e.updateQueue !== null && (e.flags |= 4),
        MA(e),
        null);
    case 4:
        return Zr(),
        jl(A, e),
        A === null && ei(e.stateNode.containerInfo),
        MA(e),
        null;
    case 10:
        return qu(e.type._context),
        MA(e),
        null;
    case 17:
        return jA(e.type) && zo(),
        MA(e),
        null;
    case 19:
        if (eA(oA),
        i = e.memoizedState,
        i === null)
            return MA(e),
            null;
        if (r = (e.flags & 128) !== 0,
        o = i.rendering,
        o === null)
            if (r)
                gn(i, !1);
            else {
                if (yA !== 0 || A !== null && A.flags & 128)
                    for (A = e.child; A !== null; ) {
                        if (o = qo(A),
                        o !== null) {
                            for (e.flags |= 128,
                            gn(i, !1),
                            r = o.updateQueue,
                            r !== null && (e.updateQueue = r,
                            e.flags |= 4),
                            e.subtreeFlags = 0,
                            r = t,
                            t = e.child; t !== null; )
                                i = t,
                                A = r,
                                i.flags &= 14680066,
                                o = i.alternate,
                                o === null ? (i.childLanes = 0,
                                i.lanes = A,
                                i.child = null,
                                i.subtreeFlags = 0,
                                i.memoizedProps = null,
                                i.memoizedState = null,
                                i.updateQueue = null,
                                i.dependencies = null,
                                i.stateNode = null) : (i.childLanes = o.childLanes,
                                i.lanes = o.lanes,
                                i.child = o.child,
                                i.subtreeFlags = 0,
                                i.deletions = null,
                                i.memoizedProps = o.memoizedProps,
                                i.memoizedState = o.memoizedState,
                                i.updateQueue = o.updateQueue,
                                i.type = o.type,
                                A = o.dependencies,
                                i.dependencies = A === null ? null : {
                                    lanes: A.lanes,
                                    firstContext: A.firstContext
                                }),
                                t = t.sibling;
                            return q(oA, oA.current & 1 | 2),
                            e.child
                        }
                        A = A.sibling
                    }
                i.tail !== null && gA() > An && (e.flags |= 128,
                r = !0,
                gn(i, !1),
                e.lanes = 4194304)
            }
        else {
            if (!r)
                if (A = qo(o),
                A !== null) {
                    if (e.flags |= 128,
                    r = !0,
                    t = A.updateQueue,
                    t !== null && (e.updateQueue = t,
                    e.flags |= 4),
                    gn(i, !0),
                    i.tail === null && i.tailMode === "hidden" && !o.alternate && !iA)
                        return MA(e),
                        null
                } else
                    2 * gA() - i.renderingStartTime > An && t !== 1073741824 && (e.flags |= 128,
                    r = !0,
                    gn(i, !1),
                    e.lanes = 4194304);
            i.isBackwards ? (o.sibling = e.child,
            e.child = o) : (t = i.last,
            t !== null ? t.sibling = o : e.child = o,
            i.last = o)
        }
        return i.tail !== null ? (e = i.tail,
        i.rendering = e,
        i.tail = e.sibling,
        i.renderingStartTime = gA(),
        e.sibling = null,
        t = oA.current,
        q(oA, r ? t & 1 | 2 : t & 1),
        e) : (MA(e),
        null);
    case 22:
    case 23:
        return gc(),
        r = e.memoizedState !== null,
        A !== null && A.memoizedState !== null !== r && (e.flags |= 8192),
        r && e.mode & 1 ? re & 1073741824 && (MA(e),
        e.subtreeFlags & 6 && (e.flags |= 8192)) : MA(e),
        null;
    case 24:
        return null;
    case 25:
        return null
    }
    throw Error(E(156, e.tag))
}
function OQ(A, e) {
    switch ($u(e),
    e.tag) {
    case 1:
        return jA(e.type) && zo(),
        A = e.flags,
        A & 65536 ? (e.flags = A & -65537 | 128,
        e) : null;
    case 3:
        return Zr(),
        eA(YA),
        eA(_A),
        nc(),
        A = e.flags,
        A & 65536 && !(A & 128) ? (e.flags = A & -65537 | 128,
        e) : null;
    case 5:
        return rc(e),
        null;
    case 13:
        if (eA(oA),
        A = e.memoizedState,
        A !== null && A.dehydrated !== null) {
            if (e.alternate === null)
                throw Error(E(340));
            Yr()
        }
        return A = e.flags,
        A & 65536 ? (e.flags = A & -65537 | 128,
        e) : null;
    case 19:
        return eA(oA),
        null;
    case 4:
        return Zr(),
        null;
    case 10:
        return qu(e.type._context),
        null;
    case 22:
    case 23:
        return gc(),
        null;
    case 24:
        return null;
    default:
        return null
    }
}
var Pi = !1
  , NA = !1
  , MQ = typeof WeakSet == "function" ? WeakSet : Set
  , L = null;
function Dr(A, e) {
    var t = A.ref;
    if (t !== null)
        if (typeof t == "function")
            try {
                t(null)
            } catch (r) {
                cA(A, e, r)
            }
        else
            t.current = null
}
function Zl(A, e, t) {
    try {
        t()
    } catch (r) {
        cA(A, e, r)
    }
}
var jf = !1;
function RQ(A, e) {
    if (Dl = Po,
    A = Sg(),
    Wu(A)) {
        if ("selectionStart"in A)
            var t = {
                start: A.selectionStart,
                end: A.selectionEnd
            };
        else
            A: {
                t = (t = A.ownerDocument) && t.defaultView || window;
                var r = t.getSelection && t.getSelection();
                if (r && r.rangeCount !== 0) {
                    t = r.anchorNode;
                    var n = r.anchorOffset
                      , i = r.focusNode;
                    r = r.focusOffset;
                    try {
                        t.nodeType,
                        i.nodeType
                    } catch {
                        t = null;
                        break A
                    }
                    var o = 0
                      , s = -1
                      , a = -1
                      , l = 0
                      , u = 0
                      , c = A
                      , f = null;
                    e: for (; ; ) {
                        for (var w; c !== t || n !== 0 && c.nodeType !== 3 || (s = o + n),
                        c !== i || r !== 0 && c.nodeType !== 3 || (a = o + r),
                        c.nodeType === 3 && (o += c.nodeValue.length),
                        (w = c.firstChild) !== null; )
                            f = c,
                            c = w;
                        for (; ; ) {
                            if (c === A)
                                break e;
                            if (f === t && ++l === n && (s = o),
                            f === i && ++u === r && (a = o),
                            (w = c.nextSibling) !== null)
                                break;
                            c = f,
                            f = c.parentNode
                        }
                        c = w
                    }
                    t = s === -1 || a === -1 ? null : {
                        start: s,
                        end: a
                    }
                } else
                    t = null
            }
        t = t || {
            start: 0,
            end: 0
        }
    } else
        t = null;
    for (Ol = {
        focusedElem: A,
        selectionRange: t
    },
    Po = !1,
    L = e; L !== null; )
        if (e = L,
        A = e.child,
        (e.subtreeFlags & 1028) !== 0 && A !== null)
            A.return = e,
            L = A;
        else
            for (; L !== null; ) {
                e = L;
                try {
                    var p = e.alternate;
                    if (e.flags & 1024)
                        switch (e.tag) {
                        case 0:
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if (p !== null) {
                                var g = p.memoizedProps
                                  , v = p.memoizedState
                                  , d = e.stateNode
                                  , B = d.getSnapshotBeforeUpdate(e.elementType === e.type ? g : Te(e.type, g), v);
                                d.__reactInternalSnapshotBeforeUpdate = B
                            }
                            break;
                        case 3:
                            var h = e.stateNode.containerInfo;
                            h.nodeType === 1 ? h.textContent = "" : h.nodeType === 9 && h.documentElement && h.removeChild(h.documentElement);
                            break;
                        case 5:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            throw Error(E(163))
                        }
                } catch (Q) {
                    cA(e, e.return, Q)
                }
                if (A = e.sibling,
                A !== null) {
                    A.return = e.return,
                    L = A;
                    break
                }
                L = e.return
            }
    return p = jf,
    jf = !1,
    p
}
function Nn(A, e, t) {
    var r = e.updateQueue;
    if (r = r !== null ? r.lastEffect : null,
    r !== null) {
        var n = r = r.next;
        do {
            if ((n.tag & A) === A) {
                var i = n.destroy;
                n.destroy = void 0,
                i !== void 0 && Zl(e, t, i)
            }
            n = n.next
        } while (n !== r)
    }
}
function Is(A, e) {
    if (e = e.updateQueue,
    e = e !== null ? e.lastEffect : null,
    e !== null) {
        var t = e = e.next;
        do {
            if ((t.tag & A) === A) {
                var r = t.create;
                t.destroy = r()
            }
            t = t.next
        } while (t !== e)
    }
}
function ql(A) {
    var e = A.ref;
    if (e !== null) {
        var t = A.stateNode;
        switch (A.tag) {
        case 5:
            A = t;
            break;
        default:
            A = t
        }
        typeof e == "function" ? e(A) : e.current = A
    }
}
function Hp(A) {
    var e = A.alternate;
    e !== null && (A.alternate = null,
    Hp(e)),
    A.child = null,
    A.deletions = null,
    A.sibling = null,
    A.tag === 5 && (e = A.stateNode,
    e !== null && (delete e[ze],
    delete e[ri],
    delete e[bl],
    delete e[CQ],
    delete e[UQ])),
    A.stateNode = null,
    A.return = null,
    A.dependencies = null,
    A.memoizedProps = null,
    A.memoizedState = null,
    A.pendingProps = null,
    A.stateNode = null,
    A.updateQueue = null
}
function Ip(A) {
    return A.tag === 5 || A.tag === 3 || A.tag === 4
}
function Zf(A) {
    A: for (; ; ) {
        for (; A.sibling === null; ) {
            if (A.return === null || Ip(A.return))
                return null;
            A = A.return
        }
        for (A.sibling.return = A.return,
        A = A.sibling; A.tag !== 5 && A.tag !== 6 && A.tag !== 18; ) {
            if (A.flags & 2 || A.child === null || A.tag === 4)
                continue A;
            A.child.return = A,
            A = A.child
        }
        if (!(A.flags & 2))
            return A.stateNode
    }
}
function Au(A, e, t) {
    var r = A.tag;
    if (r === 5 || r === 6)
        A = A.stateNode,
        e ? t.nodeType === 8 ? t.parentNode.insertBefore(A, e) : t.insertBefore(A, e) : (t.nodeType === 8 ? (e = t.parentNode,
        e.insertBefore(A, t)) : (e = t,
        e.appendChild(A)),
        t = t._reactRootContainer,
        t != null || e.onclick !== null || (e.onclick = Xo));
    else if (r !== 4 && (A = A.child,
    A !== null))
        for (Au(A, e, t),
        A = A.sibling; A !== null; )
            Au(A, e, t),
            A = A.sibling
}
function eu(A, e, t) {
    var r = A.tag;
    if (r === 5 || r === 6)
        A = A.stateNode,
        e ? t.insertBefore(A, e) : t.appendChild(A);
    else if (r !== 4 && (A = A.child,
    A !== null))
        for (eu(A, e, t),
        A = A.sibling; A !== null; )
            eu(A, e, t),
            A = A.sibling
}
var LA = null
  , ke = !1;
function ft(A, e, t) {
    for (t = t.child; t !== null; )
        xp(A, e, t),
        t = t.sibling
}
function xp(A, e, t) {
    if (We && typeof We.onCommitFiberUnmount == "function")
        try {
            We.onCommitFiberUnmount(Cs, t)
        } catch {}
    switch (t.tag) {
    case 5:
        NA || Dr(t, e);
    case 6:
        var r = LA
          , n = ke;
        LA = null,
        ft(A, e, t),
        LA = r,
        ke = n,
        LA !== null && (ke ? (A = LA,
        t = t.stateNode,
        A.nodeType === 8 ? A.parentNode.removeChild(t) : A.removeChild(t)) : LA.removeChild(t.stateNode));
        break;
    case 18:
        LA !== null && (ke ? (A = LA,
        t = t.stateNode,
        A.nodeType === 8 ? Oa(A.parentNode, t) : A.nodeType === 1 && Oa(A, t),
        Zn(A)) : Oa(LA, t.stateNode));
        break;
    case 4:
        r = LA,
        n = ke,
        LA = t.stateNode.containerInfo,
        ke = !0,
        ft(A, e, t),
        LA = r,
        ke = n;
        break;
    case 0:
    case 11:
    case 14:
    case 15:
        if (!NA && (r = t.updateQueue,
        r !== null && (r = r.lastEffect,
        r !== null))) {
            n = r = r.next;
            do {
                var i = n
                  , o = i.destroy;
                i = i.tag,
                o !== void 0 && (i & 2 || i & 4) && Zl(t, e, o),
                n = n.next
            } while (n !== r)
        }
        ft(A, e, t);
        break;
    case 1:
        if (!NA && (Dr(t, e),
        r = t.stateNode,
        typeof r.componentWillUnmount == "function"))
            try {
                r.props = t.memoizedProps,
                r.state = t.memoizedState,
                r.componentWillUnmount()
            } catch (s) {
                cA(t, e, s)
            }
        ft(A, e, t);
        break;
    case 21:
        ft(A, e, t);
        break;
    case 22:
        t.mode & 1 ? (NA = (r = NA) || t.memoizedState !== null,
        ft(A, e, t),
        NA = r) : ft(A, e, t);
        break;
    default:
        ft(A, e, t)
    }
}
function qf(A) {
    var e = A.updateQueue;
    if (e !== null) {
        A.updateQueue = null;
        var t = A.stateNode;
        t === null && (t = A.stateNode = new MQ),
        e.forEach(function(r) {
            var n = WQ.bind(null, A, r);
            t.has(r) || (t.add(r),
            r.then(n, n))
        })
    }
}
function Le(A, e) {
    var t = e.deletions;
    if (t !== null)
        for (var r = 0; r < t.length; r++) {
            var n = t[r];
            try {
                var i = A
                  , o = e
                  , s = o;
                A: for (; s !== null; ) {
                    switch (s.tag) {
                    case 5:
                        LA = s.stateNode,
                        ke = !1;
                        break A;
                    case 3:
                        LA = s.stateNode.containerInfo,
                        ke = !0;
                        break A;
                    case 4:
                        LA = s.stateNode.containerInfo,
                        ke = !0;
                        break A
                    }
                    s = s.return
                }
                if (LA === null)
                    throw Error(E(160));
                xp(i, o, n),
                LA = null,
                ke = !1;
                var a = n.alternate;
                a !== null && (a.return = null),
                n.return = null
            } catch (l) {
                cA(n, e, l)
            }
        }
    if (e.subtreeFlags & 12854)
        for (e = e.child; e !== null; )
            Sp(e, A),
            e = e.sibling
}
function Sp(A, e) {
    var t = A.alternate
      , r = A.flags;
    switch (A.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
        if (Le(e, A),
        _e(A),
        r & 4) {
            try {
                Nn(3, A, A.return),
                Is(3, A)
            } catch (g) {
                cA(A, A.return, g)
            }
            try {
                Nn(5, A, A.return)
            } catch (g) {
                cA(A, A.return, g)
            }
        }
        break;
    case 1:
        Le(e, A),
        _e(A),
        r & 512 && t !== null && Dr(t, t.return);
        break;
    case 5:
        if (Le(e, A),
        _e(A),
        r & 512 && t !== null && Dr(t, t.return),
        A.flags & 32) {
            var n = A.stateNode;
            try {
                Jn(n, "")
            } catch (g) {
                cA(A, A.return, g)
            }
        }
        if (r & 4 && (n = A.stateNode,
        n != null)) {
            var i = A.memoizedProps
              , o = t !== null ? t.memoizedProps : i
              , s = A.type
              , a = A.updateQueue;
            if (A.updateQueue = null,
            a !== null)
                try {
                    s === "input" && i.type === "radio" && i.name != null && jd(n, i),
                    yl(s, o);
                    var l = yl(s, i);
                    for (o = 0; o < a.length; o += 2) {
                        var u = a[o]
                          , c = a[o + 1];
                        u === "style" ? tg(n, c) : u === "dangerouslySetInnerHTML" ? Ag(n, c) : u === "children" ? Jn(n, c) : ku(n, u, c, l)
                    }
                    switch (s) {
                    case "input":
                        Cl(n, i);
                        break;
                    case "textarea":
                        Zd(n, i);
                        break;
                    case "select":
                        var f = n._wrapperState.wasMultiple;
                        n._wrapperState.wasMultiple = !!i.multiple;
                        var w = i.value;
                        w != null ? Rr(n, !!i.multiple, w, !1) : f !== !!i.multiple && (i.defaultValue != null ? Rr(n, !!i.multiple, i.defaultValue, !0) : Rr(n, !!i.multiple, i.multiple ? [] : "", !1))
                    }
                    n[ri] = i
                } catch (g) {
                    cA(A, A.return, g)
                }
        }
        break;
    case 6:
        if (Le(e, A),
        _e(A),
        r & 4) {
            if (A.stateNode === null)
                throw Error(E(162));
            n = A.stateNode,
            i = A.memoizedProps;
            try {
                n.nodeValue = i
            } catch (g) {
                cA(A, A.return, g)
            }
        }
        break;
    case 3:
        if (Le(e, A),
        _e(A),
        r & 4 && t !== null && t.memoizedState.isDehydrated)
            try {
                Zn(e.containerInfo)
            } catch (g) {
                cA(A, A.return, g)
            }
        break;
    case 4:
        Le(e, A),
        _e(A);
        break;
    case 13:
        Le(e, A),
        _e(A),
        n = A.child,
        n.flags & 8192 && (i = n.memoizedState !== null,
        n.stateNode.isHidden = i,
        !i || n.alternate !== null && n.alternate.memoizedState !== null || (Bc = gA())),
        r & 4 && qf(A);
        break;
    case 22:
        if (u = t !== null && t.memoizedState !== null,
        A.mode & 1 ? (NA = (l = NA) || u,
        Le(e, A),
        NA = l) : Le(e, A),
        _e(A),
        r & 8192) {
            if (l = A.memoizedState !== null,
            (A.stateNode.isHidden = l) && !u && A.mode & 1)
                for (L = A,
                u = A.child; u !== null; ) {
                    for (c = L = u; L !== null; ) {
                        switch (f = L,
                        w = f.child,
                        f.tag) {
                        case 0:
                        case 11:
                        case 14:
                        case 15:
                            Nn(4, f, f.return);
                            break;
                        case 1:
                            Dr(f, f.return);
                            var p = f.stateNode;
                            if (typeof p.componentWillUnmount == "function") {
                                r = f,
                                t = f.return;
                                try {
                                    e = r,
                                    p.props = e.memoizedProps,
                                    p.state = e.memoizedState,
                                    p.componentWillUnmount()
                                } catch (g) {
                                    cA(r, t, g)
                                }
                            }
                            break;
                        case 5:
                            Dr(f, f.return);
                            break;
                        case 22:
                            if (f.memoizedState !== null) {
                                eB(c);
                                continue
                            }
                        }
                        w !== null ? (w.return = f,
                        L = w) : eB(c)
                    }
                    u = u.sibling
                }
            A: for (u = null,
            c = A; ; ) {
                if (c.tag === 5) {
                    if (u === null) {
                        u = c;
                        try {
                            n = c.stateNode,
                            l ? (i = n.style,
                            typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (s = c.stateNode,
                            a = c.memoizedProps.style,
                            o = a != null && a.hasOwnProperty("display") ? a.display : null,
                            s.style.display = eg("display", o))
                        } catch (g) {
                            cA(A, A.return, g)
                        }
                    }
                } else if (c.tag === 6) {
                    if (u === null)
                        try {
                            c.stateNode.nodeValue = l ? "" : c.memoizedProps
                        } catch (g) {
                            cA(A, A.return, g)
                        }
                } else if ((c.tag !== 22 && c.tag !== 23 || c.memoizedState === null || c === A) && c.child !== null) {
                    c.child.return = c,
                    c = c.child;
                    continue
                }
                if (c === A)
                    break A;
                for (; c.sibling === null; ) {
                    if (c.return === null || c.return === A)
                        break A;
                    u === c && (u = null),
                    c = c.return
                }
                u === c && (u = null),
                c.sibling.return = c.return,
                c = c.sibling
            }
        }
        break;
    case 19:
        Le(e, A),
        _e(A),
        r & 4 && qf(A);
        break;
    case 21:
        break;
    default:
        Le(e, A),
        _e(A)
    }
}
function _e(A) {
    var e = A.flags;
    if (e & 2) {
        try {
            A: {
                for (var t = A.return; t !== null; ) {
                    if (Ip(t)) {
                        var r = t;
                        break A
                    }
                    t = t.return
                }
                throw Error(E(160))
            }
            switch (r.tag) {
            case 5:
                var n = r.stateNode;
                r.flags & 32 && (Jn(n, ""),
                r.flags &= -33);
                var i = Zf(A);
                eu(A, i, n);
                break;
            case 3:
            case 4:
                var o = r.stateNode.containerInfo
                  , s = Zf(A);
                Au(A, s, o);
                break;
            default:
                throw Error(E(161))
            }
        } catch (a) {
            cA(A, A.return, a)
        }
        A.flags &= -3
    }
    e & 4096 && (A.flags &= -4097)
}
function bQ(A, e, t) {
    L = A,
    Lp(A)
}
function Lp(A, e, t) {
    for (var r = (A.mode & 1) !== 0; L !== null; ) {
        var n = L
          , i = n.child;
        if (n.tag === 22 && r) {
            var o = n.memoizedState !== null || Pi;
            if (!o) {
                var s = n.alternate
                  , a = s !== null && s.memoizedState !== null || NA;
                s = Pi;
                var l = NA;
                if (Pi = o,
                (NA = a) && !l)
                    for (L = n; L !== null; )
                        o = L,
                        a = o.child,
                        o.tag === 22 && o.memoizedState !== null ? tB(n) : a !== null ? (a.return = o,
                        L = a) : tB(n);
                for (; i !== null; )
                    L = i,
                    Lp(i),
                    i = i.sibling;
                L = n,
                Pi = s,
                NA = l
            }
            AB(A)
        } else
            n.subtreeFlags & 8772 && i !== null ? (i.return = n,
            L = i) : AB(A)
    }
}
function AB(A) {
    for (; L !== null; ) {
        var e = L;
        if (e.flags & 8772) {
            var t = e.alternate;
            try {
                if (e.flags & 8772)
                    switch (e.tag) {
                    case 0:
                    case 11:
                    case 15:
                        NA || Is(5, e);
                        break;
                    case 1:
                        var r = e.stateNode;
                        if (e.flags & 4 && !NA)
                            if (t === null)
                                r.componentDidMount();
                            else {
                                var n = e.elementType === e.type ? t.memoizedProps : Te(e.type, t.memoizedProps);
                                r.componentDidUpdate(n, t.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                            }
                        var i = e.updateQueue;
                        i !== null && Mf(e, i, r);
                        break;
                    case 3:
                        var o = e.updateQueue;
                        if (o !== null) {
                            if (t = null,
                            e.child !== null)
                                switch (e.child.tag) {
                                case 5:
                                    t = e.child.stateNode;
                                    break;
                                case 1:
                                    t = e.child.stateNode
                                }
                            Mf(e, o, t)
                        }
                        break;
                    case 5:
                        var s = e.stateNode;
                        if (t === null && e.flags & 4) {
                            t = s;
                            var a = e.memoizedProps;
                            switch (e.type) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                a.autoFocus && t.focus();
                                break;
                            case "img":
                                a.src && (t.src = a.src)
                            }
                        }
                        break;
                    case 6:
                        break;
                    case 4:
                        break;
                    case 12:
                        break;
                    case 13:
                        if (e.memoizedState === null) {
                            var l = e.alternate;
                            if (l !== null) {
                                var u = l.memoizedState;
                                if (u !== null) {
                                    var c = u.dehydrated;
                                    c !== null && Zn(c)
                                }
                            }
                        }
                        break;
                    case 19:
                    case 17:
                    case 21:
                    case 22:
                    case 23:
                    case 25:
                        break;
                    default:
                        throw Error(E(163))
                    }
                NA || e.flags & 512 && ql(e)
            } catch (f) {
                cA(e, e.return, f)
            }
        }
        if (e === A) {
            L = null;
            break
        }
        if (t = e.sibling,
        t !== null) {
            t.return = e.return,
            L = t;
            break
        }
        L = e.return
    }
}
function eB(A) {
    for (; L !== null; ) {
        var e = L;
        if (e === A) {
            L = null;
            break
        }
        var t = e.sibling;
        if (t !== null) {
            t.return = e.return,
            L = t;
            break
        }
        L = e.return
    }
}
function tB(A) {
    for (; L !== null; ) {
        var e = L;
        try {
            switch (e.tag) {
            case 0:
            case 11:
            case 15:
                var t = e.return;
                try {
                    Is(4, e)
                } catch (a) {
                    cA(e, t, a)
                }
                break;
            case 1:
                var r = e.stateNode;
                if (typeof r.componentDidMount == "function") {
                    var n = e.return;
                    try {
                        r.componentDidMount()
                    } catch (a) {
                        cA(e, n, a)
                    }
                }
                var i = e.return;
                try {
                    ql(e)
                } catch (a) {
                    cA(e, i, a)
                }
                break;
            case 5:
                var o = e.return;
                try {
                    ql(e)
                } catch (a) {
                    cA(e, o, a)
                }
            }
        } catch (a) {
            cA(e, e.return, a)
        }
        if (e === A) {
            L = null;
            break
        }
        var s = e.sibling;
        if (s !== null) {
            s.return = e.return,
            L = s;
            break
        }
        L = e.return
    }
}
var NQ = Math.ceil
  , ts = ct.ReactCurrentDispatcher
  , cc = ct.ReactCurrentOwner
  , He = ct.ReactCurrentBatchConfig
  , G = 0
  , xA = null
  , CA = null
  , kA = 0
  , re = 0
  , Or = bt(0)
  , yA = 0
  , li = null
  , nr = 0
  , xs = 0
  , fc = 0
  , _n = null
  , JA = null
  , Bc = 0
  , An = 1 / 0
  , et = null
  , rs = !1
  , tu = null
  , Lt = null
  , Vi = !1
  , Ft = null
  , ns = 0
  , Pn = 0
  , ru = null
  , Eo = -1
  , Ho = 0;
function GA() {
    return G & 6 ? gA() : Eo !== -1 ? Eo : Eo = gA()
}
function Kt(A) {
    return A.mode & 1 ? G & 2 && kA !== 0 ? kA & -kA : mQ.transition !== null ? (Ho === 0 && (Ho = dg()),
    Ho) : (A = J,
    A !== 0 || (A = window.event,
    A = A === void 0 ? 16 : Ug(A.type)),
    A) : 1
}
function Me(A, e, t, r) {
    if (50 < Pn)
        throw Pn = 0,
        ru = null,
        Error(E(185));
    wi(A, t, r),
    (!(G & 2) || A !== xA) && (A === xA && (!(G & 2) && (xs |= t),
    yA === 4 && Qt(A, kA)),
    ZA(A, r),
    t === 1 && G === 0 && !(e.mode & 1) && (An = gA() + 500,
    ys && Nt()))
}
function ZA(A, e) {
    var t = A.callbackNode;
    mw(A, e);
    var r = _o(A, A === xA ? kA : 0);
    if (r === 0)
        t !== null && cf(t),
        A.callbackNode = null,
        A.callbackPriority = 0;
    else if (e = r & -r,
    A.callbackPriority !== e) {
        if (t != null && cf(t),
        e === 1)
            A.tag === 0 ? FQ(rB.bind(null, A)) : Ng(rB.bind(null, A)),
            wQ(function() {
                !(G & 6) && Nt()
            }),
            t = null;
        else {
            switch (gg(r)) {
            case 1:
                t = bu;
                break;
            case 4:
                t = fg;
                break;
            case 16:
                t = No;
                break;
            case 536870912:
                t = Bg;
                break;
            default:
                t = No
            }
            t = bp(t, Kp.bind(null, A))
        }
        A.callbackPriority = e,
        A.callbackNode = t
    }
}
function Kp(A, e) {
    if (Eo = -1,
    Ho = 0,
    G & 6)
        throw Error(E(327));
    var t = A.callbackNode;
    if (Vr() && A.callbackNode !== t)
        return null;
    var r = _o(A, A === xA ? kA : 0);
    if (r === 0)
        return null;
    if (r & 30 || r & A.expiredLanes || e)
        e = is(A, r);
    else {
        e = r;
        var n = G;
        G |= 2;
        var i = kp();
        (xA !== A || kA !== e) && (et = null,
        An = gA() + 500,
        jt(A, e));
        do
            try {
                VQ();
                break
            } catch (s) {
                Tp(A, s)
            }
        while (!0);
        Zu(),
        ts.current = i,
        G = n,
        CA !== null ? e = 0 : (xA = null,
        kA = 0,
        e = yA)
    }
    if (e !== 0) {
        if (e === 2 && (n = Sl(A),
        n !== 0 && (r = n,
        e = nu(A, n))),
        e === 1)
            throw t = li,
            jt(A, 0),
            Qt(A, r),
            ZA(A, gA()),
            t;
        if (e === 6)
            Qt(A, r);
        else {
            if (n = A.current.alternate,
            !(r & 30) && !_Q(n) && (e = is(A, r),
            e === 2 && (i = Sl(A),
            i !== 0 && (r = i,
            e = nu(A, i))),
            e === 1))
                throw t = li,
                jt(A, 0),
                Qt(A, r),
                ZA(A, gA()),
                t;
            switch (A.finishedWork = n,
            A.finishedLanes = r,
            e) {
            case 0:
            case 1:
                throw Error(E(345));
            case 2:
                Vt(A, JA, et);
                break;
            case 3:
                if (Qt(A, r),
                (r & 130023424) === r && (e = Bc + 500 - gA(),
                10 < e)) {
                    if (_o(A, 0) !== 0)
                        break;
                    if (n = A.suspendedLanes,
                    (n & r) !== r) {
                        GA(),
                        A.pingedLanes |= A.suspendedLanes & n;
                        break
                    }
                    A.timeoutHandle = Rl(Vt.bind(null, A, JA, et), e);
                    break
                }
                Vt(A, JA, et);
                break;
            case 4:
                if (Qt(A, r),
                (r & 4194240) === r)
                    break;
                for (e = A.eventTimes,
                n = -1; 0 < r; ) {
                    var o = 31 - Oe(r);
                    i = 1 << o,
                    o = e[o],
                    o > n && (n = o),
                    r &= ~i
                }
                if (r = n,
                r = gA() - r,
                r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * NQ(r / 1960)) - r,
                10 < r) {
                    A.timeoutHandle = Rl(Vt.bind(null, A, JA, et), r);
                    break
                }
                Vt(A, JA, et);
                break;
            case 5:
                Vt(A, JA, et);
                break;
            default:
                throw Error(E(329))
            }
        }
    }
    return ZA(A, gA()),
    A.callbackNode === t ? Kp.bind(null, A) : null
}
function nu(A, e) {
    var t = _n;
    return A.current.memoizedState.isDehydrated && (jt(A, e).flags |= 256),
    A = is(A, e),
    A !== 2 && (e = JA,
    JA = t,
    e !== null && iu(e)),
    A
}
function iu(A) {
    JA === null ? JA = A : JA.push.apply(JA, A)
}
function _Q(A) {
    for (var e = A; ; ) {
        if (e.flags & 16384) {
            var t = e.updateQueue;
            if (t !== null && (t = t.stores,
            t !== null))
                for (var r = 0; r < t.length; r++) {
                    var n = t[r]
                      , i = n.getSnapshot;
                    n = n.value;
                    try {
                        if (!be(i(), n))
                            return !1
                    } catch {
                        return !1
                    }
                }
        }
        if (t = e.child,
        e.subtreeFlags & 16384 && t !== null)
            t.return = e,
            e = t;
        else {
            if (e === A)
                break;
            for (; e.sibling === null; ) {
                if (e.return === null || e.return === A)
                    return !0;
                e = e.return
            }
            e.sibling.return = e.return,
            e = e.sibling
        }
    }
    return !0
}
function Qt(A, e) {
    for (e &= ~fc,
    e &= ~xs,
    A.suspendedLanes |= e,
    A.pingedLanes &= ~e,
    A = A.expirationTimes; 0 < e; ) {
        var t = 31 - Oe(e)
          , r = 1 << t;
        A[t] = -1,
        e &= ~r
    }
}
function rB(A) {
    if (G & 6)
        throw Error(E(327));
    Vr();
    var e = _o(A, 0);
    if (!(e & 1))
        return ZA(A, gA()),
        null;
    var t = is(A, e);
    if (A.tag !== 0 && t === 2) {
        var r = Sl(A);
        r !== 0 && (e = r,
        t = nu(A, r))
    }
    if (t === 1)
        throw t = li,
        jt(A, 0),
        Qt(A, e),
        ZA(A, gA()),
        t;
    if (t === 6)
        throw Error(E(345));
    return A.finishedWork = A.current.alternate,
    A.finishedLanes = e,
    Vt(A, JA, et),
    ZA(A, gA()),
    null
}
function dc(A, e) {
    var t = G;
    G |= 1;
    try {
        return A(e)
    } finally {
        G = t,
        G === 0 && (An = gA() + 500,
        ys && Nt())
    }
}
function ir(A) {
    Ft !== null && Ft.tag === 0 && !(G & 6) && Vr();
    var e = G;
    G |= 1;
    var t = He.transition
      , r = J;
    try {
        if (He.transition = null,
        J = 1,
        A)
            return A()
    } finally {
        J = r,
        He.transition = t,
        G = e,
        !(G & 6) && Nt()
    }
}
function gc() {
    re = Or.current,
    eA(Or)
}
function jt(A, e) {
    A.finishedWork = null,
    A.finishedLanes = 0;
    var t = A.timeoutHandle;
    if (t !== -1 && (A.timeoutHandle = -1,
    hQ(t)),
    CA !== null)
        for (t = CA.return; t !== null; ) {
            var r = t;
            switch ($u(r),
            r.tag) {
            case 1:
                r = r.type.childContextTypes,
                r != null && zo();
                break;
            case 3:
                Zr(),
                eA(YA),
                eA(_A),
                nc();
                break;
            case 5:
                rc(r);
                break;
            case 4:
                Zr();
                break;
            case 13:
                eA(oA);
                break;
            case 19:
                eA(oA);
                break;
            case 10:
                qu(r.type._context);
                break;
            case 22:
            case 23:
                gc()
            }
            t = t.return
        }
    if (xA = A,
    CA = A = Tt(A.current, null),
    kA = re = e,
    yA = 0,
    li = null,
    fc = xs = nr = 0,
    JA = _n = null,
    Wt !== null) {
        for (e = 0; e < Wt.length; e++)
            if (t = Wt[e],
            r = t.interleaved,
            r !== null) {
                t.interleaved = null;
                var n = r.next
                  , i = t.pending;
                if (i !== null) {
                    var o = i.next;
                    i.next = n,
                    r.next = o
                }
                t.pending = r
            }
        Wt = null
    }
    return A
}
function Tp(A, e) {
    do {
        var t = CA;
        try {
            if (Zu(),
            mo.current = es,
            As) {
                for (var r = sA.memoizedState; r !== null; ) {
                    var n = r.queue;
                    n !== null && (n.pending = null),
                    r = r.next
                }
                As = !1
            }
            if (rr = 0,
            IA = mA = sA = null,
            bn = !1,
            oi = 0,
            cc.current = null,
            t === null || t.return === null) {
                yA = 1,
                li = e,
                CA = null;
                break
            }
            A: {
                var i = A
                  , o = t.return
                  , s = t
                  , a = e;
                if (e = kA,
                s.flags |= 32768,
                a !== null && typeof a == "object" && typeof a.then == "function") {
                    var l = a
                      , u = s
                      , c = u.tag;
                    if (!(u.mode & 1) && (c === 0 || c === 11 || c === 15)) {
                        var f = u.alternate;
                        f ? (u.updateQueue = f.updateQueue,
                        u.memoizedState = f.memoizedState,
                        u.lanes = f.lanes) : (u.updateQueue = null,
                        u.memoizedState = null)
                    }
                    var w = Gf(o);
                    if (w !== null) {
                        w.flags &= -257,
                        Xf(w, o, s, i, e),
                        w.mode & 1 && Vf(i, l, e),
                        e = w,
                        a = l;
                        var p = e.updateQueue;
                        if (p === null) {
                            var g = new Set;
                            g.add(a),
                            e.updateQueue = g
                        } else
                            p.add(a);
                        break A
                    } else {
                        if (!(e & 1)) {
                            Vf(i, l, e),
                            pc();
                            break A
                        }
                        a = Error(E(426))
                    }
                } else if (iA && s.mode & 1) {
                    var v = Gf(o);
                    if (v !== null) {
                        !(v.flags & 65536) && (v.flags |= 256),
                        Xf(v, o, s, i, e),
                        Yu(qr(a, s));
                        break A
                    }
                }
                i = a = qr(a, s),
                yA !== 4 && (yA = 2),
                _n === null ? _n = [i] : _n.push(i),
                i = o;
                do {
                    switch (i.tag) {
                    case 3:
                        i.flags |= 65536,
                        e &= -e,
                        i.lanes |= e;
                        var d = pp(i, a, e);
                        Of(i, d);
                        break A;
                    case 1:
                        s = a;
                        var B = i.type
                          , h = i.stateNode;
                        if (!(i.flags & 128) && (typeof B.getDerivedStateFromError == "function" || h !== null && typeof h.componentDidCatch == "function" && (Lt === null || !Lt.has(h)))) {
                            i.flags |= 65536,
                            e &= -e,
                            i.lanes |= e;
                            var Q = hp(i, s, e);
                            Of(i, Q);
                            break A
                        }
                    }
                    i = i.return
                } while (i !== null)
            }
            Op(t)
        } catch (U) {
            e = U,
            CA === t && t !== null && (CA = t = t.return);
            continue
        }
        break
    } while (!0)
}
function kp() {
    var A = ts.current;
    return ts.current = es,
    A === null ? es : A
}
function pc() {
    (yA === 0 || yA === 3 || yA === 2) && (yA = 4),
    xA === null || !(nr & 268435455) && !(xs & 268435455) || Qt(xA, kA)
}
function is(A, e) {
    var t = G;
    G |= 2;
    var r = kp();
    (xA !== A || kA !== e) && (et = null,
    jt(A, e));
    do
        try {
            PQ();
            break
        } catch (n) {
            Tp(A, n)
        }
    while (!0);
    if (Zu(),
    G = t,
    ts.current = r,
    CA !== null)
        throw Error(E(261));
    return xA = null,
    kA = 0,
    yA
}
function PQ() {
    for (; CA !== null; )
        Dp(CA)
}
function VQ() {
    for (; CA !== null && !dw(); )
        Dp(CA)
}
function Dp(A) {
    var e = Rp(A.alternate, A, re);
    A.memoizedProps = A.pendingProps,
    e === null ? Op(A) : CA = e,
    cc.current = null
}
function Op(A) {
    var e = A;
    do {
        var t = e.alternate;
        if (A = e.return,
        e.flags & 32768) {
            if (t = OQ(t, e),
            t !== null) {
                t.flags &= 32767,
                CA = t;
                return
            }
            if (A !== null)
                A.flags |= 32768,
                A.subtreeFlags = 0,
                A.deletions = null;
            else {
                yA = 6,
                CA = null;
                return
            }
        } else if (t = DQ(t, e, re),
        t !== null) {
            CA = t;
            return
        }
        if (e = e.sibling,
        e !== null) {
            CA = e;
            return
        }
        CA = e = A
    } while (e !== null);
    yA === 0 && (yA = 5)
}
function Vt(A, e, t) {
    var r = J
      , n = He.transition;
    try {
        He.transition = null,
        J = 1,
        GQ(A, e, t, r)
    } finally {
        He.transition = n,
        J = r
    }
    return null
}
function GQ(A, e, t, r) {
    do
        Vr();
    while (Ft !== null);
    if (G & 6)
        throw Error(E(327));
    t = A.finishedWork;
    var n = A.finishedLanes;
    if (t === null)
        return null;
    if (A.finishedWork = null,
    A.finishedLanes = 0,
    t === A.current)
        throw Error(E(177));
    A.callbackNode = null,
    A.callbackPriority = 0;
    var i = t.lanes | t.childLanes;
    if (vw(A, i),
    A === xA && (CA = xA = null,
    kA = 0),
    !(t.subtreeFlags & 2064) && !(t.flags & 2064) || Vi || (Vi = !0,
    bp(No, function() {
        return Vr(),
        null
    })),
    i = (t.flags & 15990) !== 0,
    t.subtreeFlags & 15990 || i) {
        i = He.transition,
        He.transition = null;
        var o = J;
        J = 1;
        var s = G;
        G |= 4,
        cc.current = null,
        RQ(A, t),
        Sp(t, A),
        uQ(Ol),
        Po = !!Dl,
        Ol = Dl = null,
        A.current = t,
        bQ(t),
        gw(),
        G = s,
        J = o,
        He.transition = i
    } else
        A.current = t;
    if (Vi && (Vi = !1,
    Ft = A,
    ns = n),
    i = A.pendingLanes,
    i === 0 && (Lt = null),
    ww(t.stateNode),
    ZA(A, gA()),
    e !== null)
        for (r = A.onRecoverableError,
        t = 0; t < e.length; t++)
            n = e[t],
            r(n.value, {
                componentStack: n.stack,
                digest: n.digest
            });
    if (rs)
        throw rs = !1,
        A = tu,
        tu = null,
        A;
    return ns & 1 && A.tag !== 0 && Vr(),
    i = A.pendingLanes,
    i & 1 ? A === ru ? Pn++ : (Pn = 0,
    ru = A) : Pn = 0,
    Nt(),
    null
}
function Vr() {
    if (Ft !== null) {
        var A = gg(ns)
          , e = He.transition
          , t = J;
        try {
            if (He.transition = null,
            J = 16 > A ? 16 : A,
            Ft === null)
                var r = !1;
            else {
                if (A = Ft,
                Ft = null,
                ns = 0,
                G & 6)
                    throw Error(E(331));
                var n = G;
                for (G |= 4,
                L = A.current; L !== null; ) {
                    var i = L
                      , o = i.child;
                    if (L.flags & 16) {
                        var s = i.deletions;
                        if (s !== null) {
                            for (var a = 0; a < s.length; a++) {
                                var l = s[a];
                                for (L = l; L !== null; ) {
                                    var u = L;
                                    switch (u.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        Nn(8, u, i)
                                    }
                                    var c = u.child;
                                    if (c !== null)
                                        c.return = u,
                                        L = c;
                                    else
                                        for (; L !== null; ) {
                                            u = L;
                                            var f = u.sibling
                                              , w = u.return;
                                            if (Hp(u),
                                            u === l) {
                                                L = null;
                                                break
                                            }
                                            if (f !== null) {
                                                f.return = w,
                                                L = f;
                                                break
                                            }
                                            L = w
                                        }
                                }
                            }
                            var p = i.alternate;
                            if (p !== null) {
                                var g = p.child;
                                if (g !== null) {
                                    p.child = null;
                                    do {
                                        var v = g.sibling;
                                        g.sibling = null,
                                        g = v
                                    } while (g !== null)
                                }
                            }
                            L = i
                        }
                    }
                    if (i.subtreeFlags & 2064 && o !== null)
                        o.return = i,
                        L = o;
                    else
                        A: for (; L !== null; ) {
                            if (i = L,
                            i.flags & 2048)
                                switch (i.tag) {
                                case 0:
                                case 11:
                                case 15:
                                    Nn(9, i, i.return)
                                }
                            var d = i.sibling;
                            if (d !== null) {
                                d.return = i.return,
                                L = d;
                                break A
                            }
                            L = i.return
                        }
                }
                var B = A.current;
                for (L = B; L !== null; ) {
                    o = L;
                    var h = o.child;
                    if (o.subtreeFlags & 2064 && h !== null)
                        h.return = o,
                        L = h;
                    else
                        A: for (o = B; L !== null; ) {
                            if (s = L,
                            s.flags & 2048)
                                try {
                                    switch (s.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        Is(9, s)
                                    }
                                } catch (U) {
                                    cA(s, s.return, U)
                                }
                            if (s === o) {
                                L = null;
                                break A
                            }
                            var Q = s.sibling;
                            if (Q !== null) {
                                Q.return = s.return,
                                L = Q;
                                break A
                            }
                            L = s.return
                        }
                }
                if (G = n,
                Nt(),
                We && typeof We.onPostCommitFiberRoot == "function")
                    try {
                        We.onPostCommitFiberRoot(Cs, A)
                    } catch {}
                r = !0
            }
            return r
        } finally {
            J = t,
            He.transition = e
        }
    }
    return !1
}
function nB(A, e, t) {
    e = qr(t, e),
    e = pp(A, e, 1),
    A = St(A, e, 1),
    e = GA(),
    A !== null && (wi(A, 1, e),
    ZA(A, e))
}
function cA(A, e, t) {
    if (A.tag === 3)
        nB(A, A, t);
    else
        for (; e !== null; ) {
            if (e.tag === 3) {
                nB(e, A, t);
                break
            } else if (e.tag === 1) {
                var r = e.stateNode;
                if (typeof e.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Lt === null || !Lt.has(r))) {
                    A = qr(t, A),
                    A = hp(e, A, 1),
                    e = St(e, A, 1),
                    A = GA(),
                    e !== null && (wi(e, 1, A),
                    ZA(e, A));
                    break
                }
            }
            e = e.return
        }
}
function XQ(A, e, t) {
    var r = A.pingCache;
    r !== null && r.delete(e),
    e = GA(),
    A.pingedLanes |= A.suspendedLanes & t,
    xA === A && (kA & t) === t && (yA === 4 || yA === 3 && (kA & 130023424) === kA && 500 > gA() - Bc ? jt(A, 0) : fc |= t),
    ZA(A, e)
}
function Mp(A, e) {
    e === 0 && (A.mode & 1 ? (e = Ti,
    Ti <<= 1,
    !(Ti & 130023424) && (Ti = 4194304)) : e = 1);
    var t = GA();
    A = at(A, e),
    A !== null && (wi(A, e, t),
    ZA(A, t))
}
function zQ(A) {
    var e = A.memoizedState
      , t = 0;
    e !== null && (t = e.retryLane),
    Mp(A, t)
}
function WQ(A, e) {
    var t = 0;
    switch (A.tag) {
    case 13:
        var r = A.stateNode
          , n = A.memoizedState;
        n !== null && (t = n.retryLane);
        break;
    case 19:
        r = A.stateNode;
        break;
    default:
        throw Error(E(314))
    }
    r !== null && r.delete(e),
    Mp(A, t)
}
var Rp;
Rp = function(A, e, t) {
    if (A !== null)
        if (A.memoizedProps !== e.pendingProps || YA.current)
            $A = !0;
        else {
            if (!(A.lanes & t) && !(e.flags & 128))
                return $A = !1,
                kQ(A, e, t);
            $A = !!(A.flags & 131072)
        }
    else
        $A = !1,
        iA && e.flags & 1048576 && _g(e, $o, e.index);
    switch (e.lanes = 0,
    e.tag) {
    case 2:
        var r = e.type;
        yo(A, e),
        A = e.pendingProps;
        var n = $r(e, _A.current);
        Pr(e, t),
        n = oc(null, e, r, A, n, t);
        var i = sc();
        return e.flags |= 1,
        typeof n == "object" && n !== null && typeof n.render == "function" && n.$$typeof === void 0 ? (e.tag = 1,
        e.memoizedState = null,
        e.updateQueue = null,
        jA(r) ? (i = !0,
        Wo(e)) : i = !1,
        e.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null,
        ec(e),
        n.updater = Es,
        e.stateNode = n,
        n._reactInternals = e,
        Xl(e, r, A, t),
        e = Jl(null, e, r, !0, i, t)) : (e.tag = 0,
        iA && i && Ju(e),
        PA(null, e, n, t),
        e = e.child),
        e;
    case 16:
        r = e.elementType;
        A: {
            switch (yo(A, e),
            A = e.pendingProps,
            n = r._init,
            r = n(r._payload),
            e.type = r,
            n = e.tag = $Q(r),
            A = Te(r, A),
            n) {
            case 0:
                e = Wl(null, e, r, A, t);
                break A;
            case 1:
                e = Jf(null, e, r, A, t);
                break A;
            case 11:
                e = zf(null, e, r, A, t);
                break A;
            case 14:
                e = Wf(null, e, r, Te(r.type, A), t);
                break A
            }
            throw Error(E(306, r, ""))
        }
        return e;
    case 0:
        return r = e.type,
        n = e.pendingProps,
        n = e.elementType === r ? n : Te(r, n),
        Wl(A, e, r, n, t);
    case 1:
        return r = e.type,
        n = e.pendingProps,
        n = e.elementType === r ? n : Te(r, n),
        Jf(A, e, r, n, t);
    case 3:
        A: {
            if (Up(e),
            A === null)
                throw Error(E(387));
            r = e.pendingProps,
            i = e.memoizedState,
            n = i.element,
            Xg(A, e),
            Zo(e, r, null, t);
            var o = e.memoizedState;
            if (r = o.element,
            i.isDehydrated)
                if (i = {
                    element: r,
                    isDehydrated: !1,
                    cache: o.cache,
                    pendingSuspenseBoundaries: o.pendingSuspenseBoundaries,
                    transitions: o.transitions
                },
                e.updateQueue.baseState = i,
                e.memoizedState = i,
                e.flags & 256) {
                    n = qr(Error(E(423)), e),
                    e = $f(A, e, r, t, n);
                    break A
                } else if (r !== n) {
                    n = qr(Error(E(424)), e),
                    e = $f(A, e, r, t, n);
                    break A
                } else
                    for (oe = xt(e.stateNode.containerInfo.firstChild),
                    se = e,
                    iA = !0,
                    De = null,
                    t = $g(e, null, r, t),
                    e.child = t; t; )
                        t.flags = t.flags & -3 | 4096,
                        t = t.sibling;
            else {
                if (Yr(),
                r === n) {
                    e = lt(A, e, t);
                    break A
                }
                PA(A, e, r, t)
            }
            e = e.child
        }
        return e;
    case 5:
        return Yg(e),
        A === null && Pl(e),
        r = e.type,
        n = e.pendingProps,
        i = A !== null ? A.memoizedProps : null,
        o = n.children,
        Ml(r, n) ? o = null : i !== null && Ml(r, i) && (e.flags |= 32),
        Cp(A, e),
        PA(A, e, o, t),
        e.child;
    case 6:
        return A === null && Pl(e),
        null;
    case 13:
        return Fp(A, e, t);
    case 4:
        return tc(e, e.stateNode.containerInfo),
        r = e.pendingProps,
        A === null ? e.child = jr(e, null, r, t) : PA(A, e, r, t),
        e.child;
    case 11:
        return r = e.type,
        n = e.pendingProps,
        n = e.elementType === r ? n : Te(r, n),
        zf(A, e, r, n, t);
    case 7:
        return PA(A, e, e.pendingProps, t),
        e.child;
    case 8:
        return PA(A, e, e.pendingProps.children, t),
        e.child;
    case 12:
        return PA(A, e, e.pendingProps.children, t),
        e.child;
    case 10:
        A: {
            if (r = e.type._context,
            n = e.pendingProps,
            i = e.memoizedProps,
            o = n.value,
            q(Yo, r._currentValue),
            r._currentValue = o,
            i !== null)
                if (be(i.value, o)) {
                    if (i.children === n.children && !YA.current) {
                        e = lt(A, e, t);
                        break A
                    }
                } else
                    for (i = e.child,
                    i !== null && (i.return = e); i !== null; ) {
                        var s = i.dependencies;
                        if (s !== null) {
                            o = i.child;
                            for (var a = s.firstContext; a !== null; ) {
                                if (a.context === r) {
                                    if (i.tag === 1) {
                                        a = it(-1, t & -t),
                                        a.tag = 2;
                                        var l = i.updateQueue;
                                        if (l !== null) {
                                            l = l.shared;
                                            var u = l.pending;
                                            u === null ? a.next = a : (a.next = u.next,
                                            u.next = a),
                                            l.pending = a
                                        }
                                    }
                                    i.lanes |= t,
                                    a = i.alternate,
                                    a !== null && (a.lanes |= t),
                                    Vl(i.return, t, e),
                                    s.lanes |= t;
                                    break
                                }
                                a = a.next
                            }
                        } else if (i.tag === 10)
                            o = i.type === e.type ? null : i.child;
                        else if (i.tag === 18) {
                            if (o = i.return,
                            o === null)
                                throw Error(E(341));
                            o.lanes |= t,
                            s = o.alternate,
                            s !== null && (s.lanes |= t),
                            Vl(o, t, e),
                            o = i.sibling
                        } else
                            o = i.child;
                        if (o !== null)
                            o.return = i;
                        else
                            for (o = i; o !== null; ) {
                                if (o === e) {
                                    o = null;
                                    break
                                }
                                if (i = o.sibling,
                                i !== null) {
                                    i.return = o.return,
                                    o = i;
                                    break
                                }
                                o = o.return
                            }
                        i = o
                    }
            PA(A, e, n.children, t),
            e = e.child
        }
        return e;
    case 9:
        return n = e.type,
        r = e.pendingProps.children,
        Pr(e, t),
        n = Ie(n),
        r = r(n),
        e.flags |= 1,
        PA(A, e, r, t),
        e.child;
    case 14:
        return r = e.type,
        n = Te(r, e.pendingProps),
        n = Te(r.type, n),
        Wf(A, e, r, n, t);
    case 15:
        return wp(A, e, e.type, e.pendingProps, t);
    case 17:
        return r = e.type,
        n = e.pendingProps,
        n = e.elementType === r ? n : Te(r, n),
        yo(A, e),
        e.tag = 1,
        jA(r) ? (A = !0,
        Wo(e)) : A = !1,
        Pr(e, t),
        Wg(e, r, n),
        Xl(e, r, n, t),
        Jl(null, e, r, !0, A, t);
    case 19:
        return mp(A, e, t);
    case 22:
        return Qp(A, e, t)
    }
    throw Error(E(156, e.tag))
}
;
function bp(A, e) {
    return cg(A, e)
}
function JQ(A, e, t, r) {
    this.tag = A,
    this.key = t,
    this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
    this.index = 0,
    this.ref = null,
    this.pendingProps = e,
    this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
    this.mode = r,
    this.subtreeFlags = this.flags = 0,
    this.deletions = null,
    this.childLanes = this.lanes = 0,
    this.alternate = null
}
function ve(A, e, t, r) {
    return new JQ(A,e,t,r)
}
function hc(A) {
    return A = A.prototype,
    !(!A || !A.isReactComponent)
}
function $Q(A) {
    if (typeof A == "function")
        return hc(A) ? 1 : 0;
    if (A != null) {
        if (A = A.$$typeof,
        A === Ou)
            return 11;
        if (A === Mu)
            return 14
    }
    return 2
}
function Tt(A, e) {
    var t = A.alternate;
    return t === null ? (t = ve(A.tag, e, A.key, A.mode),
    t.elementType = A.elementType,
    t.type = A.type,
    t.stateNode = A.stateNode,
    t.alternate = A,
    A.alternate = t) : (t.pendingProps = e,
    t.type = A.type,
    t.flags = 0,
    t.subtreeFlags = 0,
    t.deletions = null),
    t.flags = A.flags & 14680064,
    t.childLanes = A.childLanes,
    t.lanes = A.lanes,
    t.child = A.child,
    t.memoizedProps = A.memoizedProps,
    t.memoizedState = A.memoizedState,
    t.updateQueue = A.updateQueue,
    e = A.dependencies,
    t.dependencies = e === null ? null : {
        lanes: e.lanes,
        firstContext: e.firstContext
    },
    t.sibling = A.sibling,
    t.index = A.index,
    t.ref = A.ref,
    t
}
function Io(A, e, t, r, n, i) {
    var o = 2;
    if (r = A,
    typeof A == "function")
        hc(A) && (o = 1);
    else if (typeof A == "string")
        o = 5;
    else
        A: switch (A) {
        case Er:
            return Zt(t.children, n, i, e);
        case Du:
            o = 8,
            n |= 8;
            break;
        case gl:
            return A = ve(12, t, e, n | 2),
            A.elementType = gl,
            A.lanes = i,
            A;
        case pl:
            return A = ve(13, t, e, n),
            A.elementType = pl,
            A.lanes = i,
            A;
        case hl:
            return A = ve(19, t, e, n),
            A.elementType = hl,
            A.lanes = i,
            A;
        case Jd:
            return Ss(t, n, i, e);
        default:
            if (typeof A == "object" && A !== null)
                switch (A.$$typeof) {
                case zd:
                    o = 10;
                    break A;
                case Wd:
                    o = 9;
                    break A;
                case Ou:
                    o = 11;
                    break A;
                case Mu:
                    o = 14;
                    break A;
                case gt:
                    o = 16,
                    r = null;
                    break A
                }
            throw Error(E(130, A == null ? A : typeof A, ""))
        }
    return e = ve(o, t, e, n),
    e.elementType = A,
    e.type = r,
    e.lanes = i,
    e
}
function Zt(A, e, t, r) {
    return A = ve(7, A, r, e),
    A.lanes = t,
    A
}
function Ss(A, e, t, r) {
    return A = ve(22, A, r, e),
    A.elementType = Jd,
    A.lanes = t,
    A.stateNode = {
        isHidden: !1
    },
    A
}
function Ga(A, e, t) {
    return A = ve(6, A, null, e),
    A.lanes = t,
    A
}
function Xa(A, e, t) {
    return e = ve(4, A.children !== null ? A.children : [], A.key, e),
    e.lanes = t,
    e.stateNode = {
        containerInfo: A.containerInfo,
        pendingChildren: null,
        implementation: A.implementation
    },
    e
}
function YQ(A, e, t, r, n) {
    this.tag = e,
    this.containerInfo = A,
    this.finishedWork = this.pingCache = this.current = this.pendingChildren = null,
    this.timeoutHandle = -1,
    this.callbackNode = this.pendingContext = this.context = null,
    this.callbackPriority = 0,
    this.eventTimes = ya(0),
    this.expirationTimes = ya(-1),
    this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
    this.entanglements = ya(0),
    this.identifierPrefix = r,
    this.onRecoverableError = n,
    this.mutableSourceEagerHydrationData = null
}
function wc(A, e, t, r, n, i, o, s, a) {
    return A = new YQ(A,e,t,s,a),
    e === 1 ? (e = 1,
    i === !0 && (e |= 8)) : e = 0,
    i = ve(3, null, null, e),
    A.current = i,
    i.stateNode = A,
    i.memoizedState = {
        element: r,
        isDehydrated: t,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null
    },
    ec(i),
    A
}
function jQ(A, e, t) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
        $$typeof: yr,
        key: r == null ? null : "" + r,
        children: A,
        containerInfo: e,
        implementation: t
    }
}
function Np(A) {
    if (!A)
        return Ot;
    A = A._reactInternals;
    A: {
        if (lr(A) !== A || A.tag !== 1)
            throw Error(E(170));
        var e = A;
        do {
            switch (e.tag) {
            case 3:
                e = e.stateNode.context;
                break A;
            case 1:
                if (jA(e.type)) {
                    e = e.stateNode.__reactInternalMemoizedMergedChildContext;
                    break A
                }
            }
            e = e.return
        } while (e !== null);
        throw Error(E(171))
    }
    if (A.tag === 1) {
        var t = A.type;
        if (jA(t))
            return bg(A, t, e)
    }
    return e
}
function _p(A, e, t, r, n, i, o, s, a) {
    return A = wc(t, r, !0, A, n, i, o, s, a),
    A.context = Np(null),
    t = A.current,
    r = GA(),
    n = Kt(t),
    i = it(r, n),
    i.callback = e ?? null,
    St(t, i, n),
    A.current.lanes = n,
    wi(A, n, r),
    ZA(A, r),
    A
}
function Ls(A, e, t, r) {
    var n = e.current
      , i = GA()
      , o = Kt(n);
    return t = Np(t),
    e.context === null ? e.context = t : e.pendingContext = t,
    e = it(i, o),
    e.payload = {
        element: A
    },
    r = r === void 0 ? null : r,
    r !== null && (e.callback = r),
    A = St(n, e, o),
    A !== null && (Me(A, n, o, i),
    Fo(A, n, o)),
    o
}
function os(A) {
    if (A = A.current,
    !A.child)
        return null;
    switch (A.child.tag) {
    case 5:
        return A.child.stateNode;
    default:
        return A.child.stateNode
    }
}
function iB(A, e) {
    if (A = A.memoizedState,
    A !== null && A.dehydrated !== null) {
        var t = A.retryLane;
        A.retryLane = t !== 0 && t < e ? t : e
    }
}
function Qc(A, e) {
    iB(A, e),
    (A = A.alternate) && iB(A, e)
}
function ZQ() {
    return null
}
var Pp = typeof reportError == "function" ? reportError : function(A) {
    console.error(A)
}
;
function Cc(A) {
    this._internalRoot = A
}
Ks.prototype.render = Cc.prototype.render = function(A) {
    var e = this._internalRoot;
    if (e === null)
        throw Error(E(409));
    Ls(A, e, null, null)
}
;
Ks.prototype.unmount = Cc.prototype.unmount = function() {
    var A = this._internalRoot;
    if (A !== null) {
        this._internalRoot = null;
        var e = A.containerInfo;
        ir(function() {
            Ls(null, A, null, null)
        }),
        e[st] = null
    }
}
;
function Ks(A) {
    this._internalRoot = A
}
Ks.prototype.unstable_scheduleHydration = function(A) {
    if (A) {
        var e = wg();
        A = {
            blockedOn: null,
            target: A,
            priority: e
        };
        for (var t = 0; t < wt.length && e !== 0 && e < wt[t].priority; t++)
            ;
        wt.splice(t, 0, A),
        t === 0 && Cg(A)
    }
}
;
function Uc(A) {
    return !(!A || A.nodeType !== 1 && A.nodeType !== 9 && A.nodeType !== 11)
}
function Ts(A) {
    return !(!A || A.nodeType !== 1 && A.nodeType !== 9 && A.nodeType !== 11 && (A.nodeType !== 8 || A.nodeValue !== " react-mount-point-unstable "))
}
function oB() {}
function qQ(A, e, t, r, n) {
    if (n) {
        if (typeof r == "function") {
            var i = r;
            r = function() {
                var l = os(o);
                i.call(l)
            }
        }
        var o = _p(e, r, A, 0, null, !1, !1, "", oB);
        return A._reactRootContainer = o,
        A[st] = o.current,
        ei(A.nodeType === 8 ? A.parentNode : A),
        ir(),
        o
    }
    for (; n = A.lastChild; )
        A.removeChild(n);
    if (typeof r == "function") {
        var s = r;
        r = function() {
            var l = os(a);
            s.call(l)
        }
    }
    var a = wc(A, 0, !1, null, null, !1, !1, "", oB);
    return A._reactRootContainer = a,
    A[st] = a.current,
    ei(A.nodeType === 8 ? A.parentNode : A),
    ir(function() {
        Ls(e, a, t, r)
    }),
    a
}
function ks(A, e, t, r, n) {
    var i = t._reactRootContainer;
    if (i) {
        var o = i;
        if (typeof n == "function") {
            var s = n;
            n = function() {
                var a = os(o);
                s.call(a)
            }
        }
        Ls(e, o, A, n)
    } else
        o = qQ(t, e, A, n, r);
    return os(o)
}
pg = function(A) {
    switch (A.tag) {
    case 3:
        var e = A.stateNode;
        if (e.current.memoizedState.isDehydrated) {
            var t = yn(e.pendingLanes);
            t !== 0 && (Nu(e, t | 1),
            ZA(e, gA()),
            !(G & 6) && (An = gA() + 500,
            Nt()))
        }
        break;
    case 13:
        ir(function() {
            var r = at(A, 1);
            if (r !== null) {
                var n = GA();
                Me(r, A, 1, n)
            }
        }),
        Qc(A, 1)
    }
}
;
_u = function(A) {
    if (A.tag === 13) {
        var e = at(A, 134217728);
        if (e !== null) {
            var t = GA();
            Me(e, A, 134217728, t)
        }
        Qc(A, 134217728)
    }
}
;
hg = function(A) {
    if (A.tag === 13) {
        var e = Kt(A)
          , t = at(A, e);
        if (t !== null) {
            var r = GA();
            Me(t, A, e, r)
        }
        Qc(A, e)
    }
}
;
wg = function() {
    return J
}
;
Qg = function(A, e) {
    var t = J;
    try {
        return J = A,
        e()
    } finally {
        J = t
    }
}
;
Hl = function(A, e, t) {
    switch (e) {
    case "input":
        if (Cl(A, t),
        e = t.name,
        t.type === "radio" && e != null) {
            for (t = A; t.parentNode; )
                t = t.parentNode;
            for (t = t.querySelectorAll("input[name=" + JSON.stringify("" + e) + '][type="radio"]'),
            e = 0; e < t.length; e++) {
                var r = t[e];
                if (r !== A && r.form === A.form) {
                    var n = vs(r);
                    if (!n)
                        throw Error(E(90));
                    Yd(r),
                    Cl(r, n)
                }
            }
        }
        break;
    case "textarea":
        Zd(A, t);
        break;
    case "select":
        e = t.value,
        e != null && Rr(A, !!t.multiple, e, !1)
    }
}
;
ig = dc;
og = ir;
var AC = {
    usingClientEntryPoint: !1,
    Events: [Ci, Sr, vs, rg, ng, dc]
}
  , pn = {
    findFiberByHostInstance: zt,
    bundleType: 0,
    version: "18.2.0",
    rendererPackageName: "react-dom"
}
  , eC = {
    bundleType: pn.bundleType,
    version: pn.version,
    rendererPackageName: pn.rendererPackageName,
    rendererConfig: pn.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: ct.ReactCurrentDispatcher,
    findHostInstanceByFiber: function(A) {
        return A = lg(A),
        A === null ? null : A.stateNode
    },
    findFiberByHostInstance: pn.findFiberByHostInstance || ZQ,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.2.0-next-9e3b772b8-20220608"
};
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Gi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Gi.isDisabled && Gi.supportsFiber)
        try {
            Cs = Gi.inject(eC),
            We = Gi
        } catch {}
}
ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = AC;
ue.createPortal = function(A, e) {
    var t = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Uc(e))
        throw Error(E(200));
    return jQ(A, e, null, t)
}
;
ue.createRoot = function(A, e) {
    if (!Uc(A))
        throw Error(E(299));
    var t = !1
      , r = ""
      , n = Pp;
    return e != null && (e.unstable_strictMode === !0 && (t = !0),
    e.identifierPrefix !== void 0 && (r = e.identifierPrefix),
    e.onRecoverableError !== void 0 && (n = e.onRecoverableError)),
    e = wc(A, 1, !1, null, null, t, !1, r, n),
    A[st] = e.current,
    ei(A.nodeType === 8 ? A.parentNode : A),
    new Cc(e)
}
;
ue.findDOMNode = function(A) {
    if (A == null)
        return null;
    if (A.nodeType === 1)
        return A;
    var e = A._reactInternals;
    if (e === void 0)
        throw typeof A.render == "function" ? Error(E(188)) : (A = Object.keys(A).join(","),
        Error(E(268, A)));
    return A = lg(e),
    A = A === null ? null : A.stateNode,
    A
}
;
ue.flushSync = function(A) {
    return ir(A)
}
;
ue.hydrate = function(A, e, t) {
    if (!Ts(e))
        throw Error(E(200));
    return ks(null, A, e, !0, t)
}
;
ue.hydrateRoot = function(A, e, t) {
    if (!Uc(A))
        throw Error(E(405));
    var r = t != null && t.hydratedSources || null
      , n = !1
      , i = ""
      , o = Pp;
    if (t != null && (t.unstable_strictMode === !0 && (n = !0),
    t.identifierPrefix !== void 0 && (i = t.identifierPrefix),
    t.onRecoverableError !== void 0 && (o = t.onRecoverableError)),
    e = _p(e, null, A, 1, t ?? null, n, !1, i, o),
    A[st] = e.current,
    ei(A),
    r)
        for (A = 0; A < r.length; A++)
            t = r[A],
            n = t._getVersion,
            n = n(t._source),
            e.mutableSourceEagerHydrationData == null ? e.mutableSourceEagerHydrationData = [t, n] : e.mutableSourceEagerHydrationData.push(t, n);
    return new Ks(e)
}
;
ue.render = function(A, e, t) {
    if (!Ts(e))
        throw Error(E(200));
    return ks(null, A, e, !1, t)
}
;
ue.unmountComponentAtNode = function(A) {
    if (!Ts(A))
        throw Error(E(40));
    return A._reactRootContainer ? (ir(function() {
        ks(null, null, A, !1, function() {
            A._reactRootContainer = null,
            A[st] = null
        })
    }),
    !0) : !1
}
;
ue.unstable_batchedUpdates = dc;
ue.unstable_renderSubtreeIntoContainer = function(A, e, t, r) {
    if (!Ts(t))
        throw Error(E(200));
    if (A == null || A._reactInternals === void 0)
        throw Error(E(38));
    return ks(A, e, t, !1, r)
}
;
ue.version = "18.2.0-next-9e3b772b8-20220608";
function Vp() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Vp)
        } catch (A) {
            console.error(A)
        }
}
Vp(),
_d.exports = ue;
var tC = _d.exports
  , sB = tC;
Bl.createRoot = sB.createRoot,
Bl.hydrateRoot = sB.hydrateRoot;
const rC = {
    black: "#000",
    white: "#fff"
}
  , ui = rC
  , nC = {
    50: "#ffebee",
    100: "#ffcdd2",
    200: "#ef9a9a",
    300: "#e57373",
    400: "#ef5350",
    500: "#f44336",
    600: "#e53935",
    700: "#d32f2f",
    800: "#c62828",
    900: "#b71c1c",
    A100: "#ff8a80",
    A200: "#ff5252",
    A400: "#ff1744",
    A700: "#d50000"
}
  , fr = nC
  , iC = {
    50: "#f3e5f5",
    100: "#e1bee7",
    200: "#ce93d8",
    300: "#ba68c8",
    400: "#ab47bc",
    500: "#9c27b0",
    600: "#8e24aa",
    700: "#7b1fa2",
    800: "#6a1b9a",
    900: "#4a148c",
    A100: "#ea80fc",
    A200: "#e040fb",
    A400: "#d500f9",
    A700: "#aa00ff"
}
  , Br = iC
  , oC = {
    50: "#e3f2fd",
    100: "#bbdefb",
    200: "#90caf9",
    300: "#64b5f6",
    400: "#42a5f5",
    500: "#2196f3",
    600: "#1e88e5",
    700: "#1976d2",
    800: "#1565c0",
    900: "#0d47a1",
    A100: "#82b1ff",
    A200: "#448aff",
    A400: "#2979ff",
    A700: "#2962ff"
}
  , dr = oC
  , sC = {
    50: "#e1f5fe",
    100: "#b3e5fc",
    200: "#81d4fa",
    300: "#4fc3f7",
    400: "#29b6f6",
    500: "#03a9f4",
    600: "#039be5",
    700: "#0288d1",
    800: "#0277bd",
    900: "#01579b",
    A100: "#80d8ff",
    A200: "#40c4ff",
    A400: "#00b0ff",
    A700: "#0091ea"
}
  , gr = sC
  , aC = {
    50: "#e8f5e9",
    100: "#c8e6c9",
    200: "#a5d6a7",
    300: "#81c784",
    400: "#66bb6a",
    500: "#4caf50",
    600: "#43a047",
    700: "#388e3c",
    800: "#2e7d32",
    900: "#1b5e20",
    A100: "#b9f6ca",
    A200: "#69f0ae",
    A400: "#00e676",
    A700: "#00c853"
}
  , pr = aC
  , lC = {
    50: "#fff3e0",
    100: "#ffe0b2",
    200: "#ffcc80",
    300: "#ffb74d",
    400: "#ffa726",
    500: "#ff9800",
    600: "#fb8c00",
    700: "#f57c00",
    800: "#ef6c00",
    900: "#e65100",
    A100: "#ffd180",
    A200: "#ffab40",
    A400: "#ff9100",
    A700: "#ff6d00"
}
  , hn = lC
  , uC = {
    50: "#fafafa",
    100: "#f5f5f5",
    200: "#eeeeee",
    300: "#e0e0e0",
    400: "#bdbdbd",
    500: "#9e9e9e",
    600: "#757575",
    700: "#616161",
    800: "#424242",
    900: "#212121",
    A100: "#f5f5f5",
    A200: "#eeeeee",
    A400: "#bdbdbd",
    A700: "#616161"
}
  , cC = uC;
function en(A) {
    let e = "https://mui.com/production-error/?code=" + A;
    for (let t = 1; t < arguments.length; t += 1)
        e += "&args[]=" + encodeURIComponent(arguments[t]);
    return "Minified MUI error #" + A + "; visit " + e + " for the full message."
}
const Gp = "$$material";
function k() {
    return k = Object.assign ? Object.assign.bind() : function(A) {
        for (var e = 1; e < arguments.length; e++) {
            var t = arguments[e];
            for (var r in t)
                Object.prototype.hasOwnProperty.call(t, r) && (A[r] = t[r])
        }
        return A
    }
    ,
    k.apply(this, arguments)
}
function fe(A, e) {
    if (A == null)
        return {};
    var t = {}, r = Object.keys(A), n, i;
    for (i = 0; i < r.length; i++)
        n = r[i],
        !(e.indexOf(n) >= 0) && (t[n] = A[n]);
    return t
}
function Xp(A) {
    var e = Object.create(null);
    return function(t) {
        return e[t] === void 0 && (e[t] = A(t)),
        e[t]
    }
}
var fC = /^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|download|draggable|encType|enterKeyHint|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/
  , BC = Xp(function(A) {
    return fC.test(A) || A.charCodeAt(0) === 111 && A.charCodeAt(1) === 110 && A.charCodeAt(2) < 91
});
function dC(A) {
    if (A.sheet)
        return A.sheet;
    for (var e = 0; e < document.styleSheets.length; e++)
        if (document.styleSheets[e].ownerNode === A)
            return document.styleSheets[e]
}
function gC(A) {
    var e = document.createElement("style");
    return e.setAttribute("data-emotion", A.key),
    A.nonce !== void 0 && e.setAttribute("nonce", A.nonce),
    e.appendChild(document.createTextNode("")),
    e.setAttribute("data-s", ""),
    e
}
var pC = function() {
    function A(t) {
        var r = this;
        this._insertTag = function(n) {
            var i;
            r.tags.length === 0 ? r.insertionPoint ? i = r.insertionPoint.nextSibling : r.prepend ? i = r.container.firstChild : i = r.before : i = r.tags[r.tags.length - 1].nextSibling,
            r.container.insertBefore(n, i),
            r.tags.push(n)
        }
        ,
        this.isSpeedy = t.speedy === void 0 ? !0 : t.speedy,
        this.tags = [],
        this.ctr = 0,
        this.nonce = t.nonce,
        this.key = t.key,
        this.container = t.container,
        this.prepend = t.prepend,
        this.insertionPoint = t.insertionPoint,
        this.before = null
    }
    var e = A.prototype;
    return e.hydrate = function(r) {
        r.forEach(this._insertTag)
    }
    ,
    e.insert = function(r) {
        this.ctr % (this.isSpeedy ? 65e3 : 1) === 0 && this._insertTag(gC(this));
        var n = this.tags[this.tags.length - 1];
        if (this.isSpeedy) {
            var i = dC(n);
            try {
                i.insertRule(r, i.cssRules.length)
            } catch {}
        } else
            n.appendChild(document.createTextNode(r));
        this.ctr++
    }
    ,
    e.flush = function() {
        this.tags.forEach(function(r) {
            return r.parentNode && r.parentNode.removeChild(r)
        }),
        this.tags = [],
        this.ctr = 0
    }
    ,
    A
}()
  , RA = "-ms-"
  , ss = "-moz-"
  , X = "-webkit-"
  , zp = "comm"
  , Fc = "rule"
  , mc = "decl"
  , hC = "@import"
  , Wp = "@keyframes"
  , wC = "@layer"
  , QC = Math.abs
  , Ds = String.fromCharCode
  , CC = Object.assign;
function UC(A, e) {
    return KA(A, 0) ^ 45 ? (((e << 2 ^ KA(A, 0)) << 2 ^ KA(A, 1)) << 2 ^ KA(A, 2)) << 2 ^ KA(A, 3) : 0
}
function Jp(A) {
    return A.trim()
}
function FC(A, e) {
    return (A = e.exec(A)) ? A[0] : A
}
function z(A, e, t) {
    return A.replace(e, t)
}
function ou(A, e) {
    return A.indexOf(e)
}
function KA(A, e) {
    return A.charCodeAt(e) | 0
}
function ci(A, e, t) {
    return A.slice(e, t)
}
function Ge(A) {
    return A.length
}
function vc(A) {
    return A.length
}
function Xi(A, e) {
    return e.push(A),
    A
}
function mC(A, e) {
    return A.map(e).join("")
}
var Os = 1
  , tn = 1
  , $p = 0
  , qA = 0
  , wA = 0
  , sn = "";
function Ms(A, e, t, r, n, i, o) {
    return {
        value: A,
        root: e,
        parent: t,
        type: r,
        props: n,
        children: i,
        line: Os,
        column: tn,
        length: o,
        return: ""
    }
}
function wn(A, e) {
    return CC(Ms("", null, null, "", null, null, 0), A, {
        length: -A.length
    }, e)
}
function vC() {
    return wA
}
function yC() {
    return wA = qA > 0 ? KA(sn, --qA) : 0,
    tn--,
    wA === 10 && (tn = 1,
    Os--),
    wA
}
function ae() {
    return wA = qA < $p ? KA(sn, qA++) : 0,
    tn++,
    wA === 10 && (tn = 1,
    Os++),
    wA
}
function $e() {
    return KA(sn, qA)
}
function xo() {
    return qA
}
function Fi(A, e) {
    return ci(sn, A, e)
}
function fi(A) {
    switch (A) {
    case 0:
    case 9:
    case 10:
    case 13:
    case 32:
        return 5;
    case 33:
    case 43:
    case 44:
    case 47:
    case 62:
    case 64:
    case 126:
    case 59:
    case 123:
    case 125:
        return 4;
    case 58:
        return 3;
    case 34:
    case 39:
    case 40:
    case 91:
        return 2;
    case 41:
    case 93:
        return 1
    }
    return 0
}
function Yp(A) {
    return Os = tn = 1,
    $p = Ge(sn = A),
    qA = 0,
    []
}
function jp(A) {
    return sn = "",
    A
}
function So(A) {
    return Jp(Fi(qA - 1, su(A === 91 ? A + 2 : A === 40 ? A + 1 : A)))
}
function EC(A) {
    for (; (wA = $e()) && wA < 33; )
        ae();
    return fi(A) > 2 || fi(wA) > 3 ? "" : " "
}
function HC(A, e) {
    for (; --e && ae() && !(wA < 48 || wA > 102 || wA > 57 && wA < 65 || wA > 70 && wA < 97); )
        ;
    return Fi(A, xo() + (e < 6 && $e() == 32 && ae() == 32))
}
function su(A) {
    for (; ae(); )
        switch (wA) {
        case A:
            return qA;
        case 34:
        case 39:
            A !== 34 && A !== 39 && su(wA);
            break;
        case 40:
            A === 41 && su(A);
            break;
        case 92:
            ae();
            break
        }
    return qA
}
function IC(A, e) {
    for (; ae() && A + wA !== 57; )
        if (A + wA === 84 && $e() === 47)
            break;
    return "/*" + Fi(e, qA - 1) + "*" + Ds(A === 47 ? A : ae())
}
function xC(A) {
    for (; !fi($e()); )
        ae();
    return Fi(A, qA)
}
function SC(A) {
    return jp(Lo("", null, null, null, [""], A = Yp(A), 0, [0], A))
}
function Lo(A, e, t, r, n, i, o, s, a) {
    for (var l = 0, u = 0, c = o, f = 0, w = 0, p = 0, g = 1, v = 1, d = 1, B = 0, h = "", Q = n, U = i, C = r, F = h; v; )
        switch (p = B,
        B = ae()) {
        case 40:
            if (p != 108 && KA(F, c - 1) == 58) {
                ou(F += z(So(B), "&", "&\f"), "&\f") != -1 && (d = -1);
                break
            }
        case 34:
        case 39:
        case 91:
            F += So(B);
            break;
        case 9:
        case 10:
        case 13:
        case 32:
            F += EC(p);
            break;
        case 92:
            F += HC(xo() - 1, 7);
            continue;
        case 47:
            switch ($e()) {
            case 42:
            case 47:
                Xi(LC(IC(ae(), xo()), e, t), a);
                break;
            default:
                F += "/"
            }
            break;
        case 123 * g:
            s[l++] = Ge(F) * d;
        case 125 * g:
        case 59:
        case 0:
            switch (B) {
            case 0:
            case 125:
                v = 0;
            case 59 + u:
                d == -1 && (F = z(F, /\f/g, "")),
                w > 0 && Ge(F) - c && Xi(w > 32 ? lB(F + ";", r, t, c - 1) : lB(z(F, " ", "") + ";", r, t, c - 2), a);
                break;
            case 59:
                F += ";";
            default:
                if (Xi(C = aB(F, e, t, l, u, n, s, h, Q = [], U = [], c), i),
                B === 123)
                    if (u === 0)
                        Lo(F, e, C, C, Q, i, c, s, U);
                    else
                        switch (f === 99 && KA(F, 3) === 110 ? 100 : f) {
                        case 100:
                        case 108:
                        case 109:
                        case 115:
                            Lo(A, C, C, r && Xi(aB(A, C, C, 0, 0, n, s, h, n, Q = [], c), U), n, U, c, s, r ? Q : U);
                            break;
                        default:
                            Lo(F, C, C, C, [""], U, 0, s, U)
                        }
            }
            l = u = w = 0,
            g = d = 1,
            h = F = "",
            c = o;
            break;
        case 58:
            c = 1 + Ge(F),
            w = p;
        default:
            if (g < 1) {
                if (B == 123)
                    --g;
                else if (B == 125 && g++ == 0 && yC() == 125)
                    continue
            }
            switch (F += Ds(B),
            B * g) {
            case 38:
                d = u > 0 ? 1 : (F += "\f",
                -1);
                break;
            case 44:
                s[l++] = (Ge(F) - 1) * d,
                d = 1;
                break;
            case 64:
                $e() === 45 && (F += So(ae())),
                f = $e(),
                u = c = Ge(h = F += xC(xo())),
                B++;
                break;
            case 45:
                p === 45 && Ge(F) == 2 && (g = 0)
            }
        }
    return i
}
function aB(A, e, t, r, n, i, o, s, a, l, u) {
    for (var c = n - 1, f = n === 0 ? i : [""], w = vc(f), p = 0, g = 0, v = 0; p < r; ++p)
        for (var d = 0, B = ci(A, c + 1, c = QC(g = o[p])), h = A; d < w; ++d)
            (h = Jp(g > 0 ? f[d] + " " + B : z(B, /&\f/g, f[d]))) && (a[v++] = h);
    return Ms(A, e, t, n === 0 ? Fc : s, a, l, u)
}
function LC(A, e, t) {
    return Ms(A, e, t, zp, Ds(vC()), ci(A, 2, -2), 0)
}
function lB(A, e, t, r) {
    return Ms(A, e, t, mc, ci(A, 0, r), ci(A, r + 1, -1), r)
}
function Gr(A, e) {
    for (var t = "", r = vc(A), n = 0; n < r; n++)
        t += e(A[n], n, A, e) || "";
    return t
}
function KC(A, e, t, r) {
    switch (A.type) {
    case wC:
        if (A.children.length)
            break;
    case hC:
    case mc:
        return A.return = A.return || A.value;
    case zp:
        return "";
    case Wp:
        return A.return = A.value + "{" + Gr(A.children, r) + "}";
    case Fc:
        A.value = A.props.join(",")
    }
    return Ge(t = Gr(A.children, r)) ? A.return = A.value + "{" + t + "}" : ""
}
function TC(A) {
    var e = vc(A);
    return function(t, r, n, i) {
        for (var o = "", s = 0; s < e; s++)
            o += A[s](t, r, n, i) || "";
        return o
    }
}
function kC(A) {
    return function(e) {
        e.root || (e = e.return) && A(e)
    }
}
var DC = function(e, t, r) {
    for (var n = 0, i = 0; n = i,
    i = $e(),
    n === 38 && i === 12 && (t[r] = 1),
    !fi(i); )
        ae();
    return Fi(e, qA)
}
  , OC = function(e, t) {
    var r = -1
      , n = 44;
    do
        switch (fi(n)) {
        case 0:
            n === 38 && $e() === 12 && (t[r] = 1),
            e[r] += DC(qA - 1, t, r);
            break;
        case 2:
            e[r] += So(n);
            break;
        case 4:
            if (n === 44) {
                e[++r] = $e() === 58 ? "&\f" : "",
                t[r] = e[r].length;
                break
            }
        default:
            e[r] += Ds(n)
        }
    while (n = ae());
    return e
}
  , MC = function(e, t) {
    return jp(OC(Yp(e), t))
}
  , uB = new WeakMap
  , RC = function(e) {
    if (!(e.type !== "rule" || !e.parent || e.length < 1)) {
        for (var t = e.value, r = e.parent, n = e.column === r.column && e.line === r.line; r.type !== "rule"; )
            if (r = r.parent,
            !r)
                return;
        if (!(e.props.length === 1 && t.charCodeAt(0) !== 58 && !uB.get(r)) && !n) {
            uB.set(e, !0);
            for (var i = [], o = MC(t, i), s = r.props, a = 0, l = 0; a < o.length; a++)
                for (var u = 0; u < s.length; u++,
                l++)
                    e.props[l] = i[a] ? o[a].replace(/&\f/g, s[u]) : s[u] + " " + o[a]
        }
    }
}
  , bC = function(e) {
    if (e.type === "decl") {
        var t = e.value;
        t.charCodeAt(0) === 108 && t.charCodeAt(2) === 98 && (e.return = "",
        e.value = "")
    }
};
function Zp(A, e) {
    switch (UC(A, e)) {
    case 5103:
        return X + "print-" + A + A;
    case 5737:
    case 4201:
    case 3177:
    case 3433:
    case 1641:
    case 4457:
    case 2921:
    case 5572:
    case 6356:
    case 5844:
    case 3191:
    case 6645:
    case 3005:
    case 6391:
    case 5879:
    case 5623:
    case 6135:
    case 4599:
    case 4855:
    case 4215:
    case 6389:
    case 5109:
    case 5365:
    case 5621:
    case 3829:
        return X + A + A;
    case 5349:
    case 4246:
    case 4810:
    case 6968:
    case 2756:
        return X + A + ss + A + RA + A + A;
    case 6828:
    case 4268:
        return X + A + RA + A + A;
    case 6165:
        return X + A + RA + "flex-" + A + A;
    case 5187:
        return X + A + z(A, /(\w+).+(:[^]+)/, X + "box-$1$2" + RA + "flex-$1$2") + A;
    case 5443:
        return X + A + RA + "flex-item-" + z(A, /flex-|-self/, "") + A;
    case 4675:
        return X + A + RA + "flex-line-pack" + z(A, /align-content|flex-|-self/, "") + A;
    case 5548:
        return X + A + RA + z(A, "shrink", "negative") + A;
    case 5292:
        return X + A + RA + z(A, "basis", "preferred-size") + A;
    case 6060:
        return X + "box-" + z(A, "-grow", "") + X + A + RA + z(A, "grow", "positive") + A;
    case 4554:
        return X + z(A, /([^-])(transform)/g, "$1" + X + "$2") + A;
    case 6187:
        return z(z(z(A, /(zoom-|grab)/, X + "$1"), /(image-set)/, X + "$1"), A, "") + A;
    case 5495:
    case 3959:
        return z(A, /(image-set\([^]*)/, X + "$1$`$1");
    case 4968:
        return z(z(A, /(.+:)(flex-)?(.*)/, X + "box-pack:$3" + RA + "flex-pack:$3"), /s.+-b[^;]+/, "justify") + X + A + A;
    case 4095:
    case 3583:
    case 4068:
    case 2532:
        return z(A, /(.+)-inline(.+)/, X + "$1$2") + A;
    case 8116:
    case 7059:
    case 5753:
    case 5535:
    case 5445:
    case 5701:
    case 4933:
    case 4677:
    case 5533:
    case 5789:
    case 5021:
    case 4765:
        if (Ge(A) - 1 - e > 6)
            switch (KA(A, e + 1)) {
            case 109:
                if (KA(A, e + 4) !== 45)
                    break;
            case 102:
                return z(A, /(.+:)(.+)-([^]+)/, "$1" + X + "$2-$3$1" + ss + (KA(A, e + 3) == 108 ? "$3" : "$2-$3")) + A;
            case 115:
                return ~ou(A, "stretch") ? Zp(z(A, "stretch", "fill-available"), e) + A : A
            }
        break;
    case 4949:
        if (KA(A, e + 1) !== 115)
            break;
    case 6444:
        switch (KA(A, Ge(A) - 3 - (~ou(A, "!important") && 10))) {
        case 107:
            return z(A, ":", ":" + X) + A;
        case 101:
            return z(A, /(.+:)([^;!]+)(;|!.+)?/, "$1" + X + (KA(A, 14) === 45 ? "inline-" : "") + "box$3$1" + X + "$2$3$1" + RA + "$2box$3") + A
        }
        break;
    case 5936:
        switch (KA(A, e + 11)) {
        case 114:
            return X + A + RA + z(A, /[svh]\w+-[tblr]{2}/, "tb") + A;
        case 108:
            return X + A + RA + z(A, /[svh]\w+-[tblr]{2}/, "tb-rl") + A;
        case 45:
            return X + A + RA + z(A, /[svh]\w+-[tblr]{2}/, "lr") + A
        }
        return X + A + RA + A + A
    }
    return A
}
var NC = function(e, t, r, n) {
    if (e.length > -1 && !e.return)
        switch (e.type) {
        case mc:
            e.return = Zp(e.value, e.length);
            break;
        case Wp:
            return Gr([wn(e, {
                value: z(e.value, "@", "@" + X)
            })], n);
        case Fc:
            if (e.length)
                return mC(e.props, function(i) {
                    switch (FC(i, /(::plac\w+|:read-\w+)/)) {
                    case ":read-only":
                    case ":read-write":
                        return Gr([wn(e, {
                            props: [z(i, /:(read-\w+)/, ":" + ss + "$1")]
                        })], n);
                    case "::placeholder":
                        return Gr([wn(e, {
                            props: [z(i, /:(plac\w+)/, ":" + X + "input-$1")]
                        }), wn(e, {
                            props: [z(i, /:(plac\w+)/, ":" + ss + "$1")]
                        }), wn(e, {
                            props: [z(i, /:(plac\w+)/, RA + "input-$1")]
                        })], n)
                    }
                    return ""
                })
        }
}
  , _C = [NC]
  , PC = function(e) {
    var t = e.key;
    if (t === "css") {
        var r = document.querySelectorAll("style[data-emotion]:not([data-s])");
        Array.prototype.forEach.call(r, function(g) {
            var v = g.getAttribute("data-emotion");
            v.indexOf(" ") !== -1 && (document.head.appendChild(g),
            g.setAttribute("data-s", ""))
        })
    }
    var n = e.stylisPlugins || _C, i = {}, o, s = [];
    o = e.container || document.head,
    Array.prototype.forEach.call(document.querySelectorAll('style[data-emotion^="' + t + ' "]'), function(g) {
        for (var v = g.getAttribute("data-emotion").split(" "), d = 1; d < v.length; d++)
            i[v[d]] = !0;
        s.push(g)
    });
    var a, l = [RC, bC];
    {
        var u, c = [KC, kC(function(g) {
            u.insert(g)
        })], f = TC(l.concat(n, c)), w = function(v) {
            return Gr(SC(v), f)
        };
        a = function(v, d, B, h) {
            u = B,
            w(v ? v + "{" + d.styles + "}" : d.styles),
            h && (p.inserted[d.name] = !0)
        }
    }
    var p = {
        key: t,
        sheet: new pC({
            key: t,
            container: o,
            nonce: e.nonce,
            speedy: e.speedy,
            prepend: e.prepend,
            insertionPoint: e.insertionPoint
        }),
        nonce: e.nonce,
        inserted: i,
        registered: {},
        insert: a
    };
    return p.sheet.hydrate(s),
    p
}
  , qp = {
    exports: {}
}
  , $ = {};
/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var SA = typeof Symbol == "function" && Symbol.for
  , yc = SA ? Symbol.for("react.element") : 60103
  , Ec = SA ? Symbol.for("react.portal") : 60106
  , Rs = SA ? Symbol.for("react.fragment") : 60107
  , bs = SA ? Symbol.for("react.strict_mode") : 60108
  , Ns = SA ? Symbol.for("react.profiler") : 60114
  , _s = SA ? Symbol.for("react.provider") : 60109
  , Ps = SA ? Symbol.for("react.context") : 60110
  , Hc = SA ? Symbol.for("react.async_mode") : 60111
  , Vs = SA ? Symbol.for("react.concurrent_mode") : 60111
  , Gs = SA ? Symbol.for("react.forward_ref") : 60112
  , Xs = SA ? Symbol.for("react.suspense") : 60113
  , VC = SA ? Symbol.for("react.suspense_list") : 60120
  , zs = SA ? Symbol.for("react.memo") : 60115
  , Ws = SA ? Symbol.for("react.lazy") : 60116
  , GC = SA ? Symbol.for("react.block") : 60121
  , XC = SA ? Symbol.for("react.fundamental") : 60117
  , zC = SA ? Symbol.for("react.responder") : 60118
  , WC = SA ? Symbol.for("react.scope") : 60119;
function Be(A) {
    if (typeof A == "object" && A !== null) {
        var e = A.$$typeof;
        switch (e) {
        case yc:
            switch (A = A.type,
            A) {
            case Hc:
            case Vs:
            case Rs:
            case Ns:
            case bs:
            case Xs:
                return A;
            default:
                switch (A = A && A.$$typeof,
                A) {
                case Ps:
                case Gs:
                case Ws:
                case zs:
                case _s:
                    return A;
                default:
                    return e
                }
            }
        case Ec:
            return e
        }
    }
}
function Ah(A) {
    return Be(A) === Vs
}
$.AsyncMode = Hc;
$.ConcurrentMode = Vs;
$.ContextConsumer = Ps;
$.ContextProvider = _s;
$.Element = yc;
$.ForwardRef = Gs;
$.Fragment = Rs;
$.Lazy = Ws;
$.Memo = zs;
$.Portal = Ec;
$.Profiler = Ns;
$.StrictMode = bs;
$.Suspense = Xs;
$.isAsyncMode = function(A) {
    return Ah(A) || Be(A) === Hc
}
;
$.isConcurrentMode = Ah;
$.isContextConsumer = function(A) {
    return Be(A) === Ps
}
;
$.isContextProvider = function(A) {
    return Be(A) === _s
}
;
$.isElement = function(A) {
    return typeof A == "object" && A !== null && A.$$typeof === yc
}
;
$.isForwardRef = function(A) {
    return Be(A) === Gs
}
;
$.isFragment = function(A) {
    return Be(A) === Rs
}
;
$.isLazy = function(A) {
    return Be(A) === Ws
}
;
$.isMemo = function(A) {
    return Be(A) === zs
}
;
$.isPortal = function(A) {
    return Be(A) === Ec
}
;
$.isProfiler = function(A) {
    return Be(A) === Ns
}
;
$.isStrictMode = function(A) {
    return Be(A) === bs
}
;
$.isSuspense = function(A) {
    return Be(A) === Xs
}
;
$.isValidElementType = function(A) {
    return typeof A == "string" || typeof A == "function" || A === Rs || A === Vs || A === Ns || A === bs || A === Xs || A === VC || typeof A == "object" && A !== null && (A.$$typeof === Ws || A.$$typeof === zs || A.$$typeof === _s || A.$$typeof === Ps || A.$$typeof === Gs || A.$$typeof === XC || A.$$typeof === zC || A.$$typeof === WC || A.$$typeof === GC)
}
;
$.typeOf = Be;
qp.exports = $;
var JC = qp.exports
  , eh = JC
  , $C = {
    $$typeof: !0,
    render: !0,
    defaultProps: !0,
    displayName: !0,
    propTypes: !0
}
  , YC = {
    $$typeof: !0,
    compare: !0,
    defaultProps: !0,
    displayName: !0,
    propTypes: !0,
    type: !0
}
  , th = {};
th[eh.ForwardRef] = $C;
th[eh.Memo] = YC;
var jC = !0;
function ZC(A, e, t) {
    var r = "";
    return t.split(" ").forEach(function(n) {
        A[n] !== void 0 ? e.push(A[n] + ";") : r += n + " "
    }),
    r
}
var rh = function(e, t, r) {
    var n = e.key + "-" + t.name;
    (r === !1 || jC === !1) && e.registered[n] === void 0 && (e.registered[n] = t.styles)
}
  , qC = function(e, t, r) {
    rh(e, t, r);
    var n = e.key + "-" + t.name;
    if (e.inserted[t.name] === void 0) {
        var i = t;
        do
            e.insert(t === i ? "." + n : "", i, e.sheet, !0),
            i = i.next;
        while (i !== void 0)
    }
};
function AU(A) {
    for (var e = 0, t, r = 0, n = A.length; n >= 4; ++r,
    n -= 4)
        t = A.charCodeAt(r) & 255 | (A.charCodeAt(++r) & 255) << 8 | (A.charCodeAt(++r) & 255) << 16 | (A.charCodeAt(++r) & 255) << 24,
        t = (t & 65535) * 1540483477 + ((t >>> 16) * 59797 << 16),
        t ^= t >>> 24,
        e = (t & 65535) * 1540483477 + ((t >>> 16) * 59797 << 16) ^ (e & 65535) * 1540483477 + ((e >>> 16) * 59797 << 16);
    switch (n) {
    case 3:
        e ^= (A.charCodeAt(r + 2) & 255) << 16;
    case 2:
        e ^= (A.charCodeAt(r + 1) & 255) << 8;
    case 1:
        e ^= A.charCodeAt(r) & 255,
        e = (e & 65535) * 1540483477 + ((e >>> 16) * 59797 << 16)
    }
    return e ^= e >>> 13,
    e = (e & 65535) * 1540483477 + ((e >>> 16) * 59797 << 16),
    ((e ^ e >>> 15) >>> 0).toString(36)
}
var eU = {
    animationIterationCount: 1,
    aspectRatio: 1,
    borderImageOutset: 1,
    borderImageSlice: 1,
    borderImageWidth: 1,
    boxFlex: 1,
    boxFlexGroup: 1,
    boxOrdinalGroup: 1,
    columnCount: 1,
    columns: 1,
    flex: 1,
    flexGrow: 1,
    flexPositive: 1,
    flexShrink: 1,
    flexNegative: 1,
    flexOrder: 1,
    gridRow: 1,
    gridRowEnd: 1,
    gridRowSpan: 1,
    gridRowStart: 1,
    gridColumn: 1,
    gridColumnEnd: 1,
    gridColumnSpan: 1,
    gridColumnStart: 1,
    msGridRow: 1,
    msGridRowSpan: 1,
    msGridColumn: 1,
    msGridColumnSpan: 1,
    fontWeight: 1,
    lineHeight: 1,
    opacity: 1,
    order: 1,
    orphans: 1,
    tabSize: 1,
    widows: 1,
    zIndex: 1,
    zoom: 1,
    WebkitLineClamp: 1,
    fillOpacity: 1,
    floodOpacity: 1,
    stopOpacity: 1,
    strokeDasharray: 1,
    strokeDashoffset: 1,
    strokeMiterlimit: 1,
    strokeOpacity: 1,
    strokeWidth: 1
}
  , tU = /[A-Z]|^ms/g
  , rU = /_EMO_([^_]+?)_([^]*?)_EMO_/g
  , nh = function(e) {
    return e.charCodeAt(1) === 45
}
  , cB = function(e) {
    return e != null && typeof e != "boolean"
}
  , za = Xp(function(A) {
    return nh(A) ? A : A.replace(tU, "-$&").toLowerCase()
})
  , fB = function(e, t) {
    switch (e) {
    case "animation":
    case "animationName":
        if (typeof t == "string")
            return t.replace(rU, function(r, n, i) {
                return Xe = {
                    name: n,
                    styles: i,
                    next: Xe
                },
                n
            })
    }
    return eU[e] !== 1 && !nh(e) && typeof t == "number" && t !== 0 ? t + "px" : t
};
function Bi(A, e, t) {
    if (t == null)
        return "";
    if (t.__emotion_styles !== void 0)
        return t;
    switch (typeof t) {
    case "boolean":
        return "";
    case "object":
        {
            if (t.anim === 1)
                return Xe = {
                    name: t.name,
                    styles: t.styles,
                    next: Xe
                },
                t.name;
            if (t.styles !== void 0) {
                var r = t.next;
                if (r !== void 0)
                    for (; r !== void 0; )
                        Xe = {
                            name: r.name,
                            styles: r.styles,
                            next: Xe
                        },
                        r = r.next;
                var n = t.styles + ";";
                return n
            }
            return nU(A, e, t)
        }
    case "function":
        {
            if (A !== void 0) {
                var i = Xe
                  , o = t(A);
                return Xe = i,
                Bi(A, e, o)
            }
            break
        }
    }
    if (e == null)
        return t;
    var s = e[t];
    return s !== void 0 ? s : t
}
function nU(A, e, t) {
    var r = "";
    if (Array.isArray(t))
        for (var n = 0; n < t.length; n++)
            r += Bi(A, e, t[n]) + ";";
    else
        for (var i in t) {
            var o = t[i];
            if (typeof o != "object")
                e != null && e[o] !== void 0 ? r += i + "{" + e[o] + "}" : cB(o) && (r += za(i) + ":" + fB(i, o) + ";");
            else if (Array.isArray(o) && typeof o[0] == "string" && (e == null || e[o[0]] === void 0))
                for (var s = 0; s < o.length; s++)
                    cB(o[s]) && (r += za(i) + ":" + fB(i, o[s]) + ";");
            else {
                var a = Bi(A, e, o);
                switch (i) {
                case "animation":
                case "animationName":
                    {
                        r += za(i) + ":" + a + ";";
                        break
                    }
                default:
                    r += i + "{" + a + "}"
                }
            }
        }
    return r
}
var BB = /label:\s*([^\s;\n{]+)\s*(;|$)/g, Xe, ih = function(e, t, r) {
    if (e.length === 1 && typeof e[0] == "object" && e[0] !== null && e[0].styles !== void 0)
        return e[0];
    var n = !0
      , i = "";
    Xe = void 0;
    var o = e[0];
    o == null || o.raw === void 0 ? (n = !1,
    i += Bi(r, t, o)) : i += o[0];
    for (var s = 1; s < e.length; s++)
        i += Bi(r, t, e[s]),
        n && (i += o[s]);
    BB.lastIndex = 0;
    for (var a = "", l; (l = BB.exec(i)) !== null; )
        a += "-" + l[1];
    var u = AU(i) + a;
    return {
        name: u,
        styles: i,
        next: Xe
    }
}, iU = function(e) {
    return e()
}, oU = Af.useInsertionEffect ? Af.useInsertionEffect : !1, sU = oU || iU, oh = T.createContext(typeof HTMLElement < "u" ? PC({
    key: "css"
}) : null);
oh.Provider;
var aU = function(e) {
    return T.forwardRef(function(t, r) {
        var n = T.useContext(oh);
        return e(t, n, r)
    })
}
  , sh = T.createContext({});
function lU() {
    for (var A = arguments.length, e = new Array(A), t = 0; t < A; t++)
        e[t] = arguments[t];
    return ih(e)
}
var Ic = function() {
    var e = lU.apply(void 0, arguments)
      , t = "animation-" + e.name;
    return {
        name: t,
        styles: "@keyframes " + t + "{" + e.styles + "}",
        anim: 1,
        toString: function() {
            return "_EMO_" + this.name + "_" + this.styles + "_EMO_"
        }
    }
}
  , uU = BC
  , cU = function(e) {
    return e !== "theme"
}
  , dB = function(e) {
    return typeof e == "string" && e.charCodeAt(0) > 96 ? uU : cU
}
  , gB = function(e, t, r) {
    var n;
    if (t) {
        var i = t.shouldForwardProp;
        n = e.__emotion_forwardProp && i ? function(o) {
            return e.__emotion_forwardProp(o) && i(o)
        }
        : i
    }
    return typeof n != "function" && r && (n = e.__emotion_forwardProp),
    n
}
  , fU = function(e) {
    var t = e.cache
      , r = e.serialized
      , n = e.isStringTag;
    return rh(t, r, n),
    sU(function() {
        return qC(t, r, n)
    }),
    null
}
  , BU = function A(e, t) {
    var r = e.__emotion_real === e, n = r && e.__emotion_base || e, i, o;
    t !== void 0 && (i = t.label,
    o = t.target);
    var s = gB(e, t, r)
      , a = s || dB(n)
      , l = !a("as");
    return function() {
        var u = arguments
          , c = r && e.__emotion_styles !== void 0 ? e.__emotion_styles.slice(0) : [];
        if (i !== void 0 && c.push("label:" + i + ";"),
        u[0] == null || u[0].raw === void 0)
            c.push.apply(c, u);
        else {
            c.push(u[0][0]);
            for (var f = u.length, w = 1; w < f; w++)
                c.push(u[w], u[0][w])
        }
        var p = aU(function(g, v, d) {
            var B = l && g.as || n
              , h = ""
              , Q = []
              , U = g;
            if (g.theme == null) {
                U = {};
                for (var C in g)
                    U[C] = g[C];
                U.theme = T.useContext(sh)
            }
            typeof g.className == "string" ? h = ZC(v.registered, Q, g.className) : g.className != null && (h = g.className + " ");
            var F = ih(c.concat(Q), v.registered, U);
            h += v.key + "-" + F.name,
            o !== void 0 && (h += " " + o);
            var y = l && s === void 0 ? dB(B) : a
              , H = {};
            for (var m in g)
                l && m === "as" || y(m) && (H[m] = g[m]);
            return H.className = h,
            H.ref = d,
            T.createElement(T.Fragment, null, T.createElement(fU, {
                cache: v,
                serialized: F,
                isStringTag: typeof B == "string"
            }), T.createElement(B, H))
        });
        return p.displayName = i !== void 0 ? i : "Styled(" + (typeof n == "string" ? n : n.displayName || n.name || "Component") + ")",
        p.defaultProps = e.defaultProps,
        p.__emotion_real = p,
        p.__emotion_base = n,
        p.__emotion_styles = c,
        p.__emotion_forwardProp = s,
        Object.defineProperty(p, "toString", {
            value: function() {
                return "." + o
            }
        }),
        p.withComponent = function(g, v) {
            return A(g, k({}, t, v, {
                shouldForwardProp: gB(p, v, !0)
            })).apply(void 0, c)
        }
        ,
        p
    }
}
  , dU = ["a", "abbr", "address", "area", "article", "aside", "audio", "b", "base", "bdi", "bdo", "big", "blockquote", "body", "br", "button", "canvas", "caption", "cite", "code", "col", "colgroup", "data", "datalist", "dd", "del", "details", "dfn", "dialog", "div", "dl", "dt", "em", "embed", "fieldset", "figcaption", "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "iframe", "img", "input", "ins", "kbd", "keygen", "label", "legend", "li", "link", "main", "map", "mark", "marquee", "menu", "menuitem", "meta", "meter", "nav", "noscript", "object", "ol", "optgroup", "option", "output", "p", "param", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "script", "section", "select", "small", "source", "span", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "textarea", "tfoot", "th", "thead", "time", "title", "tr", "track", "u", "ul", "var", "video", "wbr", "circle", "clipPath", "defs", "ellipse", "foreignObject", "g", "image", "line", "linearGradient", "mask", "path", "pattern", "polygon", "polyline", "radialGradient", "rect", "stop", "svg", "text", "tspan"]
  , au = BU.bind();
dU.forEach(function(A) {
    au[A] = au(A)
});
function gU(A, e) {
    return au(A, e)
}
const pU = (A, e) => {
    Array.isArray(A.__emotion_styles) && (A.__emotion_styles = e(A.__emotion_styles))
}
;
function Ct(A) {
    if (typeof A != "object" || A === null)
        return !1;
    const e = Object.getPrototypeOf(A);
    return (e === null || e === Object.prototype || Object.getPrototypeOf(e) === null) && !(Symbol.toStringTag in A) && !(Symbol.iterator in A)
}
function ah(A) {
    if (!Ct(A))
        return A;
    const e = {};
    return Object.keys(A).forEach(t => {
        e[t] = ah(A[t])
    }
    ),
    e
}
function Re(A, e, t={
    clone: !0
}) {
    const r = t.clone ? k({}, A) : A;
    return Ct(A) && Ct(e) && Object.keys(e).forEach(n => {
        n !== "__proto__" && (Ct(e[n]) && n in A && Ct(A[n]) ? r[n] = Re(A[n], e[n], t) : t.clone ? r[n] = Ct(e[n]) ? ah(e[n]) : e[n] : r[n] = e[n])
    }
    ),
    r
}
function VA(A) {
    if (typeof A != "string")
        throw new Error(en(7));
    return A.charAt(0).toUpperCase() + A.slice(1)
}
function hU(A, e) {
    typeof A == "function" ? A(e) : A && (A.current = e)
}
const wU = typeof window < "u" ? T.useLayoutEffect : T.useEffect;
function zi(A) {
    const e = T.useRef(A);
    return wU( () => {
        e.current = A
    }
    ),
    T.useRef( (...t) => (0,
    e.current)(...t)).current
}
function pB(...A) {
    return T.useMemo( () => A.every(e => e == null) ? null : e => {
        A.forEach(t => {
            hU(t, e)
        }
        )
    }
    , A)
}
let Js = !0, lu = !1, hB;
const QU = {
    text: !0,
    search: !0,
    url: !0,
    tel: !0,
    email: !0,
    password: !0,
    number: !0,
    date: !0,
    month: !0,
    week: !0,
    time: !0,
    datetime: !0,
    "datetime-local": !0
};
function CU(A) {
    const {type: e, tagName: t} = A;
    return !!(t === "INPUT" && QU[e] && !A.readOnly || t === "TEXTAREA" && !A.readOnly || A.isContentEditable)
}
function UU(A) {
    A.metaKey || A.altKey || A.ctrlKey || (Js = !0)
}
function Wa() {
    Js = !1
}
function FU() {
    this.visibilityState === "hidden" && lu && (Js = !0)
}
function mU(A) {
    A.addEventListener("keydown", UU, !0),
    A.addEventListener("mousedown", Wa, !0),
    A.addEventListener("pointerdown", Wa, !0),
    A.addEventListener("touchstart", Wa, !0),
    A.addEventListener("visibilitychange", FU, !0)
}
function vU(A) {
    const {target: e} = A;
    try {
        return e.matches(":focus-visible")
    } catch {}
    return Js || CU(e)
}
function yU() {
    const A = T.useCallback(n => {
        n != null && mU(n.ownerDocument)
    }
    , [])
      , e = T.useRef(!1);
    function t() {
        return e.current ? (lu = !0,
        window.clearTimeout(hB),
        hB = window.setTimeout( () => {
            lu = !1
        }
        , 100),
        e.current = !1,
        !0) : !1
    }
    function r(n) {
        return vU(n) ? (e.current = !0,
        !0) : !1
    }
    return {
        isFocusVisibleRef: e,
        onFocus: r,
        onBlur: t,
        ref: A
    }
}
function xc(A, e) {
    const t = k({}, e);
    return Object.keys(A).forEach(r => {
        if (r.toString().match(/^(components|slots)$/))
            t[r] = k({}, A[r], t[r]);
        else if (r.toString().match(/^(componentsProps|slotProps)$/)) {
            const n = A[r] || {}
              , i = e[r];
            t[r] = {},
            !i || !Object.keys(i) ? t[r] = n : !n || !Object.keys(n) ? t[r] = i : (t[r] = k({}, i),
            Object.keys(n).forEach(o => {
                t[r][o] = xc(n[o], i[o])
            }
            ))
        } else
            t[r] === void 0 && (t[r] = A[r])
    }
    ),
    t
}
function Sc(A, e, t=void 0) {
    const r = {};
    return Object.keys(A).forEach(n => {
        r[n] = A[n].reduce( (i, o) => {
            if (o) {
                const s = e(o);
                s !== "" && i.push(s),
                t && t[o] && i.push(t[o])
            }
            return i
        }
        , []).join(" ")
    }
    ),
    r
}
const wB = A => A
  , EU = () => {
    let A = wB;
    return {
        configure(e) {
            A = e
        },
        generate(e) {
            return A(e)
        },
        reset() {
            A = wB
        }
    }
}
  , HU = EU()
  , IU = {
    active: "active",
    checked: "checked",
    completed: "completed",
    disabled: "disabled",
    error: "error",
    expanded: "expanded",
    focused: "focused",
    focusVisible: "focusVisible",
    open: "open",
    readOnly: "readOnly",
    required: "required",
    selected: "selected"
};
function $s(A, e, t="Mui") {
    const r = IU[e];
    return r ? `${t}-${r}` : `${HU.generate(A)}-${e}`
}
function Ys(A, e, t="Mui") {
    const r = {};
    return e.forEach(n => {
        r[n] = $s(A, n, t)
    }
    ),
    r
}
function xU(A, e=Number.MIN_SAFE_INTEGER, t=Number.MAX_SAFE_INTEGER) {
    return Math.max(e, Math.min(A, t))
}
const SU = ["values", "unit", "step"]
  , LU = A => {
    const e = Object.keys(A).map(t => ({
        key: t,
        val: A[t]
    })) || [];
    return e.sort( (t, r) => t.val - r.val),
    e.reduce( (t, r) => k({}, t, {
        [r.key]: r.val
    }), {})
}
;
function KU(A) {
    const {values: e={
        xs: 0,
        sm: 600,
        md: 900,
        lg: 1200,
        xl: 1536
    }, unit: t="px", step: r=5} = A
      , n = fe(A, SU)
      , i = LU(e)
      , o = Object.keys(i);
    function s(f) {
        return `@media (min-width:${typeof e[f] == "number" ? e[f] : f}${t})`
    }
    function a(f) {
        return `@media (max-width:${(typeof e[f] == "number" ? e[f] : f) - r / 100}${t})`
    }
    function l(f, w) {
        const p = o.indexOf(w);
        return `@media (min-width:${typeof e[f] == "number" ? e[f] : f}${t}) and (max-width:${(p !== -1 && typeof e[o[p]] == "number" ? e[o[p]] : w) - r / 100}${t})`
    }
    function u(f) {
        return o.indexOf(f) + 1 < o.length ? l(f, o[o.indexOf(f) + 1]) : s(f)
    }
    function c(f) {
        const w = o.indexOf(f);
        return w === 0 ? s(o[1]) : w === o.length - 1 ? a(o[w]) : l(f, o[o.indexOf(f) + 1]).replace("@media", "@media not all and")
    }
    return k({
        keys: o,
        values: i,
        up: s,
        down: a,
        between: l,
        only: u,
        not: c,
        unit: t
    }, n)
}
const TU = {
    borderRadius: 4
}
  , kU = TU;
function Vn(A, e) {
    return e ? Re(A, e, {
        clone: !1
    }) : A
}
const Lc = {
    xs: 0,
    sm: 600,
    md: 900,
    lg: 1200,
    xl: 1536
}
  , QB = {
    keys: ["xs", "sm", "md", "lg", "xl"],
    up: A => `@media (min-width:${Lc[A]}px)`
};
function ut(A, e, t) {
    const r = A.theme || {};
    if (Array.isArray(e)) {
        const i = r.breakpoints || QB;
        return e.reduce( (o, s, a) => (o[i.up(i.keys[a])] = t(e[a]),
        o), {})
    }
    if (typeof e == "object") {
        const i = r.breakpoints || QB;
        return Object.keys(e).reduce( (o, s) => {
            if (Object.keys(i.values || Lc).indexOf(s) !== -1) {
                const a = i.up(s);
                o[a] = t(e[s], s)
            } else {
                const a = s;
                o[a] = e[a]
            }
            return o
        }
        , {})
    }
    return t(e)
}
function DU(A={}) {
    var e;
    return ((e = A.keys) == null ? void 0 : e.reduce( (r, n) => {
        const i = A.up(n);
        return r[i] = {},
        r
    }
    , {})) || {}
}
function OU(A, e) {
    return A.reduce( (t, r) => {
        const n = t[r];
        return (!n || Object.keys(n).length === 0) && delete t[r],
        t
    }
    , e)
}
function js(A, e, t=!0) {
    if (!e || typeof e != "string")
        return null;
    if (A && A.vars && t) {
        const r = `vars.${e}`.split(".").reduce( (n, i) => n && n[i] ? n[i] : null, A);
        if (r != null)
            return r
    }
    return e.split(".").reduce( (r, n) => r && r[n] != null ? r[n] : null, A)
}
function as(A, e, t, r=t) {
    let n;
    return typeof A == "function" ? n = A(t) : Array.isArray(A) ? n = A[t] || r : n = js(A, t) || r,
    e && (n = e(n, r, A)),
    n
}
function pA(A) {
    const {prop: e, cssProperty: t=A.prop, themeKey: r, transform: n} = A
      , i = o => {
        if (o[e] == null)
            return null;
        const s = o[e]
          , a = o.theme
          , l = js(a, r) || {};
        return ut(o, s, c => {
            let f = as(l, n, c);
            return c === f && typeof c == "string" && (f = as(l, n, `${e}${c === "default" ? "" : VA(c)}`, c)),
            t === !1 ? f : {
                [t]: f
            }
        }
        )
    }
    ;
    return i.propTypes = {},
    i.filterProps = [e],
    i
}
function MU(A) {
    const e = {};
    return t => (e[t] === void 0 && (e[t] = A(t)),
    e[t])
}
const RU = {
    m: "margin",
    p: "padding"
}
  , bU = {
    t: "Top",
    r: "Right",
    b: "Bottom",
    l: "Left",
    x: ["Left", "Right"],
    y: ["Top", "Bottom"]
}
  , CB = {
    marginX: "mx",
    marginY: "my",
    paddingX: "px",
    paddingY: "py"
}
  , NU = MU(A => {
    if (A.length > 2)
        if (CB[A])
            A = CB[A];
        else
            return [A];
    const [e,t] = A.split("")
      , r = RU[e]
      , n = bU[t] || "";
    return Array.isArray(n) ? n.map(i => r + i) : [r + n]
}
)
  , Kc = ["m", "mt", "mr", "mb", "ml", "mx", "my", "margin", "marginTop", "marginRight", "marginBottom", "marginLeft", "marginX", "marginY", "marginInline", "marginInlineStart", "marginInlineEnd", "marginBlock", "marginBlockStart", "marginBlockEnd"]
  , Tc = ["p", "pt", "pr", "pb", "pl", "px", "py", "padding", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft", "paddingX", "paddingY", "paddingInline", "paddingInlineStart", "paddingInlineEnd", "paddingBlock", "paddingBlockStart", "paddingBlockEnd"];
[...Kc, ...Tc];
function mi(A, e, t, r) {
    var n;
    const i = (n = js(A, e, !1)) != null ? n : t;
    return typeof i == "number" ? o => typeof o == "string" ? o : i * o : Array.isArray(i) ? o => typeof o == "string" ? o : i[o] : typeof i == "function" ? i : () => {}
}
function lh(A) {
    return mi(A, "spacing", 8)
}
function vi(A, e) {
    if (typeof e == "string" || e == null)
        return e;
    const t = Math.abs(e)
      , r = A(t);
    return e >= 0 ? r : typeof r == "number" ? -r : `-${r}`
}
function _U(A, e) {
    return t => A.reduce( (r, n) => (r[n] = vi(e, t),
    r), {})
}
function PU(A, e, t, r) {
    if (e.indexOf(t) === -1)
        return null;
    const n = NU(t)
      , i = _U(n, r)
      , o = A[t];
    return ut(A, o, i)
}
function uh(A, e) {
    const t = lh(A.theme);
    return Object.keys(A).map(r => PU(A, e, r, t)).reduce(Vn, {})
}
function lA(A) {
    return uh(A, Kc)
}
lA.propTypes = {};
lA.filterProps = Kc;
function uA(A) {
    return uh(A, Tc)
}
uA.propTypes = {};
uA.filterProps = Tc;
function VU(A=8) {
    if (A.mui)
        return A;
    const e = lh({
        spacing: A
    })
      , t = (...r) => (r.length === 0 ? [1] : r).map(i => {
        const o = e(i);
        return typeof o == "number" ? `${o}px` : o
    }
    ).join(" ");
    return t.mui = !0,
    t
}
function Zs(...A) {
    const e = A.reduce( (r, n) => (n.filterProps.forEach(i => {
        r[i] = n
    }
    ),
    r), {})
      , t = r => Object.keys(r).reduce( (n, i) => e[i] ? Vn(n, e[i](r)) : n, {});
    return t.propTypes = {},
    t.filterProps = A.reduce( (r, n) => r.concat(n.filterProps), []),
    t
}
function Fe(A) {
    return typeof A != "number" ? A : `${A}px solid`
}
function Se(A, e) {
    return pA({
        prop: A,
        themeKey: "borders",
        transform: e
    })
}
const GU = Se("border", Fe)
  , XU = Se("borderTop", Fe)
  , zU = Se("borderRight", Fe)
  , WU = Se("borderBottom", Fe)
  , JU = Se("borderLeft", Fe)
  , $U = Se("borderColor")
  , YU = Se("borderTopColor")
  , jU = Se("borderRightColor")
  , ZU = Se("borderBottomColor")
  , qU = Se("borderLeftColor")
  , AF = Se("outline", Fe)
  , eF = Se("outlineColor")
  , qs = A => {
    if (A.borderRadius !== void 0 && A.borderRadius !== null) {
        const e = mi(A.theme, "shape.borderRadius", 4)
          , t = r => ({
            borderRadius: vi(e, r)
        });
        return ut(A, A.borderRadius, t)
    }
    return null
}
;
qs.propTypes = {};
qs.filterProps = ["borderRadius"];
Zs(GU, XU, zU, WU, JU, $U, YU, jU, ZU, qU, qs, AF, eF);
const Aa = A => {
    if (A.gap !== void 0 && A.gap !== null) {
        const e = mi(A.theme, "spacing", 8)
          , t = r => ({
            gap: vi(e, r)
        });
        return ut(A, A.gap, t)
    }
    return null
}
;
Aa.propTypes = {};
Aa.filterProps = ["gap"];
const ea = A => {
    if (A.columnGap !== void 0 && A.columnGap !== null) {
        const e = mi(A.theme, "spacing", 8)
          , t = r => ({
            columnGap: vi(e, r)
        });
        return ut(A, A.columnGap, t)
    }
    return null
}
;
ea.propTypes = {};
ea.filterProps = ["columnGap"];
const ta = A => {
    if (A.rowGap !== void 0 && A.rowGap !== null) {
        const e = mi(A.theme, "spacing", 8)
          , t = r => ({
            rowGap: vi(e, r)
        });
        return ut(A, A.rowGap, t)
    }
    return null
}
;
ta.propTypes = {};
ta.filterProps = ["rowGap"];
const tF = pA({
    prop: "gridColumn"
})
  , rF = pA({
    prop: "gridRow"
})
  , nF = pA({
    prop: "gridAutoFlow"
})
  , iF = pA({
    prop: "gridAutoColumns"
})
  , oF = pA({
    prop: "gridAutoRows"
})
  , sF = pA({
    prop: "gridTemplateColumns"
})
  , aF = pA({
    prop: "gridTemplateRows"
})
  , lF = pA({
    prop: "gridTemplateAreas"
})
  , uF = pA({
    prop: "gridArea"
});
Zs(Aa, ea, ta, tF, rF, nF, iF, oF, sF, aF, lF, uF);
function Xr(A, e) {
    return e === "grey" ? e : A
}
const cF = pA({
    prop: "color",
    themeKey: "palette",
    transform: Xr
})
  , fF = pA({
    prop: "bgcolor",
    cssProperty: "backgroundColor",
    themeKey: "palette",
    transform: Xr
})
  , BF = pA({
    prop: "backgroundColor",
    themeKey: "palette",
    transform: Xr
});
Zs(cF, fF, BF);
function ie(A) {
    return A <= 1 && A !== 0 ? `${A * 100}%` : A
}
const dF = pA({
    prop: "width",
    transform: ie
})
  , kc = A => {
    if (A.maxWidth !== void 0 && A.maxWidth !== null) {
        const e = t => {
            var r, n;
            const i = ((r = A.theme) == null || (r = r.breakpoints) == null || (r = r.values) == null ? void 0 : r[t]) || Lc[t];
            return i ? ((n = A.theme) == null || (n = n.breakpoints) == null ? void 0 : n.unit) !== "px" ? {
                maxWidth: `${i}${A.theme.breakpoints.unit}`
            } : {
                maxWidth: i
            } : {
                maxWidth: ie(t)
            }
        }
        ;
        return ut(A, A.maxWidth, e)
    }
    return null
}
;
kc.filterProps = ["maxWidth"];
const gF = pA({
    prop: "minWidth",
    transform: ie
})
  , pF = pA({
    prop: "height",
    transform: ie
})
  , hF = pA({
    prop: "maxHeight",
    transform: ie
})
  , wF = pA({
    prop: "minHeight",
    transform: ie
});
pA({
    prop: "size",
    cssProperty: "width",
    transform: ie
});
pA({
    prop: "size",
    cssProperty: "height",
    transform: ie
});
const QF = pA({
    prop: "boxSizing"
});
Zs(dF, kc, gF, pF, hF, wF, QF);
const CF = {
    border: {
        themeKey: "borders",
        transform: Fe
    },
    borderTop: {
        themeKey: "borders",
        transform: Fe
    },
    borderRight: {
        themeKey: "borders",
        transform: Fe
    },
    borderBottom: {
        themeKey: "borders",
        transform: Fe
    },
    borderLeft: {
        themeKey: "borders",
        transform: Fe
    },
    borderColor: {
        themeKey: "palette"
    },
    borderTopColor: {
        themeKey: "palette"
    },
    borderRightColor: {
        themeKey: "palette"
    },
    borderBottomColor: {
        themeKey: "palette"
    },
    borderLeftColor: {
        themeKey: "palette"
    },
    outline: {
        themeKey: "borders",
        transform: Fe
    },
    outlineColor: {
        themeKey: "palette"
    },
    borderRadius: {
        themeKey: "shape.borderRadius",
        style: qs
    },
    color: {
        themeKey: "palette",
        transform: Xr
    },
    bgcolor: {
        themeKey: "palette",
        cssProperty: "backgroundColor",
        transform: Xr
    },
    backgroundColor: {
        themeKey: "palette",
        transform: Xr
    },
    p: {
        style: uA
    },
    pt: {
        style: uA
    },
    pr: {
        style: uA
    },
    pb: {
        style: uA
    },
    pl: {
        style: uA
    },
    px: {
        style: uA
    },
    py: {
        style: uA
    },
    padding: {
        style: uA
    },
    paddingTop: {
        style: uA
    },
    paddingRight: {
        style: uA
    },
    paddingBottom: {
        style: uA
    },
    paddingLeft: {
        style: uA
    },
    paddingX: {
        style: uA
    },
    paddingY: {
        style: uA
    },
    paddingInline: {
        style: uA
    },
    paddingInlineStart: {
        style: uA
    },
    paddingInlineEnd: {
        style: uA
    },
    paddingBlock: {
        style: uA
    },
    paddingBlockStart: {
        style: uA
    },
    paddingBlockEnd: {
        style: uA
    },
    m: {
        style: lA
    },
    mt: {
        style: lA
    },
    mr: {
        style: lA
    },
    mb: {
        style: lA
    },
    ml: {
        style: lA
    },
    mx: {
        style: lA
    },
    my: {
        style: lA
    },
    margin: {
        style: lA
    },
    marginTop: {
        style: lA
    },
    marginRight: {
        style: lA
    },
    marginBottom: {
        style: lA
    },
    marginLeft: {
        style: lA
    },
    marginX: {
        style: lA
    },
    marginY: {
        style: lA
    },
    marginInline: {
        style: lA
    },
    marginInlineStart: {
        style: lA
    },
    marginInlineEnd: {
        style: lA
    },
    marginBlock: {
        style: lA
    },
    marginBlockStart: {
        style: lA
    },
    marginBlockEnd: {
        style: lA
    },
    displayPrint: {
        cssProperty: !1,
        transform: A => ({
            "@media print": {
                display: A
            }
        })
    },
    display: {},
    overflow: {},
    textOverflow: {},
    visibility: {},
    whiteSpace: {},
    flexBasis: {},
    flexDirection: {},
    flexWrap: {},
    justifyContent: {},
    alignItems: {},
    alignContent: {},
    order: {},
    flex: {},
    flexGrow: {},
    flexShrink: {},
    alignSelf: {},
    justifyItems: {},
    justifySelf: {},
    gap: {
        style: Aa
    },
    rowGap: {
        style: ta
    },
    columnGap: {
        style: ea
    },
    gridColumn: {},
    gridRow: {},
    gridAutoFlow: {},
    gridAutoColumns: {},
    gridAutoRows: {},
    gridTemplateColumns: {},
    gridTemplateRows: {},
    gridTemplateAreas: {},
    gridArea: {},
    position: {},
    zIndex: {
        themeKey: "zIndex"
    },
    top: {},
    right: {},
    bottom: {},
    left: {},
    boxShadow: {
        themeKey: "shadows"
    },
    width: {
        transform: ie
    },
    maxWidth: {
        style: kc
    },
    minWidth: {
        transform: ie
    },
    height: {
        transform: ie
    },
    maxHeight: {
        transform: ie
    },
    minHeight: {
        transform: ie
    },
    boxSizing: {},
    fontFamily: {
        themeKey: "typography"
    },
    fontSize: {
        themeKey: "typography"
    },
    fontStyle: {
        themeKey: "typography"
    },
    fontWeight: {
        themeKey: "typography"
    },
    letterSpacing: {},
    textTransform: {},
    lineHeight: {},
    textAlign: {},
    typography: {
        cssProperty: !1,
        themeKey: "typography"
    }
}
  , Dc = CF;
function UF(...A) {
    const e = A.reduce( (r, n) => r.concat(Object.keys(n)), [])
      , t = new Set(e);
    return A.every(r => t.size === Object.keys(r).length)
}
function FF(A, e) {
    return typeof A == "function" ? A(e) : A
}
function mF() {
    function A(t, r, n, i) {
        const o = {
            [t]: r,
            theme: n
        }
          , s = i[t];
        if (!s)
            return {
                [t]: r
            };
        const {cssProperty: a=t, themeKey: l, transform: u, style: c} = s;
        if (r == null)
            return null;
        if (l === "typography" && r === "inherit")
            return {
                [t]: r
            };
        const f = js(n, l) || {};
        return c ? c(o) : ut(o, r, p => {
            let g = as(f, u, p);
            return p === g && typeof p == "string" && (g = as(f, u, `${t}${p === "default" ? "" : VA(p)}`, p)),
            a === !1 ? g : {
                [a]: g
            }
        }
        )
    }
    function e(t) {
        var r;
        const {sx: n, theme: i={}} = t || {};
        if (!n)
            return null;
        const o = (r = i.unstable_sxConfig) != null ? r : Dc;
        function s(a) {
            let l = a;
            if (typeof a == "function")
                l = a(i);
            else if (typeof a != "object")
                return a;
            if (!l)
                return null;
            const u = DU(i.breakpoints)
              , c = Object.keys(u);
            let f = u;
            return Object.keys(l).forEach(w => {
                const p = FF(l[w], i);
                if (p != null)
                    if (typeof p == "object")
                        if (o[w])
                            f = Vn(f, A(w, p, i, o));
                        else {
                            const g = ut({
                                theme: i
                            }, p, v => ({
                                [w]: v
                            }));
                            UF(g, p) ? f[w] = e({
                                sx: p,
                                theme: i
                            }) : f = Vn(f, g)
                        }
                    else
                        f = Vn(f, A(w, p, i, o))
            }
            ),
            OU(c, f)
        }
        return Array.isArray(n) ? n.map(s) : s(n)
    }
    return e
}
const ra = mF();
ra.filterProps = ["sx"];
const vF = ["breakpoints", "palette", "spacing", "shape"];
function Oc(A={}, ...e) {
    const {breakpoints: t={}, palette: r={}, spacing: n, shape: i={}} = A
      , o = fe(A, vF)
      , s = KU(t)
      , a = VU(n);
    let l = Re({
        breakpoints: s,
        direction: "ltr",
        components: {},
        palette: k({
            mode: "light"
        }, r),
        spacing: a,
        shape: k({}, kU, i)
    }, o);
    return l = e.reduce( (u, c) => Re(u, c), l),
    l.unstable_sxConfig = k({}, Dc, o == null ? void 0 : o.unstable_sxConfig),
    l.unstable_sx = function(c) {
        return ra({
            sx: c,
            theme: this
        })
    }
    ,
    l
}
function yF(A) {
    return Object.keys(A).length === 0
}
function EF(A=null) {
    const e = T.useContext(sh);
    return !e || yF(e) ? A : e
}
const HF = Oc();
function IF(A=HF) {
    return EF(A)
}
function ch(A) {
    var e, t, r = "";
    if (typeof A == "string" || typeof A == "number")
        r += A;
    else if (typeof A == "object")
        if (Array.isArray(A)) {
            var n = A.length;
            for (e = 0; e < n; e++)
                A[e] && (t = ch(A[e])) && (r && (r += " "),
                r += t)
        } else
            for (t in A)
                A[t] && (r && (r += " "),
                r += t);
    return r
}
function ne() {
    for (var A, e, t = 0, r = "", n = arguments.length; t < n; t++)
        (A = arguments[t]) && (e = ch(A)) && (r && (r += " "),
        r += e);
    return r
}
const xF = ["variant"];
function UB(A) {
    return A.length === 0
}
function fh(A) {
    const {variant: e} = A
      , t = fe(A, xF);
    let r = e || "";
    return Object.keys(t).sort().forEach(n => {
        n === "color" ? r += UB(r) ? A[n] : VA(A[n]) : r += `${UB(r) ? n : VA(n)}${VA(A[n].toString())}`
    }
    ),
    r
}
const SF = ["name", "slot", "skipVariantsResolver", "skipSx", "overridesResolver"];
function LF(A) {
    return Object.keys(A).length === 0
}
function KF(A) {
    return typeof A == "string" && A.charCodeAt(0) > 96
}
const TF = (A, e) => e.components && e.components[A] && e.components[A].styleOverrides ? e.components[A].styleOverrides : null
  , ls = A => {
    let e = 0;
    const t = {};
    return A && A.forEach(r => {
        let n = "";
        typeof r.props == "function" ? (n = `callback${e}`,
        e += 1) : n = fh(r.props),
        t[n] = r.style
    }
    ),
    t
}
  , kF = (A, e) => {
    let t = [];
    return e && e.components && e.components[A] && e.components[A].variants && (t = e.components[A].variants),
    ls(t)
}
  , us = (A, e, t) => {
    const {ownerState: r={}} = A
      , n = [];
    let i = 0;
    return t && t.forEach(o => {
        let s = !0;
        if (typeof o.props == "function") {
            const a = k({}, A, r);
            s = o.props(a)
        } else
            Object.keys(o.props).forEach(a => {
                r[a] !== o.props[a] && A[a] !== o.props[a] && (s = !1)
            }
            );
        s && (typeof o.props == "function" ? n.push(e[`callback${i}`]) : n.push(e[fh(o.props)])),
        typeof o.props == "function" && (i += 1)
    }
    ),
    n
}
  , DF = (A, e, t, r) => {
    var n;
    const i = t == null || (n = t.components) == null || (n = n[r]) == null ? void 0 : n.variants;
    return us(A, e, i)
}
;
function Ko(A) {
    return A !== "ownerState" && A !== "theme" && A !== "sx" && A !== "as"
}
const OF = Oc()
  , MF = A => A && A.charAt(0).toLowerCase() + A.slice(1);
function To({defaultTheme: A, theme: e, themeId: t}) {
    return LF(e) ? A : e[t] || e
}
function RF(A) {
    return A ? (e, t) => t[A] : null
}
const FB = ({styledArg: A, props: e, defaultTheme: t, themeId: r}) => {
    const n = A(k({}, e, {
        theme: To(k({}, e, {
            defaultTheme: t,
            themeId: r
        }))
    }));
    let i;
    if (n && n.variants && (i = n.variants,
    delete n.variants),
    i) {
        const o = us(e, ls(i), i);
        return [n, ...o]
    }
    return n
}
;
function bF(A={}) {
    const {themeId: e, defaultTheme: t=OF, rootShouldForwardProp: r=Ko, slotShouldForwardProp: n=Ko} = A
      , i = o => ra(k({}, o, {
        theme: To(k({}, o, {
            defaultTheme: t,
            themeId: e
        }))
    }));
    return i.__mui_systemSx = !0,
    (o, s={}) => {
        pU(o, Q => Q.filter(U => !(U != null && U.__mui_systemSx)));
        const {name: a, slot: l, skipVariantsResolver: u, skipSx: c, overridesResolver: f=RF(MF(l))} = s
          , w = fe(s, SF)
          , p = u !== void 0 ? u : l && l !== "Root" && l !== "root" || !1
          , g = c || !1;
        let v, d = Ko;
        l === "Root" || l === "root" ? d = r : l ? d = n : KF(o) && (d = void 0);
        const B = gU(o, k({
            shouldForwardProp: d,
            label: v
        }, w))
          , h = (Q, ...U) => {
            const C = U ? U.map(m => {
                if (typeof m == "function" && m.__emotion_real !== m)
                    return R => FB({
                        styledArg: m,
                        props: R,
                        defaultTheme: t,
                        themeId: e
                    });
                if (Ct(m)) {
                    let R = m, N;
                    return m && m.variants && (N = m.variants,
                    delete R.variants,
                    R = M => {
                        let V = m;
                        return us(M, ls(N), N).forEach(j => {
                            V = Re(V, j)
                        }
                        ),
                        V
                    }
                    ),
                    R
                }
                return m
            }
            ) : [];
            let F = Q;
            if (Ct(Q)) {
                let m;
                Q && Q.variants && (m = Q.variants,
                delete F.variants,
                F = R => {
                    let N = Q;
                    return us(R, ls(m), m).forEach(V => {
                        N = Re(N, V)
                    }
                    ),
                    N
                }
                )
            } else
                typeof Q == "function" && Q.__emotion_real !== Q && (F = m => FB({
                    styledArg: Q,
                    props: m,
                    defaultTheme: t,
                    themeId: e
                }));
            a && f && C.push(m => {
                const R = To(k({}, m, {
                    defaultTheme: t,
                    themeId: e
                }))
                  , N = TF(a, R);
                if (N) {
                    const M = {};
                    return Object.entries(N).forEach( ([V,UA]) => {
                        M[V] = typeof UA == "function" ? UA(k({}, m, {
                            theme: R
                        })) : UA
                    }
                    ),
                    f(m, M)
                }
                return null
            }
            ),
            a && !p && C.push(m => {
                const R = To(k({}, m, {
                    defaultTheme: t,
                    themeId: e
                }));
                return DF(m, kF(a, R), R, a)
            }
            ),
            g || C.push(i);
            const y = C.length - U.length;
            if (Array.isArray(Q) && y > 0) {
                const m = new Array(y).fill("");
                F = [...Q, ...m],
                F.raw = [...Q.raw, ...m]
            }
            const H = B(F, ...C);
            return o.muiName && (H.muiName = o.muiName),
            H
        }
        ;
        return B.withConfig && (h.withConfig = B.withConfig),
        h
    }
}
function NF(A) {
    const {theme: e, name: t, props: r} = A;
    return !e || !e.components || !e.components[t] || !e.components[t].defaultProps ? r : xc(e.components[t].defaultProps, r)
}
function _F({props: A, name: e, defaultTheme: t, themeId: r}) {
    let n = IF(t);
    return r && (n = n[r] || n),
    NF({
        theme: n,
        name: e,
        props: A
    })
}
function Mc(A, e=0, t=1) {
    return xU(A, e, t)
}
function PF(A) {
    A = A.slice(1);
    const e = new RegExp(`.{1,${A.length >= 6 ? 2 : 1}}`,"g");
    let t = A.match(e);
    return t && t[0].length === 1 && (t = t.map(r => r + r)),
    t ? `rgb${t.length === 4 ? "a" : ""}(${t.map( (r, n) => n < 3 ? parseInt(r, 16) : Math.round(parseInt(r, 16) / 255 * 1e3) / 1e3).join(", ")})` : ""
}
function or(A) {
    if (A.type)
        return A;
    if (A.charAt(0) === "#")
        return or(PF(A));
    const e = A.indexOf("(")
      , t = A.substring(0, e);
    if (["rgb", "rgba", "hsl", "hsla", "color"].indexOf(t) === -1)
        throw new Error(en(9, A));
    let r = A.substring(e + 1, A.length - 1), n;
    if (t === "color") {
        if (r = r.split(" "),
        n = r.shift(),
        r.length === 4 && r[3].charAt(0) === "/" && (r[3] = r[3].slice(1)),
        ["srgb", "display-p3", "a98-rgb", "prophoto-rgb", "rec-2020"].indexOf(n) === -1)
            throw new Error(en(10, n))
    } else
        r = r.split(",");
    return r = r.map(i => parseFloat(i)),
    {
        type: t,
        values: r,
        colorSpace: n
    }
}
function na(A) {
    const {type: e, colorSpace: t} = A;
    let {values: r} = A;
    return e.indexOf("rgb") !== -1 ? r = r.map( (n, i) => i < 3 ? parseInt(n, 10) : n) : e.indexOf("hsl") !== -1 && (r[1] = `${r[1]}%`,
    r[2] = `${r[2]}%`),
    e.indexOf("color") !== -1 ? r = `${t} ${r.join(" ")}` : r = `${r.join(", ")}`,
    `${e}(${r})`
}
function VF(A) {
    A = or(A);
    const {values: e} = A
      , t = e[0]
      , r = e[1] / 100
      , n = e[2] / 100
      , i = r * Math.min(n, 1 - n)
      , o = (l, u=(l + t / 30) % 12) => n - i * Math.max(Math.min(u - 3, 9 - u, 1), -1);
    let s = "rgb";
    const a = [Math.round(o(0) * 255), Math.round(o(8) * 255), Math.round(o(4) * 255)];
    return A.type === "hsla" && (s += "a",
    a.push(e[3])),
    na({
        type: s,
        values: a
    })
}
function mB(A) {
    A = or(A);
    let e = A.type === "hsl" || A.type === "hsla" ? or(VF(A)).values : A.values;
    return e = e.map(t => (A.type !== "color" && (t /= 255),
    t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4)),
    Number((.2126 * e[0] + .7152 * e[1] + .0722 * e[2]).toFixed(3))
}
function GF(A, e) {
    const t = mB(A)
      , r = mB(e);
    return (Math.max(t, r) + .05) / (Math.min(t, r) + .05)
}
function Mr(A, e) {
    return A = or(A),
    e = Mc(e),
    (A.type === "rgb" || A.type === "hsl") && (A.type += "a"),
    A.type === "color" ? A.values[3] = `/${e}` : A.values[3] = e,
    na(A)
}
function XF(A, e) {
    if (A = or(A),
    e = Mc(e),
    A.type.indexOf("hsl") !== -1)
        A.values[2] *= 1 - e;
    else if (A.type.indexOf("rgb") !== -1 || A.type.indexOf("color") !== -1)
        for (let t = 0; t < 3; t += 1)
            A.values[t] *= 1 - e;
    return na(A)
}
function zF(A, e) {
    if (A = or(A),
    e = Mc(e),
    A.type.indexOf("hsl") !== -1)
        A.values[2] += (100 - A.values[2]) * e;
    else if (A.type.indexOf("rgb") !== -1)
        for (let t = 0; t < 3; t += 1)
            A.values[t] += (255 - A.values[t]) * e;
    else if (A.type.indexOf("color") !== -1)
        for (let t = 0; t < 3; t += 1)
            A.values[t] += (1 - A.values[t]) * e;
    return na(A)
}
function WF(A, e) {
    return k({
        toolbar: {
            minHeight: 56,
            [A.up("xs")]: {
                "@media (orientation: landscape)": {
                    minHeight: 48
                }
            },
            [A.up("sm")]: {
                minHeight: 64
            }
        }
    }, e)
}
const JF = ["mode", "contrastThreshold", "tonalOffset"]
  , vB = {
    text: {
        primary: "rgba(0, 0, 0, 0.87)",
        secondary: "rgba(0, 0, 0, 0.6)",
        disabled: "rgba(0, 0, 0, 0.38)"
    },
    divider: "rgba(0, 0, 0, 0.12)",
    background: {
        paper: ui.white,
        default: ui.white
    },
    action: {
        active: "rgba(0, 0, 0, 0.54)",
        hover: "rgba(0, 0, 0, 0.04)",
        hoverOpacity: .04,
        selected: "rgba(0, 0, 0, 0.08)",
        selectedOpacity: .08,
        disabled: "rgba(0, 0, 0, 0.26)",
        disabledBackground: "rgba(0, 0, 0, 0.12)",
        disabledOpacity: .38,
        focus: "rgba(0, 0, 0, 0.12)",
        focusOpacity: .12,
        activatedOpacity: .12
    }
}
  , Ja = {
    text: {
        primary: ui.white,
        secondary: "rgba(255, 255, 255, 0.7)",
        disabled: "rgba(255, 255, 255, 0.5)",
        icon: "rgba(255, 255, 255, 0.5)"
    },
    divider: "rgba(255, 255, 255, 0.12)",
    background: {
        paper: "#121212",
        default: "#121212"
    },
    action: {
        active: ui.white,
        hover: "rgba(255, 255, 255, 0.08)",
        hoverOpacity: .08,
        selected: "rgba(255, 255, 255, 0.16)",
        selectedOpacity: .16,
        disabled: "rgba(255, 255, 255, 0.3)",
        disabledBackground: "rgba(255, 255, 255, 0.12)",
        disabledOpacity: .38,
        focus: "rgba(255, 255, 255, 0.12)",
        focusOpacity: .12,
        activatedOpacity: .24
    }
};
function yB(A, e, t, r) {
    const n = r.light || r
      , i = r.dark || r * 1.5;
    A[e] || (A.hasOwnProperty(t) ? A[e] = A[t] : e === "light" ? A.light = zF(A.main, n) : e === "dark" && (A.dark = XF(A.main, i)))
}
function $F(A="light") {
    return A === "dark" ? {
        main: dr[200],
        light: dr[50],
        dark: dr[400]
    } : {
        main: dr[700],
        light: dr[400],
        dark: dr[800]
    }
}
function YF(A="light") {
    return A === "dark" ? {
        main: Br[200],
        light: Br[50],
        dark: Br[400]
    } : {
        main: Br[500],
        light: Br[300],
        dark: Br[700]
    }
}
function jF(A="light") {
    return A === "dark" ? {
        main: fr[500],
        light: fr[300],
        dark: fr[700]
    } : {
        main: fr[700],
        light: fr[400],
        dark: fr[800]
    }
}
function ZF(A="light") {
    return A === "dark" ? {
        main: gr[400],
        light: gr[300],
        dark: gr[700]
    } : {
        main: gr[700],
        light: gr[500],
        dark: gr[900]
    }
}
function qF(A="light") {
    return A === "dark" ? {
        main: pr[400],
        light: pr[300],
        dark: pr[700]
    } : {
        main: pr[800],
        light: pr[500],
        dark: pr[900]
    }
}
function Am(A="light") {
    return A === "dark" ? {
        main: hn[400],
        light: hn[300],
        dark: hn[700]
    } : {
        main: "#ed6c02",
        light: hn[500],
        dark: hn[900]
    }
}
function em(A) {
    const {mode: e="light", contrastThreshold: t=3, tonalOffset: r=.2} = A
      , n = fe(A, JF)
      , i = A.primary || $F(e)
      , o = A.secondary || YF(e)
      , s = A.error || jF(e)
      , a = A.info || ZF(e)
      , l = A.success || qF(e)
      , u = A.warning || Am(e);
    function c(g) {
        return GF(g, Ja.text.primary) >= t ? Ja.text.primary : vB.text.primary
    }
    const f = ({color: g, name: v, mainShade: d=500, lightShade: B=300, darkShade: h=700}) => {
        if (g = k({}, g),
        !g.main && g[d] && (g.main = g[d]),
        !g.hasOwnProperty("main"))
            throw new Error(en(11, v ? ` (${v})` : "", d));
        if (typeof g.main != "string")
            throw new Error(en(12, v ? ` (${v})` : "", JSON.stringify(g.main)));
        return yB(g, "light", B, r),
        yB(g, "dark", h, r),
        g.contrastText || (g.contrastText = c(g.main)),
        g
    }
      , w = {
        dark: Ja,
        light: vB
    };
    return Re(k({
        common: k({}, ui),
        mode: e,
        primary: f({
            color: i,
            name: "primary"
        }),
        secondary: f({
            color: o,
            name: "secondary",
            mainShade: "A400",
            lightShade: "A200",
            darkShade: "A700"
        }),
        error: f({
            color: s,
            name: "error"
        }),
        warning: f({
            color: u,
            name: "warning"
        }),
        info: f({
            color: a,
            name: "info"
        }),
        success: f({
            color: l,
            name: "success"
        }),
        grey: cC,
        contrastThreshold: t,
        getContrastText: c,
        augmentColor: f,
        tonalOffset: r
    }, w[e]), n)
}
const tm = ["fontFamily", "fontSize", "fontWeightLight", "fontWeightRegular", "fontWeightMedium", "fontWeightBold", "htmlFontSize", "allVariants", "pxToRem"];
function rm(A) {
    return Math.round(A * 1e5) / 1e5
}
const EB = {
    textTransform: "uppercase"
}
  , HB = '"Roboto", "Helvetica", "Arial", sans-serif';
function nm(A, e) {
    const t = typeof e == "function" ? e(A) : e
      , {fontFamily: r=HB, fontSize: n=14, fontWeightLight: i=300, fontWeightRegular: o=400, fontWeightMedium: s=500, fontWeightBold: a=700, htmlFontSize: l=16, allVariants: u, pxToRem: c} = t
      , f = fe(t, tm)
      , w = n / 14
      , p = c || (d => `${d / l * w}rem`)
      , g = (d, B, h, Q, U) => k({
        fontFamily: r,
        fontWeight: d,
        fontSize: p(B),
        lineHeight: h
    }, r === HB ? {
        letterSpacing: `${rm(Q / B)}em`
    } : {}, U, u)
      , v = {
        h1: g(i, 96, 1.167, -1.5),
        h2: g(i, 60, 1.2, -.5),
        h3: g(o, 48, 1.167, 0),
        h4: g(o, 34, 1.235, .25),
        h5: g(o, 24, 1.334, 0),
        h6: g(s, 20, 1.6, .15),
        subtitle1: g(o, 16, 1.75, .15),
        subtitle2: g(s, 14, 1.57, .1),
        body1: g(o, 16, 1.5, .15),
        body2: g(o, 14, 1.43, .15),
        button: g(s, 14, 1.75, .4, EB),
        caption: g(o, 12, 1.66, .4),
        overline: g(o, 12, 2.66, 1, EB),
        inherit: {
            fontFamily: "inherit",
            fontWeight: "inherit",
            fontSize: "inherit",
            lineHeight: "inherit",
            letterSpacing: "inherit"
        }
    };
    return Re(k({
        htmlFontSize: l,
        pxToRem: p,
        fontFamily: r,
        fontSize: n,
        fontWeightLight: i,
        fontWeightRegular: o,
        fontWeightMedium: s,
        fontWeightBold: a
    }, v), f, {
        clone: !1
    })
}
const im = .2
  , om = .14
  , sm = .12;
function rA(...A) {
    return [`${A[0]}px ${A[1]}px ${A[2]}px ${A[3]}px rgba(0,0,0,${im})`, `${A[4]}px ${A[5]}px ${A[6]}px ${A[7]}px rgba(0,0,0,${om})`, `${A[8]}px ${A[9]}px ${A[10]}px ${A[11]}px rgba(0,0,0,${sm})`].join(",")
}
const am = ["none", rA(0, 2, 1, -1, 0, 1, 1, 0, 0, 1, 3, 0), rA(0, 3, 1, -2, 0, 2, 2, 0, 0, 1, 5, 0), rA(0, 3, 3, -2, 0, 3, 4, 0, 0, 1, 8, 0), rA(0, 2, 4, -1, 0, 4, 5, 0, 0, 1, 10, 0), rA(0, 3, 5, -1, 0, 5, 8, 0, 0, 1, 14, 0), rA(0, 3, 5, -1, 0, 6, 10, 0, 0, 1, 18, 0), rA(0, 4, 5, -2, 0, 7, 10, 1, 0, 2, 16, 1), rA(0, 5, 5, -3, 0, 8, 10, 1, 0, 3, 14, 2), rA(0, 5, 6, -3, 0, 9, 12, 1, 0, 3, 16, 2), rA(0, 6, 6, -3, 0, 10, 14, 1, 0, 4, 18, 3), rA(0, 6, 7, -4, 0, 11, 15, 1, 0, 4, 20, 3), rA(0, 7, 8, -4, 0, 12, 17, 2, 0, 5, 22, 4), rA(0, 7, 8, -4, 0, 13, 19, 2, 0, 5, 24, 4), rA(0, 7, 9, -4, 0, 14, 21, 2, 0, 5, 26, 4), rA(0, 8, 9, -5, 0, 15, 22, 2, 0, 6, 28, 5), rA(0, 8, 10, -5, 0, 16, 24, 2, 0, 6, 30, 5), rA(0, 8, 11, -5, 0, 17, 26, 2, 0, 6, 32, 5), rA(0, 9, 11, -5, 0, 18, 28, 2, 0, 7, 34, 6), rA(0, 9, 12, -6, 0, 19, 29, 2, 0, 7, 36, 6), rA(0, 10, 13, -6, 0, 20, 31, 3, 0, 8, 38, 7), rA(0, 10, 13, -6, 0, 21, 33, 3, 0, 8, 40, 7), rA(0, 10, 14, -6, 0, 22, 35, 3, 0, 8, 42, 7), rA(0, 11, 14, -7, 0, 23, 36, 3, 0, 9, 44, 8), rA(0, 11, 15, -7, 0, 24, 38, 3, 0, 9, 46, 8)]
  , lm = ["duration", "easing", "delay"]
  , um = {
    easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
    easeOut: "cubic-bezier(0.0, 0, 0.2, 1)",
    easeIn: "cubic-bezier(0.4, 0, 1, 1)",
    sharp: "cubic-bezier(0.4, 0, 0.6, 1)"
}
  , cm = {
    shortest: 150,
    shorter: 200,
    short: 250,
    standard: 300,
    complex: 375,
    enteringScreen: 225,
    leavingScreen: 195
};
function IB(A) {
    return `${Math.round(A)}ms`
}
function fm(A) {
    if (!A)
        return 0;
    const e = A / 36;
    return Math.round((4 + 15 * e ** .25 + e / 5) * 10)
}
function Bm(A) {
    const e = k({}, um, A.easing)
      , t = k({}, cm, A.duration);
    return k({
        getAutoHeightDuration: fm,
        create: (n=["all"], i={}) => {
            const {duration: o=t.standard, easing: s=e.easeInOut, delay: a=0} = i;
            return fe(i, lm),
            (Array.isArray(n) ? n : [n]).map(l => `${l} ${typeof o == "string" ? o : IB(o)} ${s} ${typeof a == "string" ? a : IB(a)}`).join(",")
        }
    }, A, {
        easing: e,
        duration: t
    })
}
const dm = {
    mobileStepper: 1e3,
    fab: 1050,
    speedDial: 1050,
    appBar: 1100,
    drawer: 1200,
    modal: 1300,
    snackbar: 1400,
    tooltip: 1500
}
  , gm = dm
  , pm = ["breakpoints", "mixins", "spacing", "palette", "transitions", "typography", "shape"];
function hm(A={}, ...e) {
    const {mixins: t={}, palette: r={}, transitions: n={}, typography: i={}} = A
      , o = fe(A, pm);
    if (A.vars)
        throw new Error(en(18));
    const s = em(r)
      , a = Oc(A);
    let l = Re(a, {
        mixins: WF(a.breakpoints, t),
        palette: s,
        shadows: am.slice(),
        typography: nm(s, i),
        transitions: Bm(n),
        zIndex: k({}, gm),
        applyDarkStyles(u) {
            return this.vars ? {
                [this.getColorSchemeSelector("dark").replace(/(\[[^\]]+\])/, ":where($1)")]: u
            } : this.palette.mode === "dark" ? u : {}
        }
    });
    return l = Re(l, o),
    l = e.reduce( (u, c) => Re(u, c), l),
    l.unstable_sxConfig = k({}, Dc, o == null ? void 0 : o.unstable_sxConfig),
    l.unstable_sx = function(c) {
        return ra({
            sx: c,
            theme: this
        })
    }
    ,
    l
}
const wm = hm()
  , Bh = wm;
function ia({props: A, name: e}) {
    return _F({
        props: A,
        name: e,
        defaultTheme: Bh,
        themeId: Gp
    })
}
const dh = A => Ko(A) && A !== "classes"
  , ur = bF({
    themeId: Gp,
    defaultTheme: Bh,
    rootShouldForwardProp: dh
})
  , xB = A => {
    let e;
    return A < 1 ? e = 5.11916 * A ** 2 : e = 4.5 * Math.log(A + 1) + 2,
    (e / 100).toFixed(2)
}
;
function uu(A, e) {
    return uu = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(r, n) {
        return r.__proto__ = n,
        r
    }
    ,
    uu(A, e)
}
function Qm(A, e) {
    A.prototype = Object.create(e.prototype),
    A.prototype.constructor = A,
    uu(A, e)
}
const SB = Xt.createContext(null);
function Cm(A) {
    if (A === void 0)
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return A
}
function Rc(A, e) {
    var t = function(i) {
        return e && T.isValidElement(i) ? e(i) : i
    }
      , r = Object.create(null);
    return A && T.Children.map(A, function(n) {
        return n
    }).forEach(function(n) {
        r[n.key] = t(n)
    }),
    r
}
function Um(A, e) {
    A = A || {},
    e = e || {};
    function t(u) {
        return u in e ? e[u] : A[u]
    }
    var r = Object.create(null)
      , n = [];
    for (var i in A)
        i in e ? n.length && (r[i] = n,
        n = []) : n.push(i);
    var o, s = {};
    for (var a in e) {
        if (r[a])
            for (o = 0; o < r[a].length; o++) {
                var l = r[a][o];
                s[r[a][o]] = t(l)
            }
        s[a] = t(a)
    }
    for (o = 0; o < n.length; o++)
        s[n[o]] = t(n[o]);
    return s
}
function $t(A, e, t) {
    return t[e] != null ? t[e] : A.props[e]
}
function Fm(A, e) {
    return Rc(A.children, function(t) {
        return T.cloneElement(t, {
            onExited: e.bind(null, t),
            in: !0,
            appear: $t(t, "appear", A),
            enter: $t(t, "enter", A),
            exit: $t(t, "exit", A)
        })
    })
}
function mm(A, e, t) {
    var r = Rc(A.children)
      , n = Um(e, r);
    return Object.keys(n).forEach(function(i) {
        var o = n[i];
        if (T.isValidElement(o)) {
            var s = i in e
              , a = i in r
              , l = e[i]
              , u = T.isValidElement(l) && !l.props.in;
            a && (!s || u) ? n[i] = T.cloneElement(o, {
                onExited: t.bind(null, o),
                in: !0,
                exit: $t(o, "exit", A),
                enter: $t(o, "enter", A)
            }) : !a && s && !u ? n[i] = T.cloneElement(o, {
                in: !1
            }) : a && s && T.isValidElement(l) && (n[i] = T.cloneElement(o, {
                onExited: t.bind(null, o),
                in: l.props.in,
                exit: $t(o, "exit", A),
                enter: $t(o, "enter", A)
            }))
        }
    }),
    n
}
var vm = Object.values || function(A) {
    return Object.keys(A).map(function(e) {
        return A[e]
    })
}
  , ym = {
    component: "div",
    childFactory: function(e) {
        return e
    }
}
  , bc = function(A) {
    Qm(e, A);
    function e(r, n) {
        var i;
        i = A.call(this, r, n) || this;
        var o = i.handleExited.bind(Cm(i));
        return i.state = {
            contextValue: {
                isMounting: !0
            },
            handleExited: o,
            firstRender: !0
        },
        i
    }
    var t = e.prototype;
    return t.componentDidMount = function() {
        this.mounted = !0,
        this.setState({
            contextValue: {
                isMounting: !1
            }
        })
    }
    ,
    t.componentWillUnmount = function() {
        this.mounted = !1
    }
    ,
    e.getDerivedStateFromProps = function(n, i) {
        var o = i.children
          , s = i.handleExited
          , a = i.firstRender;
        return {
            children: a ? Fm(n, s) : mm(n, o, s),
            firstRender: !1
        }
    }
    ,
    t.handleExited = function(n, i) {
        var o = Rc(this.props.children);
        n.key in o || (n.props.onExited && n.props.onExited(i),
        this.mounted && this.setState(function(s) {
            var a = k({}, s.children);
            return delete a[n.key],
            {
                children: a
            }
        }))
    }
    ,
    t.render = function() {
        var n = this.props
          , i = n.component
          , o = n.childFactory
          , s = fe(n, ["component", "childFactory"])
          , a = this.state.contextValue
          , l = vm(this.state.children).map(o);
        return delete s.appear,
        delete s.enter,
        delete s.exit,
        i === null ? Xt.createElement(SB.Provider, {
            value: a
        }, l) : Xt.createElement(SB.Provider, {
            value: a
        }, Xt.createElement(i, s, l))
    }
    ,
    e
}(Xt.Component);
bc.propTypes = {};
bc.defaultProps = ym;
const Em = bc;
function Hm(A) {
    return $s("MuiPaper", A)
}
Ys("MuiPaper", ["root", "rounded", "outlined", "elevation", "elevation0", "elevation1", "elevation2", "elevation3", "elevation4", "elevation5", "elevation6", "elevation7", "elevation8", "elevation9", "elevation10", "elevation11", "elevation12", "elevation13", "elevation14", "elevation15", "elevation16", "elevation17", "elevation18", "elevation19", "elevation20", "elevation21", "elevation22", "elevation23", "elevation24"]);
const Im = ["className", "component", "elevation", "square", "variant"]
  , xm = A => {
    const {square: e, elevation: t, variant: r, classes: n} = A
      , i = {
        root: ["root", r, !e && "rounded", r === "elevation" && `elevation${t}`]
    };
    return Sc(i, Hm, n)
}
  , Sm = ur("div", {
    name: "MuiPaper",
    slot: "Root",
    overridesResolver: (A, e) => {
        const {ownerState: t} = A;
        return [e.root, e[t.variant], !t.square && e.rounded, t.variant === "elevation" && e[`elevation${t.elevation}`]]
    }
})( ({theme: A, ownerState: e}) => {
    var t;
    return k({
        backgroundColor: (A.vars || A).palette.background.paper,
        color: (A.vars || A).palette.text.primary,
        transition: A.transitions.create("box-shadow")
    }, !e.square && {
        borderRadius: A.shape.borderRadius
    }, e.variant === "outlined" && {
        border: `1px solid ${(A.vars || A).palette.divider}`
    }, e.variant === "elevation" && k({
        boxShadow: (A.vars || A).shadows[e.elevation]
    }, !A.vars && A.palette.mode === "dark" && {
        backgroundImage: `linear-gradient(${Mr("#fff", xB(e.elevation))}, ${Mr("#fff", xB(e.elevation))})`
    }, A.vars && {
        backgroundImage: (t = A.vars.overlays) == null ? void 0 : t[e.elevation]
    }))
}
)
  , Lm = T.forwardRef(function(e, t) {
    const r = ia({
        props: e,
        name: "MuiPaper"
    })
      , {className: n, component: i="div", elevation: o=1, square: s=!1, variant: a="elevation"} = r
      , l = fe(r, Im)
      , u = k({}, r, {
        component: i,
        elevation: o,
        square: s,
        variant: a
    })
      , c = xm(u);
    return S.jsx(Sm, k({
        as: i,
        ownerState: u,
        className: ne(c.root, n),
        ref: t
    }, l))
})
  , Km = Lm;
function Tm(A) {
    const {className: e, classes: t, pulsate: r=!1, rippleX: n, rippleY: i, rippleSize: o, in: s, onExited: a, timeout: l} = A
      , [u,c] = T.useState(!1)
      , f = ne(e, t.ripple, t.rippleVisible, r && t.ripplePulsate)
      , w = {
        width: o,
        height: o,
        top: -(o / 2) + i,
        left: -(o / 2) + n
    }
      , p = ne(t.child, u && t.childLeaving, r && t.childPulsate);
    return !s && !u && c(!0),
    T.useEffect( () => {
        if (!s && a != null) {
            const g = setTimeout(a, l);
            return () => {
                clearTimeout(g)
            }
        }
    }
    , [a, s, l]),
    S.jsx("span", {
        className: f,
        style: w,
        children: S.jsx("span", {
            className: p
        })
    })
}
const Qe = Ys("MuiTouchRipple", ["root", "ripple", "rippleVisible", "ripplePulsate", "child", "childLeaving", "childPulsate"])
  , km = ["center", "classes", "className"];
let oa = A => A, LB, KB, TB, kB;
const cu = 550
  , Dm = 80
  , Om = Ic(LB || (LB = oa`
  0% {
    transform: scale(0);
    opacity: 0.1;
  }

  100% {
    transform: scale(1);
    opacity: 0.3;
  }
`))
  , Mm = Ic(KB || (KB = oa`
  0% {
    opacity: 1;
  }

  100% {
    opacity: 0;
  }
`))
  , Rm = Ic(TB || (TB = oa`
  0% {
    transform: scale(1);
  }

  50% {
    transform: scale(0.92);
  }

  100% {
    transform: scale(1);
  }
`))
  , bm = ur("span", {
    name: "MuiTouchRipple",
    slot: "Root"
})({
    overflow: "hidden",
    pointerEvents: "none",
    position: "absolute",
    zIndex: 0,
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    borderRadius: "inherit"
})
  , Nm = ur(Tm, {
    name: "MuiTouchRipple",
    slot: "Ripple"
})(kB || (kB = oa`
  opacity: 0;
  position: absolute;

  &.${0} {
    opacity: 0.3;
    transform: scale(1);
    animation-name: ${0};
    animation-duration: ${0}ms;
    animation-timing-function: ${0};
  }

  &.${0} {
    animation-duration: ${0}ms;
  }

  & .${0} {
    opacity: 1;
    display: block;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background-color: currentColor;
  }

  & .${0} {
    opacity: 0;
    animation-name: ${0};
    animation-duration: ${0}ms;
    animation-timing-function: ${0};
  }

  & .${0} {
    position: absolute;
    /* @noflip */
    left: 0px;
    top: 0;
    animation-name: ${0};
    animation-duration: 2500ms;
    animation-timing-function: ${0};
    animation-iteration-count: infinite;
    animation-delay: 200ms;
  }
`), Qe.rippleVisible, Om, cu, ({theme: A}) => A.transitions.easing.easeInOut, Qe.ripplePulsate, ({theme: A}) => A.transitions.duration.shorter, Qe.child, Qe.childLeaving, Mm, cu, ({theme: A}) => A.transitions.easing.easeInOut, Qe.childPulsate, Rm, ({theme: A}) => A.transitions.easing.easeInOut)
  , _m = T.forwardRef(function(e, t) {
    const r = ia({
        props: e,
        name: "MuiTouchRipple"
    })
      , {center: n=!1, classes: i={}, className: o} = r
      , s = fe(r, km)
      , [a,l] = T.useState([])
      , u = T.useRef(0)
      , c = T.useRef(null);
    T.useEffect( () => {
        c.current && (c.current(),
        c.current = null)
    }
    , [a]);
    const f = T.useRef(!1)
      , w = T.useRef(0)
      , p = T.useRef(null)
      , g = T.useRef(null);
    T.useEffect( () => () => {
        w.current && clearTimeout(w.current)
    }
    , []);
    const v = T.useCallback(Q => {
        const {pulsate: U, rippleX: C, rippleY: F, rippleSize: y, cb: H} = Q;
        l(m => [...m, S.jsx(Nm, {
            classes: {
                ripple: ne(i.ripple, Qe.ripple),
                rippleVisible: ne(i.rippleVisible, Qe.rippleVisible),
                ripplePulsate: ne(i.ripplePulsate, Qe.ripplePulsate),
                child: ne(i.child, Qe.child),
                childLeaving: ne(i.childLeaving, Qe.childLeaving),
                childPulsate: ne(i.childPulsate, Qe.childPulsate)
            },
            timeout: cu,
            pulsate: U,
            rippleX: C,
            rippleY: F,
            rippleSize: y
        }, u.current)]),
        u.current += 1,
        c.current = H
    }
    , [i])
      , d = T.useCallback( (Q={}, U={}, C= () => {}
    ) => {
        const {pulsate: F=!1, center: y=n || U.pulsate, fakeElement: H=!1} = U;
        if ((Q == null ? void 0 : Q.type) === "mousedown" && f.current) {
            f.current = !1;
            return
        }
        (Q == null ? void 0 : Q.type) === "touchstart" && (f.current = !0);
        const m = H ? null : g.current
          , R = m ? m.getBoundingClientRect() : {
            width: 0,
            height: 0,
            left: 0,
            top: 0
        };
        let N, M, V;
        if (y || Q === void 0 || Q.clientX === 0 && Q.clientY === 0 || !Q.clientX && !Q.touches)
            N = Math.round(R.width / 2),
            M = Math.round(R.height / 2);
        else {
            const {clientX: UA, clientY: j} = Q.touches && Q.touches.length > 0 ? Q.touches[0] : Q;
            N = Math.round(UA - R.left),
            M = Math.round(j - R.top)
        }
        if (y)
            V = Math.sqrt((2 * R.width ** 2 + R.height ** 2) / 3),
            V % 2 === 0 && (V += 1);
        else {
            const UA = Math.max(Math.abs((m ? m.clientWidth : 0) - N), N) * 2 + 2
              , j = Math.max(Math.abs((m ? m.clientHeight : 0) - M), M) * 2 + 2;
            V = Math.sqrt(UA ** 2 + j ** 2)
        }
        Q != null && Q.touches ? p.current === null && (p.current = () => {
            v({
                pulsate: F,
                rippleX: N,
                rippleY: M,
                rippleSize: V,
                cb: C
            })
        }
        ,
        w.current = setTimeout( () => {
            p.current && (p.current(),
            p.current = null)
        }
        , Dm)) : v({
            pulsate: F,
            rippleX: N,
            rippleY: M,
            rippleSize: V,
            cb: C
        })
    }
    , [n, v])
      , B = T.useCallback( () => {
        d({}, {
            pulsate: !0
        })
    }
    , [d])
      , h = T.useCallback( (Q, U) => {
        if (clearTimeout(w.current),
        (Q == null ? void 0 : Q.type) === "touchend" && p.current) {
            p.current(),
            p.current = null,
            w.current = setTimeout( () => {
                h(Q, U)
            }
            );
            return
        }
        p.current = null,
        l(C => C.length > 0 ? C.slice(1) : C),
        c.current = U
    }
    , []);
    return T.useImperativeHandle(t, () => ({
        pulsate: B,
        start: d,
        stop: h
    }), [B, d, h]),
    S.jsx(bm, k({
        className: ne(Qe.root, i.root, o),
        ref: g
    }, s, {
        children: S.jsx(Em, {
            component: null,
            exit: !0,
            children: a
        })
    }))
})
  , Pm = _m;
function Vm(A) {
    return $s("MuiButtonBase", A)
}
const Gm = Ys("MuiButtonBase", ["root", "disabled", "focusVisible"])
  , Xm = ["action", "centerRipple", "children", "className", "component", "disabled", "disableRipple", "disableTouchRipple", "focusRipple", "focusVisibleClassName", "LinkComponent", "onBlur", "onClick", "onContextMenu", "onDragLeave", "onFocus", "onFocusVisible", "onKeyDown", "onKeyUp", "onMouseDown", "onMouseLeave", "onMouseUp", "onTouchEnd", "onTouchMove", "onTouchStart", "tabIndex", "TouchRippleProps", "touchRippleRef", "type"]
  , zm = A => {
    const {disabled: e, focusVisible: t, focusVisibleClassName: r, classes: n} = A
      , o = Sc({
        root: ["root", e && "disabled", t && "focusVisible"]
    }, Vm, n);
    return t && r && (o.root += ` ${r}`),
    o
}
  , Wm = ur("button", {
    name: "MuiButtonBase",
    slot: "Root",
    overridesResolver: (A, e) => e.root
})({
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    boxSizing: "border-box",
    WebkitTapHighlightColor: "transparent",
    backgroundColor: "transparent",
    outline: 0,
    border: 0,
    margin: 0,
    borderRadius: 0,
    padding: 0,
    cursor: "pointer",
    userSelect: "none",
    verticalAlign: "middle",
    MozAppearance: "none",
    WebkitAppearance: "none",
    textDecoration: "none",
    color: "inherit",
    "&::-moz-focus-inner": {
        borderStyle: "none"
    },
    [`&.${Gm.disabled}`]: {
        pointerEvents: "none",
        cursor: "default"
    },
    "@media print": {
        colorAdjust: "exact"
    }
})
  , Jm = T.forwardRef(function(e, t) {
    const r = ia({
        props: e,
        name: "MuiButtonBase"
    })
      , {action: n, centerRipple: i=!1, children: o, className: s, component: a="button", disabled: l=!1, disableRipple: u=!1, disableTouchRipple: c=!1, focusRipple: f=!1, LinkComponent: w="a", onBlur: p, onClick: g, onContextMenu: v, onDragLeave: d, onFocus: B, onFocusVisible: h, onKeyDown: Q, onKeyUp: U, onMouseDown: C, onMouseLeave: F, onMouseUp: y, onTouchEnd: H, onTouchMove: m, onTouchStart: R, tabIndex: N=0, TouchRippleProps: M, touchRippleRef: V, type: UA} = r
      , j = fe(r, Xm)
      , hA = T.useRef(null)
      , I = T.useRef(null)
      , D = pB(I, V)
      , {isFocusVisibleRef: O, onFocus: Y, onBlur: tA, ref: de} = yU()
      , [FA,ge] = T.useState(!1);
    l && FA && ge(!1),
    T.useImperativeHandle(n, () => ({
        focusVisible: () => {
            ge(!0),
            hA.current.focus()
        }
    }), []);
    const [EA,pe] = T.useState(!1);
    T.useEffect( () => {
        pe(!0)
    }
    , []);
    const d0 = EA && !u && !l;
    T.useEffect( () => {
        FA && f && !u && EA && I.current.pulsate()
    }
    , [u, f, FA, EA]);
    function Ze(b, $c, x0=c) {
        return zi(Yc => ($c && $c(Yc),
        !x0 && I.current && I.current[b](Yc),
        !0))
    }
    const g0 = Ze("start", C)
      , p0 = Ze("stop", v)
      , h0 = Ze("stop", d)
      , w0 = Ze("stop", y)
      , Q0 = Ze("stop", b => {
        FA && b.preventDefault(),
        F && F(b)
    }
    )
      , C0 = Ze("start", R)
      , U0 = Ze("stop", H)
      , F0 = Ze("stop", m)
      , m0 = Ze("stop", b => {
        tA(b),
        O.current === !1 && ge(!1),
        p && p(b)
    }
    , !1)
      , v0 = zi(b => {
        hA.current || (hA.current = b.currentTarget),
        Y(b),
        O.current === !0 && (ge(!0),
        h && h(b)),
        B && B(b)
    }
    )
      , wa = () => {
        const b = hA.current;
        return a && a !== "button" && !(b.tagName === "A" && b.href)
    }
      , Qa = T.useRef(!1)
      , y0 = zi(b => {
        f && !Qa.current && FA && I.current && b.key === " " && (Qa.current = !0,
        I.current.stop(b, () => {
            I.current.start(b)
        }
        )),
        b.target === b.currentTarget && wa() && b.key === " " && b.preventDefault(),
        Q && Q(b),
        b.target === b.currentTarget && wa() && b.key === "Enter" && !l && (b.preventDefault(),
        g && g(b))
    }
    )
      , E0 = zi(b => {
        f && b.key === " " && I.current && FA && !b.defaultPrevented && (Qa.current = !1,
        I.current.stop(b, () => {
            I.current.pulsate(b)
        }
        )),
        U && U(b),
        g && b.target === b.currentTarget && wa() && b.key === " " && !b.defaultPrevented && g(b)
    }
    );
    let Hi = a;
    Hi === "button" && (j.href || j.to) && (Hi = w);
    const an = {};
    Hi === "button" ? (an.type = UA === void 0 ? "button" : UA,
    an.disabled = l) : (!j.href && !j.to && (an.role = "button"),
    l && (an["aria-disabled"] = l));
    const H0 = pB(t, de, hA)
      , Jc = k({}, r, {
        centerRipple: i,
        component: a,
        disabled: l,
        disableRipple: u,
        disableTouchRipple: c,
        focusRipple: f,
        tabIndex: N,
        focusVisible: FA
    })
      , I0 = zm(Jc);
    return S.jsxs(Wm, k({
        as: Hi,
        className: ne(I0.root, s),
        ownerState: Jc,
        onBlur: m0,
        onClick: g,
        onContextMenu: p0,
        onFocus: v0,
        onKeyDown: y0,
        onKeyUp: E0,
        onMouseDown: g0,
        onMouseLeave: Q0,
        onMouseUp: w0,
        onDragLeave: h0,
        onTouchEnd: U0,
        onTouchMove: F0,
        onTouchStart: C0,
        ref: H0,
        tabIndex: l ? -1 : N,
        type: UA
    }, an, j, {
        children: [o, d0 ? S.jsx(Pm, k({
            ref: D,
            center: i
        }, M)) : null]
    }))
})
  , $m = Jm;
function Ym(A) {
    return $s("MuiButton", A)
}
const jm = Ys("MuiButton", ["root", "text", "textInherit", "textPrimary", "textSecondary", "textSuccess", "textError", "textInfo", "textWarning", "outlined", "outlinedInherit", "outlinedPrimary", "outlinedSecondary", "outlinedSuccess", "outlinedError", "outlinedInfo", "outlinedWarning", "contained", "containedInherit", "containedPrimary", "containedSecondary", "containedSuccess", "containedError", "containedInfo", "containedWarning", "disableElevation", "focusVisible", "disabled", "colorInherit", "textSizeSmall", "textSizeMedium", "textSizeLarge", "outlinedSizeSmall", "outlinedSizeMedium", "outlinedSizeLarge", "containedSizeSmall", "containedSizeMedium", "containedSizeLarge", "sizeMedium", "sizeSmall", "sizeLarge", "fullWidth", "startIcon", "endIcon", "iconSizeSmall", "iconSizeMedium", "iconSizeLarge"])
  , Wi = jm
  , Zm = T.createContext({})
  , qm = Zm
  , Av = T.createContext(void 0)
  , ev = Av
  , tv = ["children", "color", "component", "className", "disabled", "disableElevation", "disableFocusRipple", "endIcon", "focusVisibleClassName", "fullWidth", "size", "startIcon", "type", "variant"]
  , rv = A => {
    const {color: e, disableElevation: t, fullWidth: r, size: n, variant: i, classes: o} = A
      , s = {
        root: ["root", i, `${i}${VA(e)}`, `size${VA(n)}`, `${i}Size${VA(n)}`, e === "inherit" && "colorInherit", t && "disableElevation", r && "fullWidth"],
        label: ["label"],
        startIcon: ["startIcon", `iconSize${VA(n)}`],
        endIcon: ["endIcon", `iconSize${VA(n)}`]
    }
      , a = Sc(s, Ym, o);
    return k({}, o, a)
}
  , gh = A => k({}, A.size === "small" && {
    "& > *:nth-of-type(1)": {
        fontSize: 18
    }
}, A.size === "medium" && {
    "& > *:nth-of-type(1)": {
        fontSize: 20
    }
}, A.size === "large" && {
    "& > *:nth-of-type(1)": {
        fontSize: 22
    }
})
  , nv = ur($m, {
    shouldForwardProp: A => dh(A) || A === "classes",
    name: "MuiButton",
    slot: "Root",
    overridesResolver: (A, e) => {
        const {ownerState: t} = A;
        return [e.root, e[t.variant], e[`${t.variant}${VA(t.color)}`], e[`size${VA(t.size)}`], e[`${t.variant}Size${VA(t.size)}`], t.color === "inherit" && e.colorInherit, t.disableElevation && e.disableElevation, t.fullWidth && e.fullWidth]
    }
})( ({theme: A, ownerState: e}) => {
    var t, r;
    const n = A.palette.mode === "light" ? A.palette.grey[300] : A.palette.grey[800]
      , i = A.palette.mode === "light" ? A.palette.grey.A100 : A.palette.grey[700];
    return k({}, A.typography.button, {
        minWidth: 64,
        padding: "6px 16px",
        borderRadius: (A.vars || A).shape.borderRadius,
        transition: A.transitions.create(["background-color", "box-shadow", "border-color", "color"], {
            duration: A.transitions.duration.short
        }),
        "&:hover": k({
            textDecoration: "none",
            backgroundColor: A.vars ? `rgba(${A.vars.palette.text.primaryChannel} / ${A.vars.palette.action.hoverOpacity})` : Mr(A.palette.text.primary, A.palette.action.hoverOpacity),
            "@media (hover: none)": {
                backgroundColor: "transparent"
            }
        }, e.variant === "text" && e.color !== "inherit" && {
            backgroundColor: A.vars ? `rgba(${A.vars.palette[e.color].mainChannel} / ${A.vars.palette.action.hoverOpacity})` : Mr(A.palette[e.color].main, A.palette.action.hoverOpacity),
            "@media (hover: none)": {
                backgroundColor: "transparent"
            }
        }, e.variant === "outlined" && e.color !== "inherit" && {
            border: `1px solid ${(A.vars || A).palette[e.color].main}`,
            backgroundColor: A.vars ? `rgba(${A.vars.palette[e.color].mainChannel} / ${A.vars.palette.action.hoverOpacity})` : Mr(A.palette[e.color].main, A.palette.action.hoverOpacity),
            "@media (hover: none)": {
                backgroundColor: "transparent"
            }
        }, e.variant === "contained" && {
            backgroundColor: A.vars ? A.vars.palette.Button.inheritContainedHoverBg : i,
            boxShadow: (A.vars || A).shadows[4],
            "@media (hover: none)": {
                boxShadow: (A.vars || A).shadows[2],
                backgroundColor: (A.vars || A).palette.grey[300]
            }
        }, e.variant === "contained" && e.color !== "inherit" && {
            backgroundColor: (A.vars || A).palette[e.color].dark,
            "@media (hover: none)": {
                backgroundColor: (A.vars || A).palette[e.color].main
            }
        }),
        "&:active": k({}, e.variant === "contained" && {
            boxShadow: (A.vars || A).shadows[8]
        }),
        [`&.${Wi.focusVisible}`]: k({}, e.variant === "contained" && {
            boxShadow: (A.vars || A).shadows[6]
        }),
        [`&.${Wi.disabled}`]: k({
            color: (A.vars || A).palette.action.disabled
        }, e.variant === "outlined" && {
            border: `1px solid ${(A.vars || A).palette.action.disabledBackground}`
        }, e.variant === "contained" && {
            color: (A.vars || A).palette.action.disabled,
            boxShadow: (A.vars || A).shadows[0],
            backgroundColor: (A.vars || A).palette.action.disabledBackground
        })
    }, e.variant === "text" && {
        padding: "6px 8px"
    }, e.variant === "text" && e.color !== "inherit" && {
        color: (A.vars || A).palette[e.color].main
    }, e.variant === "outlined" && {
        padding: "5px 15px",
        border: "1px solid currentColor"
    }, e.variant === "outlined" && e.color !== "inherit" && {
        color: (A.vars || A).palette[e.color].main,
        border: A.vars ? `1px solid rgba(${A.vars.palette[e.color].mainChannel} / 0.5)` : `1px solid ${Mr(A.palette[e.color].main, .5)}`
    }, e.variant === "contained" && {
        color: A.vars ? A.vars.palette.text.primary : (t = (r = A.palette).getContrastText) == null ? void 0 : t.call(r, A.palette.grey[300]),
        backgroundColor: A.vars ? A.vars.palette.Button.inheritContainedBg : n,
        boxShadow: (A.vars || A).shadows[2]
    }, e.variant === "contained" && e.color !== "inherit" && {
        color: (A.vars || A).palette[e.color].contrastText,
        backgroundColor: (A.vars || A).palette[e.color].main
    }, e.color === "inherit" && {
        color: "inherit",
        borderColor: "currentColor"
    }, e.size === "small" && e.variant === "text" && {
        padding: "4px 5px",
        fontSize: A.typography.pxToRem(13)
    }, e.size === "large" && e.variant === "text" && {
        padding: "8px 11px",
        fontSize: A.typography.pxToRem(15)
    }, e.size === "small" && e.variant === "outlined" && {
        padding: "3px 9px",
        fontSize: A.typography.pxToRem(13)
    }, e.size === "large" && e.variant === "outlined" && {
        padding: "7px 21px",
        fontSize: A.typography.pxToRem(15)
    }, e.size === "small" && e.variant === "contained" && {
        padding: "4px 10px",
        fontSize: A.typography.pxToRem(13)
    }, e.size === "large" && e.variant === "contained" && {
        padding: "8px 22px",
        fontSize: A.typography.pxToRem(15)
    }, e.fullWidth && {
        width: "100%"
    })
}
, ({ownerState: A}) => A.disableElevation && {
    boxShadow: "none",
    "&:hover": {
        boxShadow: "none"
    },
    [`&.${Wi.focusVisible}`]: {
        boxShadow: "none"
    },
    "&:active": {
        boxShadow: "none"
    },
    [`&.${Wi.disabled}`]: {
        boxShadow: "none"
    }
})
  , iv = ur("span", {
    name: "MuiButton",
    slot: "StartIcon",
    overridesResolver: (A, e) => {
        const {ownerState: t} = A;
        return [e.startIcon, e[`iconSize${VA(t.size)}`]]
    }
})( ({ownerState: A}) => k({
    display: "inherit",
    marginRight: 8,
    marginLeft: -4
}, A.size === "small" && {
    marginLeft: -2
}, gh(A)))
  , ov = ur("span", {
    name: "MuiButton",
    slot: "EndIcon",
    overridesResolver: (A, e) => {
        const {ownerState: t} = A;
        return [e.endIcon, e[`iconSize${VA(t.size)}`]]
    }
})( ({ownerState: A}) => k({
    display: "inherit",
    marginRight: -4,
    marginLeft: 8
}, A.size === "small" && {
    marginRight: -2
}, gh(A)))
  , sv = T.forwardRef(function(e, t) {
    const r = T.useContext(qm)
      , n = T.useContext(ev)
      , i = xc(r, e)
      , o = ia({
        props: i,
        name: "MuiButton"
    })
      , {children: s, color: a="primary", component: l="button", className: u, disabled: c=!1, disableElevation: f=!1, disableFocusRipple: w=!1, endIcon: p, focusVisibleClassName: g, fullWidth: v=!1, size: d="medium", startIcon: B, type: h, variant: Q="text"} = o
      , U = fe(o, tv)
      , C = k({}, o, {
        color: a,
        component: l,
        disabled: c,
        disableElevation: f,
        disableFocusRipple: w,
        fullWidth: v,
        size: d,
        type: h,
        variant: Q
    })
      , F = rv(C)
      , y = B && S.jsx(iv, {
        className: F.startIcon,
        ownerState: C,
        children: B
    })
      , H = p && S.jsx(ov, {
        className: F.endIcon,
        ownerState: C,
        children: p
    })
      , m = n || "";
    return S.jsxs(nv, k({
        ownerState: C,
        className: ne(r.className, F.root, u, m),
        component: l,
        disabled: c,
        focusRipple: !w,
        focusVisibleClassName: ne(F.focusVisible, g),
        ref: t,
        type: h
    }, U, {
        classes: F,
        children: [y, s, H]
    }))
})
  , av = sv
  , DB = "/assets/Whatsapp-J-aUwtS6.png"
  , lv = "/assets/01_Okatakyie-Ek2fJAYg.png"
  , uv = "/assets/Opoku_Ware_Logo-tExdf5xo.png";
/*!
 * html2canvas 1.4.1 <https://html2canvas.hertzen.com>
 * Copyright (c) 2022 Niklas von Hertzen <https://hertzen.com>
 * Released under MIT License
 */
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
var fu = function(A, e) {
    return fu = Object.setPrototypeOf || {
        __proto__: []
    }instanceof Array && function(t, r) {
        t.__proto__ = r
    }
    || function(t, r) {
        for (var n in r)
            Object.prototype.hasOwnProperty.call(r, n) && (t[n] = r[n])
    }
    ,
    fu(A, e)
};
function Ne(A, e) {
    if (typeof e != "function" && e !== null)
        throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
    fu(A, e);
    function t() {
        this.constructor = A
    }
    A.prototype = e === null ? Object.create(e) : (t.prototype = e.prototype,
    new t)
}
function he(A, e, t, r) {
    function n(i) {
        return i instanceof t ? i : new t(function(o) {
            o(i)
        }
        )
    }
    return new (t || (t = Promise))(function(i, o) {
        function s(u) {
            try {
                l(r.next(u))
            } catch (c) {
                o(c)
            }
        }
        function a(u) {
            try {
                l(r.throw(u))
            } catch (c) {
                o(c)
            }
        }
        function l(u) {
            u.done ? i(u.value) : n(u.value).then(s, a)
        }
        l((r = r.apply(A, e || [])).next())
    }
    )
}
function Ae(A, e) {
    var t = {
        label: 0,
        sent: function() {
            if (i[0] & 1)
                throw i[1];
            return i[1]
        },
        trys: [],
        ops: []
    }, r, n, i, o;
    return o = {
        next: s(0),
        throw: s(1),
        return: s(2)
    },
    typeof Symbol == "function" && (o[Symbol.iterator] = function() {
        return this
    }
    ),
    o;
    function s(l) {
        return function(u) {
            return a([l, u])
        }
    }
    function a(l) {
        if (r)
            throw new TypeError("Generator is already executing.");
        for (; t; )
            try {
                if (r = 1,
                n && (i = l[0] & 2 ? n.return : l[0] ? n.throw || ((i = n.return) && i.call(n),
                0) : n.next) && !(i = i.call(n, l[1])).done)
                    return i;
                switch (n = 0,
                i && (l = [l[0] & 2, i.value]),
                l[0]) {
                case 0:
                case 1:
                    i = l;
                    break;
                case 4:
                    return t.label++,
                    {
                        value: l[1],
                        done: !1
                    };
                case 5:
                    t.label++,
                    n = l[1],
                    l = [0];
                    continue;
                case 7:
                    l = t.ops.pop(),
                    t.trys.pop();
                    continue;
                default:
                    if (i = t.trys,
                    !(i = i.length > 0 && i[i.length - 1]) && (l[0] === 6 || l[0] === 2)) {
                        t = 0;
                        continue
                    }
                    if (l[0] === 3 && (!i || l[1] > i[0] && l[1] < i[3])) {
                        t.label = l[1];
                        break
                    }
                    if (l[0] === 6 && t.label < i[1]) {
                        t.label = i[1],
                        i = l;
                        break
                    }
                    if (i && t.label < i[2]) {
                        t.label = i[2],
                        t.ops.push(l);
                        break
                    }
                    i[2] && t.ops.pop(),
                    t.trys.pop();
                    continue
                }
                l = e.call(A, t)
            } catch (u) {
                l = [6, u],
                n = 0
            } finally {
                r = i = 0
            }
        if (l[0] & 5)
            throw l[1];
        return {
            value: l[0] ? l[1] : void 0,
            done: !0
        }
    }
}
var sr = function() {
    function A(e, t, r, n) {
        this.left = e,
        this.top = t,
        this.width = r,
        this.height = n
    }
    return A.prototype.add = function(e, t, r, n) {
        return new A(this.left + e,this.top + t,this.width + r,this.height + n)
    }
    ,
    A.fromClientRect = function(e, t) {
        return new A(t.left + e.windowBounds.left,t.top + e.windowBounds.top,t.width,t.height)
    }
    ,
    A.fromDOMRectList = function(e, t) {
        var r = Array.from(t).find(function(n) {
            return n.width !== 0
        });
        return r ? new A(r.left + e.windowBounds.left,r.top + e.windowBounds.top,r.width,r.height) : A.EMPTY
    }
    ,
    A.EMPTY = new A(0,0,0,0),
    A
}()
  , Nc = function(A, e) {
    return sr.fromClientRect(A, e.getBoundingClientRect())
}
  , sa = function(A) {
    for (var e = [], t = 0, r = A.length; t < r; ) {
        var n = A.charCodeAt(t++);
        if (n >= 55296 && n <= 56319 && t < r) {
            var i = A.charCodeAt(t++);
            (i & 64512) === 56320 ? e.push(((n & 1023) << 10) + (i & 1023) + 65536) : (e.push(n),
            t--)
        } else
            e.push(n)
    }
    return e
}
  , dA = function() {
    for (var A = [], e = 0; e < arguments.length; e++)
        A[e] = arguments[e];
    if (String.fromCodePoint)
        return String.fromCodePoint.apply(String, A);
    var t = A.length;
    if (!t)
        return "";
    for (var r = [], n = -1, i = ""; ++n < t; ) {
        var o = A[n];
        o <= 65535 ? r.push(o) : (o -= 65536,
        r.push((o >> 10) + 55296, o % 1024 + 56320)),
        (n + 1 === t || r.length > 16384) && (i += String.fromCharCode.apply(String, r),
        r.length = 0)
    }
    return i
}
  , OB = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
  , cv = typeof Uint8Array > "u" ? [] : new Uint8Array(256);
for (var Ji = 0; Ji < OB.length; Ji++)
    cv[OB.charCodeAt(Ji)] = Ji;
var MB = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
  , Hn = typeof Uint8Array > "u" ? [] : new Uint8Array(256);
for (var $i = 0; $i < MB.length; $i++)
    Hn[MB.charCodeAt($i)] = $i;
var fv = function(A) {
    var e = A.length * .75, t = A.length, r, n = 0, i, o, s, a;
    A[A.length - 1] === "=" && (e--,
    A[A.length - 2] === "=" && e--);
    var l = typeof ArrayBuffer < "u" && typeof Uint8Array < "u" && typeof Uint8Array.prototype.slice < "u" ? new ArrayBuffer(e) : new Array(e)
      , u = Array.isArray(l) ? l : new Uint8Array(l);
    for (r = 0; r < t; r += 4)
        i = Hn[A.charCodeAt(r)],
        o = Hn[A.charCodeAt(r + 1)],
        s = Hn[A.charCodeAt(r + 2)],
        a = Hn[A.charCodeAt(r + 3)],
        u[n++] = i << 2 | o >> 4,
        u[n++] = (o & 15) << 4 | s >> 2,
        u[n++] = (s & 3) << 6 | a & 63;
    return l
}
  , Bv = function(A) {
    for (var e = A.length, t = [], r = 0; r < e; r += 2)
        t.push(A[r + 1] << 8 | A[r]);
    return t
}
  , dv = function(A) {
    for (var e = A.length, t = [], r = 0; r < e; r += 4)
        t.push(A[r + 3] << 24 | A[r + 2] << 16 | A[r + 1] << 8 | A[r]);
    return t
}
  , qt = 5
  , _c = 11
  , $a = 2
  , gv = _c - qt
  , ph = 65536 >> qt
  , pv = 1 << qt
  , Ya = pv - 1
  , hv = 1024 >> qt
  , wv = ph + hv
  , Qv = wv
  , Cv = 32
  , Uv = Qv + Cv
  , Fv = 65536 >> _c
  , mv = 1 << gv
  , vv = mv - 1
  , RB = function(A, e, t) {
    return A.slice ? A.slice(e, t) : new Uint16Array(Array.prototype.slice.call(A, e, t))
}
  , yv = function(A, e, t) {
    return A.slice ? A.slice(e, t) : new Uint32Array(Array.prototype.slice.call(A, e, t))
}
  , Ev = function(A, e) {
    var t = fv(A)
      , r = Array.isArray(t) ? dv(t) : new Uint32Array(t)
      , n = Array.isArray(t) ? Bv(t) : new Uint16Array(t)
      , i = 24
      , o = RB(n, i / 2, r[4] / 2)
      , s = r[5] === 2 ? RB(n, (i + r[4]) / 2) : yv(r, Math.ceil((i + r[4]) / 4));
    return new Hv(r[0],r[1],r[2],r[3],o,s)
}
  , Hv = function() {
    function A(e, t, r, n, i, o) {
        this.initialValue = e,
        this.errorValue = t,
        this.highStart = r,
        this.highValueIndex = n,
        this.index = i,
        this.data = o
    }
    return A.prototype.get = function(e) {
        var t;
        if (e >= 0) {
            if (e < 55296 || e > 56319 && e <= 65535)
                return t = this.index[e >> qt],
                t = (t << $a) + (e & Ya),
                this.data[t];
            if (e <= 65535)
                return t = this.index[ph + (e - 55296 >> qt)],
                t = (t << $a) + (e & Ya),
                this.data[t];
            if (e < this.highStart)
                return t = Uv - Fv + (e >> _c),
                t = this.index[t],
                t += e >> qt & vv,
                t = this.index[t],
                t = (t << $a) + (e & Ya),
                this.data[t];
            if (e <= 1114111)
                return this.data[this.highValueIndex]
        }
        return this.errorValue
    }
    ,
    A
}()
  , bB = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
  , Iv = typeof Uint8Array > "u" ? [] : new Uint8Array(256);
for (var Yi = 0; Yi < bB.length; Yi++)
    Iv[bB.charCodeAt(Yi)] = Yi;
var xv = "KwAAAAAAAAAACA4AUD0AADAgAAACAAAAAAAIABAAGABAAEgAUABYAGAAaABgAGgAYgBqAF8AZwBgAGgAcQB5AHUAfQCFAI0AlQCdAKIAqgCyALoAYABoAGAAaABgAGgAwgDKAGAAaADGAM4A0wDbAOEA6QDxAPkAAQEJAQ8BFwF1AH0AHAEkASwBNAE6AUIBQQFJAVEBWQFhAWgBcAF4ATAAgAGGAY4BlQGXAZ8BpwGvAbUBvQHFAc0B0wHbAeMB6wHxAfkBAQIJAvEBEQIZAiECKQIxAjgCQAJGAk4CVgJeAmQCbAJ0AnwCgQKJApECmQKgAqgCsAK4ArwCxAIwAMwC0wLbAjAA4wLrAvMC+AIAAwcDDwMwABcDHQMlAy0DNQN1AD0DQQNJA0kDSQNRA1EDVwNZA1kDdQB1AGEDdQBpA20DdQN1AHsDdQCBA4kDkQN1AHUAmQOhA3UAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AKYDrgN1AHUAtgO+A8YDzgPWAxcD3gPjA+sD8wN1AHUA+wMDBAkEdQANBBUEHQQlBCoEFwMyBDgEYABABBcDSARQBFgEYARoBDAAcAQzAXgEgASIBJAEdQCXBHUAnwSnBK4EtgS6BMIEyAR1AHUAdQB1AHUAdQCVANAEYABgAGAAYABgAGAAYABgANgEYADcBOQEYADsBPQE/AQEBQwFFAUcBSQFLAU0BWQEPAVEBUsFUwVbBWAAYgVgAGoFcgV6BYIFigWRBWAAmQWfBaYFYABgAGAAYABgAKoFYACxBbAFuQW6BcEFwQXHBcEFwQXPBdMF2wXjBeoF8gX6BQIGCgYSBhoGIgYqBjIGOgZgAD4GRgZMBmAAUwZaBmAAYABgAGAAYABgAGAAYABgAGAAYABgAGIGYABpBnAGYABgAGAAYABgAGAAYABgAGAAYAB4Bn8GhQZgAGAAYAB1AHcDFQSLBmAAYABgAJMGdQA9A3UAmwajBqsGqwaVALMGuwbDBjAAywbSBtIG1QbSBtIG0gbSBtIG0gbdBuMG6wbzBvsGAwcLBxMHAwcbByMHJwcsBywHMQcsB9IGOAdAB0gHTgfSBkgHVgfSBtIG0gbSBtIG0gbSBtIG0gbSBiwHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAdgAGAALAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAdbB2MHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsB2kH0gZwB64EdQB1AHUAdQB1AHUAdQB1AHUHfQdgAIUHjQd1AHUAlQedB2AAYAClB6sHYACzB7YHvgfGB3UAzgfWBzMB3gfmB1EB7gf1B/0HlQENAQUIDQh1ABUIHQglCBcDLQg1CD0IRQhNCEEDUwh1AHUAdQBbCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIcAh3CHoIMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIgggwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAALAcsBywHLAcsBywHLAcsBywHLAcsB4oILAcsB44I0gaWCJ4Ipgh1AHUAqgiyCHUAdQB1AHUAdQB1AHUAdQB1AHUAtwh8AXUAvwh1AMUIyQjRCNkI4AjoCHUAdQB1AO4I9gj+CAYJDgkTCS0HGwkjCYIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiAAIAAAAFAAYABgAGIAXwBgAHEAdQBFAJUAogCyAKAAYABgAEIA4ABGANMA4QDxAMEBDwE1AFwBLAE6AQEBUQF4QkhCmEKoQrhCgAHIQsAB0MLAAcABwAHAAeDC6ABoAHDCwMMAAcABwAHAAdDDGMMAAcAB6MM4wwjDWMNow3jDaABoAGgAaABoAGgAaABoAGgAaABoAGgAaABoAGgAaABoAGgAaABoAEjDqABWw6bDqABpg6gAaABoAHcDvwOPA+gAaABfA/8DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DpcPAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcAB9cPKwkyCToJMAB1AHUAdQBCCUoJTQl1AFUJXAljCWcJawkwADAAMAAwAHMJdQB2CX4JdQCECYoJjgmWCXUAngkwAGAAYABxAHUApgn3A64JtAl1ALkJdQDACTAAMAAwADAAdQB1AHUAdQB1AHUAdQB1AHUAowYNBMUIMAAwADAAMADICcsJ0wnZCRUE4QkwAOkJ8An4CTAAMAB1AAAKvwh1AAgKDwoXCh8KdQAwACcKLgp1ADYKqAmICT4KRgowADAAdQB1AE4KMAB1AFYKdQBeCnUAZQowADAAMAAwADAAMAAwADAAMAAVBHUAbQowADAAdQC5CXUKMAAwAHwBxAijBogEMgF9CoQKiASMCpQKmgqIBKIKqgquCogEDQG2Cr4KxgrLCjAAMADTCtsKCgHjCusK8Qr5CgELMAAwADAAMAB1AIsECQsRC3UANAEZCzAAMAAwADAAMAB1ACELKQswAHUANAExCzkLdQBBC0kLMABRC1kLMAAwADAAMAAwADAAdQBhCzAAMAAwAGAAYABpC3ELdwt/CzAAMACHC4sLkwubC58Lpwt1AK4Ltgt1APsDMAAwADAAMAAwADAAMAAwAL4LwwvLC9IL1wvdCzAAMADlC+kL8Qv5C/8LSQswADAAMAAwADAAMAAwADAAMAAHDDAAMAAwADAAMAAODBYMHgx1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1ACYMMAAwADAAdQB1AHUALgx1AHUAdQB1AHUAdQA2DDAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AD4MdQBGDHUAdQB1AHUAdQB1AEkMdQB1AHUAdQB1AFAMMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQBYDHUAdQB1AF8MMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUA+wMVBGcMMAAwAHwBbwx1AHcMfwyHDI8MMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAYABgAJcMMAAwADAAdQB1AJ8MlQClDDAAMACtDCwHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsB7UMLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AA0EMAC9DDAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAsBywHLAcsBywHLAcsBywHLQcwAMEMyAwsBywHLAcsBywHLAcsBywHLAcsBywHzAwwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAHUAdQB1ANQM2QzhDDAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMABgAGAAYABgAGAAYABgAOkMYADxDGAA+AwADQYNYABhCWAAYAAODTAAMAAwADAAFg1gAGAAHg37AzAAMAAwADAAYABgACYNYAAsDTQNPA1gAEMNPg1LDWAAYABgAGAAYABgAGAAYABgAGAAUg1aDYsGVglhDV0NcQBnDW0NdQ15DWAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAlQCBDZUAiA2PDZcNMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAnw2nDTAAMAAwADAAMAAwAHUArw23DTAAMAAwADAAMAAwADAAMAAwADAAMAB1AL8NMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAB1AHUAdQB1AHUAdQDHDTAAYABgAM8NMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAA1w11ANwNMAAwAD0B5A0wADAAMAAwADAAMADsDfQN/A0EDgwOFA4wABsOMAAwADAAMAAwADAAMAAwANIG0gbSBtIG0gbSBtIG0gYjDigOwQUuDsEFMw7SBjoO0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGQg5KDlIOVg7SBtIGXg5lDm0OdQ7SBtIGfQ6EDooOjQ6UDtIGmg6hDtIG0gaoDqwO0ga0DrwO0gZgAGAAYADEDmAAYAAkBtIGzA5gANIOYADaDokO0gbSBt8O5w7SBu8O0gb1DvwO0gZgAGAAxA7SBtIG0gbSBtIGYABgAGAAYAAED2AAsAUMD9IG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGFA8sBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAccD9IGLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHJA8sBywHLAcsBywHLAccDywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywPLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAc0D9IG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAccD9IG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGFA8sBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHPA/SBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gYUD0QPlQCVAJUAMAAwADAAMACVAJUAlQCVAJUAlQCVAEwPMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAA//8EAAQABAAEAAQABAAEAAQABAANAAMAAQABAAIABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACgATABcAHgAbABoAHgAXABYAEgAeABsAGAAPABgAHABLAEsASwBLAEsASwBLAEsASwBLABgAGAAeAB4AHgATAB4AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQABYAGwASAB4AHgAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAWAA0AEQAeAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAFAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAJABYAGgAbABsAGwAeAB0AHQAeAE8AFwAeAA0AHgAeABoAGwBPAE8ADgBQAB0AHQAdAE8ATwAXAE8ATwBPABYAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAFAAUABQAFAAUABQAFAAUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAB4AHgAeAFAATwBAAE8ATwBPAEAATwBQAFAATwBQAB4AHgAeAB4AHgAeAB0AHQAdAB0AHgAdAB4ADgBQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgBQAB4AUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAJAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAkACQAJAAkACQAJAAkABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgAeAFAAHgAeAB4AKwArAFAAUABQAFAAGABQACsAKwArACsAHgAeAFAAHgBQAFAAUAArAFAAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAEAAQABAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAUAAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAYAA0AKwArAB4AHgAbACsABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQADQAEAB4ABAAEAB4ABAAEABMABAArACsAKwArACsAKwArACsAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAKwArACsAKwBWAFYAVgBWAB4AHgArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AGgAaABoAGAAYAB4AHgAEAAQABAAEAAQABAAEAAQABAAEAAQAEwAEACsAEwATAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABLAEsASwBLAEsASwBLAEsASwBLABoAGQAZAB4AUABQAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQABMAUAAEAAQABAAEAAQABAAEAB4AHgAEAAQABAAEAAQABABQAFAABAAEAB4ABAAEAAQABABQAFAASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUAAeAB4AUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAFAABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQAUABQAB4AHgAYABMAUAArACsABAAbABsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAFAABAAEAAQABAAEAFAABAAEAAQAUAAEAAQABAAEAAQAKwArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAArACsAHgArAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAB4ABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAUAAEAAQABAAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAABAAEAA0ADQBLAEsASwBLAEsASwBLAEsASwBLAB4AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAArAFAAUABQAFAAUABQAFAAUAArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUAArACsAKwBQAFAAUABQACsAKwAEAFAABAAEAAQABAAEAAQABAArACsABAAEACsAKwAEAAQABABQACsAKwArACsAKwArACsAKwAEACsAKwArACsAUABQACsAUABQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAFAAUAAaABoAUABQAFAAUABQAEwAHgAbAFAAHgAEACsAKwAEAAQABAArAFAAUABQAFAAUABQACsAKwArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQACsAUABQACsAKwAEACsABAAEAAQABAAEACsAKwArACsABAAEACsAKwAEAAQABAArACsAKwAEACsAKwArACsAKwArACsAUABQAFAAUAArAFAAKwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLAAQABABQAFAAUAAEAB4AKwArACsAKwArACsAKwArACsAKwAEAAQABAArAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQAFAAUABQACsAKwAEAFAABAAEAAQABAAEAAQABAAEACsABAAEAAQAKwAEAAQABAArACsAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAB4AGwArACsAKwArACsAKwArAFAABAAEAAQABAAEAAQAKwAEAAQABAArAFAAUABQAFAAUABQAFAAUAArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAArACsABAAEACsAKwAEAAQABAArACsAKwArACsAKwArAAQABAAEACsAKwArACsAUABQACsAUABQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAB4AUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArAAQAUAArAFAAUABQAFAAUABQACsAKwArAFAAUABQACsAUABQAFAAUAArACsAKwBQAFAAKwBQACsAUABQACsAKwArAFAAUAArACsAKwBQAFAAUAArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArAAQABAAEAAQABAArACsAKwAEAAQABAArAAQABAAEAAQAKwArAFAAKwArACsAKwArACsABAArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAUABQAFAAHgAeAB4AHgAeAB4AGwAeACsAKwArACsAKwAEAAQABAAEAAQAUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAUAAEAAQABAAEAAQABAAEACsABAAEAAQAKwAEAAQABAAEACsAKwArACsAKwArACsABAAEACsAUABQAFAAKwArACsAKwArAFAAUAAEAAQAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAKwAOAFAAUABQAFAAUABQAFAAHgBQAAQABAAEAA4AUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAKwArAAQAUAAEAAQABAAEAAQABAAEACsABAAEAAQAKwAEAAQABAAEACsAKwArACsAKwArACsABAAEACsAKwArACsAKwArACsAUAArAFAAUAAEAAQAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwBQAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAFAABAAEAAQABAAEAAQABAArAAQABAAEACsABAAEAAQABABQAB4AKwArACsAKwBQAFAAUAAEAFAAUABQAFAAUABQAFAAUABQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAFAAUABQAFAAUABQAFAAUABQABoAUABQAFAAUABQAFAAKwAEAAQABAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQACsAUAArACsAUABQAFAAUABQAFAAUAArACsAKwAEACsAKwArACsABAAEAAQABAAEAAQAKwAEACsABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArAAQABAAeACsAKwArACsAKwArACsAKwArACsAKwArAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAAqAFwAXAAqACoAKgAqACoAKgAqACsAKwArACsAGwBcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAeAEsASwBLAEsASwBLAEsASwBLAEsADQANACsAKwArACsAKwBcAFwAKwBcACsAXABcAFwAXABcACsAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACsAXAArAFwAXABcAFwAXABcAFwAXABcAFwAKgBcAFwAKgAqACoAKgAqACoAKgAqACoAXAArACsAXABcAFwAXABcACsAXAArACoAKgAqACoAKgAqACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwBcAFwAXABcAFAADgAOAA4ADgAeAA4ADgAJAA4ADgANAAkAEwATABMAEwATAAkAHgATAB4AHgAeAAQABAAeAB4AHgAeAB4AHgBLAEsASwBLAEsASwBLAEsASwBLAFAAUABQAFAAUABQAFAAUABQAFAADQAEAB4ABAAeAAQAFgARABYAEQAEAAQAUABQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQADQAEAAQABAAEAAQADQAEAAQAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABAArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArAA0ADQAeAB4AHgAeAB4AHgAEAB4AHgAeAB4AHgAeACsAHgAeAA4ADgANAA4AHgAeAB4AHgAeAAkACQArACsAKwArACsAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgBcAEsASwBLAEsASwBLAEsASwBLAEsADQANAB4AHgAeAB4AXABcAFwAXABcAFwAKgAqACoAKgBcAFwAXABcACoAKgAqAFwAKgAqACoAXABcACoAKgAqACoAKgAqACoAXABcAFwAKgAqACoAKgBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAqACoAKgAqAFwAKgBLAEsASwBLAEsASwBLAEsASwBLACoAKgAqACoAKgAqAFAAUABQAFAAUABQACsAUAArACsAKwArACsAUAArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgBQAFAAUABQAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAUAArACsAUABQAFAAUABQAFAAUAArAFAAKwBQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAKwArAFAAUABQAFAAUABQAFAAKwBQACsAUABQAFAAUAArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsABAAEAAQAHgANAB4AHgAeAB4AHgAeAB4AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUAArACsADQBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAANAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAWABEAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAA0ADQANAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAAQABAAEACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAANAA0AKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUAArAAQABAArACsAKwArACsAKwArACsAKwArACsAKwBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqAA0ADQAVAFwADQAeAA0AGwBcACoAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwAeAB4AEwATAA0ADQAOAB4AEwATAB4ABAAEAAQACQArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUAAEAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQAUAArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAArACsAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAHgArACsAKwATABMASwBLAEsASwBLAEsASwBLAEsASwBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAArACsAXABcAFwAXABcACsAKwArACsAKwArACsAKwArACsAKwBcAFwAXABcAFwAXABcAFwAXABcAFwAXAArACsAKwArAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAXAArACsAKwAqACoAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAArACsAHgAeAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAqACoAKwAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKwArAAQASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwArACsAKwArACoAKgAqACoAKgAqACoAXAAqACoAKgAqACoAKgArACsABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsABAAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABABQAFAAUABQAFAAUABQACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwANAA0AHgANAA0ADQANAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAEAAQABAAEAAQAHgAeAB4AHgAeAB4AHgAeAB4AKwArACsABAAEAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwAeAB4AHgAeAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArAA0ADQANAA0ADQBLAEsASwBLAEsASwBLAEsASwBLACsAKwArAFAAUABQAEsASwBLAEsASwBLAEsASwBLAEsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAA0ADQBQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUAAeAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArAAQABAAEAB4ABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAAQAUABQAFAAUABQAFAABABQAFAABAAEAAQAUAArACsAKwArACsABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsABAAEAAQABAAEAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAKwBQACsAUAArAFAAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArAB4AHgAeAB4AHgAeAB4AHgBQAB4AHgAeAFAAUABQACsAHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQACsAKwAeAB4AHgAeAB4AHgArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArAFAAUABQACsAHgAeAB4AHgAeAB4AHgAOAB4AKwANAA0ADQANAA0ADQANAAkADQANAA0ACAAEAAsABAAEAA0ACQANAA0ADAAdAB0AHgAXABcAFgAXABcAFwAWABcAHQAdAB4AHgAUABQAFAANAAEAAQAEAAQABAAEAAQACQAaABoAGgAaABoAGgAaABoAHgAXABcAHQAVABUAHgAeAB4AHgAeAB4AGAAWABEAFQAVABUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ADQAeAA0ADQANAA0AHgANAA0ADQAHAB4AHgAeAB4AKwAEAAQABAAEAAQABAAEAAQABAAEAFAAUAArACsATwBQAFAAUABQAFAAHgAeAB4AFgARAE8AUABPAE8ATwBPAFAAUABQAFAAUAAeAB4AHgAWABEAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArABsAGwAbABsAGwAbABsAGgAbABsAGwAbABsAGwAbABsAGwAbABsAGwAbABsAGgAbABsAGwAbABoAGwAbABoAGwAbABsAGwAbABsAGwAbABsAGwAbABsAGwAbABsAGwAbAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAHgAeAFAAGgAeAB0AHgBQAB4AGgAeAB4AHgAeAB4AHgAeAB4AHgBPAB4AUAAbAB4AHgBQAFAAUABQAFAAHgAeAB4AHQAdAB4AUAAeAFAAHgBQAB4AUABPAFAAUAAeAB4AHgAeAB4AHgAeAFAAUABQAFAAUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAAHgBQAFAAUABQAE8ATwBQAFAAUABQAFAATwBQAFAATwBQAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAFAAUABQAFAATwBPAE8ATwBPAE8ATwBPAE8ATwBQAFAAUABQAFAAUABQAFAAUAAeAB4AUABQAFAAUABPAB4AHgArACsAKwArAB0AHQAdAB0AHQAdAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB4AHQAdAB4AHgAeAB0AHQAeAB4AHQAeAB4AHgAdAB4AHQAbABsAHgAdAB4AHgAeAB4AHQAeAB4AHQAdAB0AHQAeAB4AHQAeAB0AHgAdAB0AHQAdAB0AHQAeAB0AHgAeAB4AHgAeAB0AHQAdAB0AHgAeAB4AHgAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB4AHgAeAB0AHgAeAB4AHgAeAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHgAeAB0AHQAdAB0AHgAeAB0AHQAeAB4AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHQAeAB4AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHQAeAB4AHgAdAB4AHgAeAB4AHgAeAB4AHQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AFAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeABYAEQAWABEAHgAeAB4AHgAeAB4AHQAeAB4AHgAeAB4AHgAeACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAWABEAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAFAAHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHgAeAB4AHgAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAeAB4AHQAdAB0AHQAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHQAeAB0AHQAdAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB0AHQAeAB4AHQAdAB4AHgAeAB4AHQAdAB4AHgAeAB4AHQAdAB0AHgAeAB0AHgAeAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlAB4AHQAdAB4AHgAdAB4AHgAeAB4AHQAdAB4AHgAeAB4AJQAlAB0AHQAlAB4AJQAlACUAIAAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAeAB4AHgAeAB0AHgAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHgAdAB0AHQAeAB0AJQAdAB0AHgAdAB0AHgAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACUAJQAlACUAJQAdAB0AHQAdACUAHgAlACUAJQAdACUAJQAdAB0AHQAlACUAHQAdACUAHQAdACUAJQAlAB4AHQAeAB4AHgAeAB0AHQAlAB0AHQAdAB0AHQAdACUAJQAlACUAJQAdACUAJQAgACUAHQAdACUAJQAlACUAJQAlACUAJQAeAB4AHgAlACUAIAAgACAAIAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAeAB4AFwAXABcAFwAXABcAHgATABMAJQAeAB4AHgAWABEAFgARABYAEQAWABEAFgARABYAEQAWABEATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeABYAEQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAWABEAFgARABYAEQAWABEAFgARAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AFgARABYAEQAWABEAFgARABYAEQAWABEAFgARABYAEQAWABEAFgARABYAEQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAWABEAFgARAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AFgARAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AUABQAFAAUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAEAAQABAAeAB4AKwArACsAKwArABMADQANAA0AUAATAA0AUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAUAANACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAA0ADQANAA0ADQANAA0ADQAeAA0AFgANAB4AHgAXABcAHgAeABcAFwAWABEAFgARABYAEQAWABEADQANAA0ADQATAFAADQANAB4ADQANAB4AHgAeAB4AHgAMAAwADQANAA0AHgANAA0AFgANAA0ADQANAA0ADQANAA0AHgANAB4ADQANAB4AHgAeACsAKwArACsAKwArACsAKwArACsAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAKwArACsAKwArACsAKwArACsAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAlACUAJQAlACUAJQAlACUAJQAlACUAJQArACsAKwArAA0AEQARACUAJQBHAFcAVwAWABEAFgARABYAEQAWABEAFgARACUAJQAWABEAFgARABYAEQAWABEAFQAWABEAEQAlAFcAVwBXAFcAVwBXAFcAVwBXAAQABAAEAAQABAAEACUAVwBXAFcAVwA2ACUAJQBXAFcAVwBHAEcAJQAlACUAKwBRAFcAUQBXAFEAVwBRAFcAUQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFEAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBRAFcAUQBXAFEAVwBXAFcAVwBXAFcAUQBXAFcAVwBXAFcAVwBRAFEAKwArAAQABAAVABUARwBHAFcAFQBRAFcAUQBXAFEAVwBRAFcAUQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFEAVwBRAFcAUQBXAFcAVwBXAFcAVwBRAFcAVwBXAFcAVwBXAFEAUQBXAFcAVwBXABUAUQBHAEcAVwArACsAKwArACsAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAKwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAKwAlACUAVwBXAFcAVwAlACUAJQAlACUAJQAlACUAJQAlACsAKwArACsAKwArACsAKwArACsAKwArAFEAUQBRAFEAUQBRAFEAUQBRAFEAUQBRAFEAUQBRAFEAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQArAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQBPAE8ATwBPAE8ATwBPAE8AJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACUAJQAlAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAEcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAADQATAA0AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABLAEsASwBLAEsASwBLAEsASwBLAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAABAAEAAQABAAeAAQABAAEAAQABAAEAAQABAAEAAQAHgBQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AUABQAAQABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAeAA0ADQANAA0ADQArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAB4AHgAeAB4AHgAeAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAHgAeAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAeAB4AUABQAFAAUABQAFAAUABQAFAAUABQAAQAUABQAFAABABQAFAAUABQAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAeAB4AHgAeAAQAKwArACsAUABQAFAAUABQAFAAHgAeABoAHgArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAADgAOABMAEwArACsAKwArACsAKwArACsABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwANAA0ASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArACsAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAFAAUAAeAB4AHgBQAA4AUABQAAQAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAA0ADQBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArACsAKwArACsAKwArAB4AWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYACsAKwArAAQAHgAeAB4AHgAeAB4ADQANAA0AHgAeAB4AHgArAFAASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArAB4AHgBcAFwAXABcAFwAKgBcAFwAXABcAFwAXABcAFwAXABcAEsASwBLAEsASwBLAEsASwBLAEsAXABcAFwAXABcACsAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwArAFAAUABQAAQAUABQAFAAUABQAFAAUABQAAQABAArACsASwBLAEsASwBLAEsASwBLAEsASwArACsAHgANAA0ADQBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAKgAqACoAXAAqACoAKgBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAAqAFwAKgAqACoAXABcACoAKgBcAFwAXABcAFwAKgAqAFwAKgBcACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFwAXABcACoAKgBQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAA0ADQBQAFAAUAAEAAQAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUAArACsAUABQAFAAUABQAFAAKwArAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQADQAEAAQAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAVABVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBUAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVACsAKwArACsAKwArACsAKwArACsAKwArAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAKwArACsAKwBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAKwArACsAKwAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAKwArACsAKwArAFYABABWAFYAVgBWAFYAVgBWAFYAVgBWAB4AVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgArAFYAVgBWAFYAVgArAFYAKwBWAFYAKwBWAFYAKwBWAFYAVgBWAFYAVgBWAFYAVgBWAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAEQAWAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUAAaAB4AKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAGAARABEAGAAYABMAEwAWABEAFAArACsAKwArACsAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACUAJQAlACUAJQAWABEAFgARABYAEQAWABEAFgARABYAEQAlACUAFgARACUAJQAlACUAJQAlACUAEQAlABEAKwAVABUAEwATACUAFgARABYAEQAWABEAJQAlACUAJQAlACUAJQAlACsAJQAbABoAJQArACsAKwArAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAcAKwATACUAJQAbABoAJQAlABYAEQAlACUAEQAlABEAJQBXAFcAVwBXAFcAVwBXAFcAVwBXABUAFQAlACUAJQATACUAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXABYAJQARACUAJQAlAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwAWACUAEQAlABYAEQARABYAEQARABUAVwBRAFEAUQBRAFEAUQBRAFEAUQBRAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAEcARwArACsAVwBXAFcAVwBXAFcAKwArAFcAVwBXAFcAVwBXACsAKwBXAFcAVwBXAFcAVwArACsAVwBXAFcAKwArACsAGgAbACUAJQAlABsAGwArAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwAEAAQABAAQAB0AKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsADQANAA0AKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAB4AHgAeAB4AHgAeAB4AHgAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAAQAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAA0AUABQAFAAUAArACsAKwArAFAAUABQAFAAUABQAFAAUAANAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwAeACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAKwArAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUAArACsAKwBQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwANAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAB4AUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUAArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAA0AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAUABQAFAAUABQAAQABAAEACsABAAEACsAKwArACsAKwAEAAQABAAEAFAAUABQAFAAKwBQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAQABAAEACsAKwArACsABABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAA0ADQANAA0ADQANAA0ADQAeACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAFAAUABQAFAAUABQAFAAUAAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAArACsAKwArAFAAUABQAFAAUAANAA0ADQANAA0ADQAUACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsADQANAA0ADQANAA0ADQBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAAQABAAEAAQAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUAArAAQABAANACsAKwBQAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAB4AHgAeAB4AHgArACsAKwArACsAKwAEAAQABAAEAAQABAAEAA0ADQAeAB4AHgAeAB4AKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgANAA0ADQANACsAKwArACsAKwArACsAKwArACsAKwAeACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwArACsAKwArAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsASwBLAEsASwBLAEsASwBLAEsASwANAA0ADQANAFAABAAEAFAAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAeAA4AUAArACsAKwArACsAKwArACsAKwAEAFAAUABQAFAADQANAB4ADQAEAAQABAAEAB4ABAAEAEsASwBLAEsASwBLAEsASwBLAEsAUAAOAFAADQANAA0AKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAANAA0AHgANAA0AHgAEACsAUABQAFAAUABQAFAAUAArAFAAKwBQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAA0AKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsABAAEAAQABAArAFAAUABQAFAAUABQAFAAUAArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQAFAAUABQACsABAAEAFAABAAEAAQABAAEAAQABAArACsABAAEACsAKwAEAAQABAArACsAUAArACsAKwArACsAKwAEACsAKwArACsAKwBQAFAAUABQAFAABAAEACsAKwAEAAQABAAEAAQABAAEACsAKwArAAQABAAEAAQABAArACsAKwArACsAKwArACsAKwArACsABAAEAAQABAAEAAQABABQAFAAUABQAA0ADQANAA0AHgBLAEsASwBLAEsASwBLAEsASwBLAA0ADQArAB4ABABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAAQABAAEAFAAUAAeAFAAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAArACsABAAEAAQABAAEAAQABAAEAAQADgANAA0AEwATAB4AHgAeAA0ADQANAA0ADQANAA0ADQANAA0ADQANAA0ADQANAFAAUABQAFAABAAEACsAKwAEAA0ADQAeAFAAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAFAAKwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAKwArACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwBcAFwADQANAA0AKgBQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAKwArAFAAKwArAFAAUABQAFAAUABQAFAAUAArAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQAKwAEAAQAKwArAAQABAAEAAQAUAAEAFAABAAEAA0ADQANACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAArACsABAAEAAQABAAEAAQABABQAA4AUAAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAFAABAAEAAQABAAOAB4ADQANAA0ADQAOAB4ABAArACsAKwArACsAKwArACsAUAAEAAQABAAEAAQABAAEAAQABAAEAAQAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAA0ADQANAFAADgAOAA4ADQANACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEACsABAAEAAQABAAEAAQABAAEAFAADQANAA0ADQANACsAKwArACsAKwArACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwAOABMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAArACsAKwAEACsABAAEACsABAAEAAQABAAEAAQABABQAAQAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAKwBQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQAKwAEAAQAKwAEAAQABAAEAAQAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAaABoAGgAaAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArACsAKwArAA0AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsADQANAA0ADQANACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAASABIAEgAQwBDAEMAUABQAFAAUABDAFAAUABQAEgAQwBIAEMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAASABDAEMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwAJAAkACQAJAAkACQAJABYAEQArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABIAEMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwANAA0AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAQABAAEAAQABAANACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAA0ADQANAB4AHgAeAB4AHgAeAFAAUABQAFAADQAeACsAKwArACsAKwArACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwArAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAANAA0AHgAeACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwAEAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArACsAKwAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAARwBHABUARwAJACsAKwArACsAKwArACsAKwArACsAKwAEAAQAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACsAKwArACsAKwArACsAKwBXAFcAVwBXAFcAVwBXAFcAVwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUQBRAFEAKwArACsAKwArACsAKwArACsAKwArACsAKwBRAFEAUQBRACsAKwArACsAKwArACsAKwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUAArACsAHgAEAAQADQAEAAQABAAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArAB4AHgAeAB4AHgAeAB4AKwArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAAQABAAEAAQABAAeAB4AHgAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAB4AHgAEAAQABAAEAAQABAAEAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQAHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwBQAFAAKwArAFAAKwArAFAAUAArACsAUABQAFAAUAArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAUAArAFAAUABQAFAAUABQAFAAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwBQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAHgAeAFAAUABQAFAAUAArAFAAKwArACsAUABQAFAAUABQAFAAUAArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeACsAKwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgAeAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgAeAB4AHgAeAB4ABAAeAB4AHgAeAB4AHgAeAB4AHgAeAAQAHgAeAA0ADQANAA0AHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAAQABAAEAAQAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAEAAQAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArAAQABAAEAAQABAAEAAQAKwAEAAQAKwAEAAQABAAEAAQAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwAEAAQABAAEAAQABAAEAFAAUABQAFAAUABQAFAAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwBQAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArABsAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwArAB4AHgAeAB4ABAAEAAQABAAEAAQABABQACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArABYAFgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAGgBQAFAAUAAaAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAKwBQACsAKwBQACsAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAKwBQACsAUAArACsAKwArACsAKwBQACsAKwArACsAUAArAFAAKwBQACsAUABQAFAAKwBQAFAAKwBQACsAKwBQACsAUAArAFAAKwBQACsAUAArAFAAUAArAFAAKwArAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQAFAAUAArAFAAUABQAFAAKwBQACsAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAUABQAFAAKwBQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8AJQAlACUAHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHgAeAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB4AHgAeACUAJQAlAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAJQAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlAB4AHgAlACUAJQAlACUAHgAlACUAJQAlACUAIAAgACAAJQAlACAAJQAlACAAIAAgACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACEAIQAhACEAIQAlACUAIAAgACUAJQAgACAAIAAgACAAIAAgACAAIAAgACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAJQAlACUAIAAlACUAJQAlACAAIAAgACUAIAAgACAAJQAlACUAJQAlACUAJQAgACUAIAAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAlAB4AJQAeACUAJQAlACUAJQAgACUAJQAlACUAHgAlAB4AHgAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAJQAlACUAJQAgACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACAAIAAgACUAJQAlACAAIAAgACAAIAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeABcAFwAXABUAFQAVAB4AHgAeAB4AJQAlACUAIAAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAgACUAJQAlACUAJQAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAgACUAJQAgACUAJQAlACUAJQAlACUAJQAgACAAIAAgACAAIAAgACAAJQAlACUAJQAlACUAIAAlACUAJQAlACUAJQAlACUAJQAgACAAIAAgACAAIAAgACAAIAAgACUAJQAgACAAIAAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAgACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAlACAAIAAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAgACAAIAAlACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAJQAlAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAKwArAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwAlACUAJQAlACUAJQAlACUAJQAlACUAVwBXACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAKwAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAA=="
  , NB = 50
  , Sv = 1
  , hh = 2
  , wh = 3
  , Lv = 4
  , Kv = 5
  , _B = 7
  , Qh = 8
  , PB = 9
  , mt = 10
  , Bu = 11
  , VB = 12
  , du = 13
  , Tv = 14
  , In = 15
  , gu = 16
  , ji = 17
  , Qn = 18
  , kv = 19
  , GB = 20
  , pu = 21
  , Cn = 22
  , ja = 23
  , hr = 24
  , ee = 25
  , xn = 26
  , Sn = 27
  , wr = 28
  , Dv = 29
  , Gt = 30
  , Ov = 31
  , Zi = 32
  , qi = 33
  , hu = 34
  , wu = 35
  , Qu = 36
  , di = 37
  , Cu = 38
  , ko = 39
  , Do = 40
  , Za = 41
  , Ch = 42
  , Mv = 43
  , Rv = [9001, 65288]
  , Uh = "!"
  , _ = "×"
  , Ao = "÷"
  , Uu = Ev(xv)
  , qe = [Gt, Qu]
  , Fu = [Sv, hh, wh, Kv]
  , Fh = [mt, Qh]
  , XB = [Sn, xn]
  , bv = Fu.concat(Fh)
  , zB = [Cu, ko, Do, hu, wu]
  , Nv = [In, du]
  , _v = function(A, e) {
    e === void 0 && (e = "strict");
    var t = []
      , r = []
      , n = [];
    return A.forEach(function(i, o) {
        var s = Uu.get(i);
        if (s > NB ? (n.push(!0),
        s -= NB) : n.push(!1),
        ["normal", "auto", "loose"].indexOf(e) !== -1 && [8208, 8211, 12316, 12448].indexOf(i) !== -1)
            return r.push(o),
            t.push(gu);
        if (s === Lv || s === Bu) {
            if (o === 0)
                return r.push(o),
                t.push(Gt);
            var a = t[o - 1];
            return bv.indexOf(a) === -1 ? (r.push(r[o - 1]),
            t.push(a)) : (r.push(o),
            t.push(Gt))
        }
        if (r.push(o),
        s === Ov)
            return t.push(e === "strict" ? pu : di);
        if (s === Ch || s === Dv)
            return t.push(Gt);
        if (s === Mv)
            return i >= 131072 && i <= 196605 || i >= 196608 && i <= 262141 ? t.push(di) : t.push(Gt);
        t.push(s)
    }),
    [r, t, n]
}
  , qa = function(A, e, t, r) {
    var n = r[t];
    if (Array.isArray(A) ? A.indexOf(n) !== -1 : A === n)
        for (var i = t; i <= r.length; ) {
            i++;
            var o = r[i];
            if (o === e)
                return !0;
            if (o !== mt)
                break
        }
    if (n === mt)
        for (var i = t; i > 0; ) {
            i--;
            var s = r[i];
            if (Array.isArray(A) ? A.indexOf(s) !== -1 : A === s)
                for (var a = t; a <= r.length; ) {
                    a++;
                    var o = r[a];
                    if (o === e)
                        return !0;
                    if (o !== mt)
                        break
                }
            if (s !== mt)
                break
        }
    return !1
}
  , WB = function(A, e) {
    for (var t = A; t >= 0; ) {
        var r = e[t];
        if (r === mt)
            t--;
        else
            return r
    }
    return 0
}
  , Pv = function(A, e, t, r, n) {
    if (t[r] === 0)
        return _;
    var i = r - 1;
    if (Array.isArray(n) && n[i] === !0)
        return _;
    var o = i - 1
      , s = i + 1
      , a = e[i]
      , l = o >= 0 ? e[o] : 0
      , u = e[s];
    if (a === hh && u === wh)
        return _;
    if (Fu.indexOf(a) !== -1)
        return Uh;
    if (Fu.indexOf(u) !== -1 || Fh.indexOf(u) !== -1)
        return _;
    if (WB(i, e) === Qh)
        return Ao;
    if (Uu.get(A[i]) === Bu || (a === Zi || a === qi) && Uu.get(A[s]) === Bu || a === _B || u === _B || a === PB || [mt, du, In].indexOf(a) === -1 && u === PB || [ji, Qn, kv, hr, wr].indexOf(u) !== -1 || WB(i, e) === Cn || qa(ja, Cn, i, e) || qa([ji, Qn], pu, i, e) || qa(VB, VB, i, e))
        return _;
    if (a === mt)
        return Ao;
    if (a === ja || u === ja)
        return _;
    if (u === gu || a === gu)
        return Ao;
    if ([du, In, pu].indexOf(u) !== -1 || a === Tv || l === Qu && Nv.indexOf(a) !== -1 || a === wr && u === Qu || u === GB || qe.indexOf(u) !== -1 && a === ee || qe.indexOf(a) !== -1 && u === ee || a === Sn && [di, Zi, qi].indexOf(u) !== -1 || [di, Zi, qi].indexOf(a) !== -1 && u === xn || qe.indexOf(a) !== -1 && XB.indexOf(u) !== -1 || XB.indexOf(a) !== -1 && qe.indexOf(u) !== -1 || [Sn, xn].indexOf(a) !== -1 && (u === ee || [Cn, In].indexOf(u) !== -1 && e[s + 1] === ee) || [Cn, In].indexOf(a) !== -1 && u === ee || a === ee && [ee, wr, hr].indexOf(u) !== -1)
        return _;
    if ([ee, wr, hr, ji, Qn].indexOf(u) !== -1)
        for (var c = i; c >= 0; ) {
            var f = e[c];
            if (f === ee)
                return _;
            if ([wr, hr].indexOf(f) !== -1)
                c--;
            else
                break
        }
    if ([Sn, xn].indexOf(u) !== -1)
        for (var c = [ji, Qn].indexOf(a) !== -1 ? o : i; c >= 0; ) {
            var f = e[c];
            if (f === ee)
                return _;
            if ([wr, hr].indexOf(f) !== -1)
                c--;
            else
                break
        }
    if (Cu === a && [Cu, ko, hu, wu].indexOf(u) !== -1 || [ko, hu].indexOf(a) !== -1 && [ko, Do].indexOf(u) !== -1 || [Do, wu].indexOf(a) !== -1 && u === Do || zB.indexOf(a) !== -1 && [GB, xn].indexOf(u) !== -1 || zB.indexOf(u) !== -1 && a === Sn || qe.indexOf(a) !== -1 && qe.indexOf(u) !== -1 || a === hr && qe.indexOf(u) !== -1 || qe.concat(ee).indexOf(a) !== -1 && u === Cn && Rv.indexOf(A[s]) === -1 || qe.concat(ee).indexOf(u) !== -1 && a === Qn)
        return _;
    if (a === Za && u === Za) {
        for (var w = t[i], p = 1; w > 0 && (w--,
        e[w] === Za); )
            p++;
        if (p % 2 !== 0)
            return _
    }
    return a === Zi && u === qi ? _ : Ao
}
  , Vv = function(A, e) {
    e || (e = {
        lineBreak: "normal",
        wordBreak: "normal"
    });
    var t = _v(A, e.lineBreak)
      , r = t[0]
      , n = t[1]
      , i = t[2];
    (e.wordBreak === "break-all" || e.wordBreak === "break-word") && (n = n.map(function(s) {
        return [ee, Gt, Ch].indexOf(s) !== -1 ? di : s
    }));
    var o = e.wordBreak === "keep-all" ? i.map(function(s, a) {
        return s && A[a] >= 19968 && A[a] <= 40959
    }) : void 0;
    return [r, n, o]
}
  , Gv = function() {
    function A(e, t, r, n) {
        this.codePoints = e,
        this.required = t === Uh,
        this.start = r,
        this.end = n
    }
    return A.prototype.slice = function() {
        return dA.apply(void 0, this.codePoints.slice(this.start, this.end))
    }
    ,
    A
}()
  , Xv = function(A, e) {
    var t = sa(A)
      , r = Vv(t, e)
      , n = r[0]
      , i = r[1]
      , o = r[2]
      , s = t.length
      , a = 0
      , l = 0;
    return {
        next: function() {
            if (l >= s)
                return {
                    done: !0,
                    value: null
                };
            for (var u = _; l < s && (u = Pv(t, i, n, ++l, o)) === _; )
                ;
            if (u !== _ || l === s) {
                var c = new Gv(t,u,a,l);
                return a = l,
                {
                    value: c,
                    done: !1
                }
            }
            return {
                done: !0,
                value: null
            }
        }
    }
}
  , zv = 1
  , Wv = 2
  , yi = 4
  , JB = 8
  , cs = 10
  , $B = 47
  , Gn = 92
  , Jv = 9
  , $v = 32
  , eo = 34
  , Un = 61
  , Yv = 35
  , jv = 36
  , Zv = 37
  , to = 39
  , ro = 40
  , Fn = 41
  , qv = 95
  , WA = 45
  , Ay = 33
  , ey = 60
  , ty = 62
  , ry = 64
  , ny = 91
  , iy = 93
  , oy = 61
  , sy = 123
  , no = 63
  , ay = 125
  , YB = 124
  , ly = 126
  , uy = 128
  , jB = 65533
  , Al = 42
  , Yt = 43
  , cy = 44
  , fy = 58
  , By = 59
  , gi = 46
  , dy = 0
  , gy = 8
  , py = 11
  , hy = 14
  , wy = 31
  , Qy = 127
  , Pe = -1
  , mh = 48
  , vh = 97
  , yh = 101
  , Cy = 102
  , Uy = 117
  , Fy = 122
  , Eh = 65
  , Hh = 69
  , Ih = 70
  , my = 85
  , vy = 90
  , bA = function(A) {
    return A >= mh && A <= 57
}
  , yy = function(A) {
    return A >= 55296 && A <= 57343
}
  , Qr = function(A) {
    return bA(A) || A >= Eh && A <= Ih || A >= vh && A <= Cy
}
  , Ey = function(A) {
    return A >= vh && A <= Fy
}
  , Hy = function(A) {
    return A >= Eh && A <= vy
}
  , Iy = function(A) {
    return Ey(A) || Hy(A)
}
  , xy = function(A) {
    return A >= uy
}
  , io = function(A) {
    return A === cs || A === Jv || A === $v
}
  , fs = function(A) {
    return Iy(A) || xy(A) || A === qv
}
  , ZB = function(A) {
    return fs(A) || bA(A) || A === WA
}
  , Sy = function(A) {
    return A >= dy && A <= gy || A === py || A >= hy && A <= wy || A === Qy
}
  , ht = function(A, e) {
    return A !== Gn ? !1 : e !== cs
}
  , oo = function(A, e, t) {
    return A === WA ? fs(e) || ht(e, t) : fs(A) ? !0 : !!(A === Gn && ht(A, e))
}
  , el = function(A, e, t) {
    return A === Yt || A === WA ? bA(e) ? !0 : e === gi && bA(t) : bA(A === gi ? e : A)
}
  , Ly = function(A) {
    var e = 0
      , t = 1;
    (A[e] === Yt || A[e] === WA) && (A[e] === WA && (t = -1),
    e++);
    for (var r = []; bA(A[e]); )
        r.push(A[e++]);
    var n = r.length ? parseInt(dA.apply(void 0, r), 10) : 0;
    A[e] === gi && e++;
    for (var i = []; bA(A[e]); )
        i.push(A[e++]);
    var o = i.length
      , s = o ? parseInt(dA.apply(void 0, i), 10) : 0;
    (A[e] === Hh || A[e] === yh) && e++;
    var a = 1;
    (A[e] === Yt || A[e] === WA) && (A[e] === WA && (a = -1),
    e++);
    for (var l = []; bA(A[e]); )
        l.push(A[e++]);
    var u = l.length ? parseInt(dA.apply(void 0, l), 10) : 0;
    return t * (n + s * Math.pow(10, -o)) * Math.pow(10, a * u)
}
  , Ky = {
    type: 2
}
  , Ty = {
    type: 3
}
  , ky = {
    type: 4
}
  , Dy = {
    type: 13
}
  , Oy = {
    type: 8
}
  , My = {
    type: 21
}
  , Ry = {
    type: 9
}
  , by = {
    type: 10
}
  , Ny = {
    type: 11
}
  , _y = {
    type: 12
}
  , Py = {
    type: 14
}
  , so = {
    type: 23
}
  , Vy = {
    type: 1
}
  , Gy = {
    type: 25
}
  , Xy = {
    type: 24
}
  , zy = {
    type: 26
}
  , Wy = {
    type: 27
}
  , Jy = {
    type: 28
}
  , $y = {
    type: 29
}
  , Yy = {
    type: 31
}
  , mu = {
    type: 32
}
  , xh = function() {
    function A() {
        this._value = []
    }
    return A.prototype.write = function(e) {
        this._value = this._value.concat(sa(e))
    }
    ,
    A.prototype.read = function() {
        for (var e = [], t = this.consumeToken(); t !== mu; )
            e.push(t),
            t = this.consumeToken();
        return e
    }
    ,
    A.prototype.consumeToken = function() {
        var e = this.consumeCodePoint();
        switch (e) {
        case eo:
            return this.consumeStringToken(eo);
        case Yv:
            var t = this.peekCodePoint(0)
              , r = this.peekCodePoint(1)
              , n = this.peekCodePoint(2);
            if (ZB(t) || ht(r, n)) {
                var i = oo(t, r, n) ? Wv : zv
                  , o = this.consumeName();
                return {
                    type: 5,
                    value: o,
                    flags: i
                }
            }
            break;
        case jv:
            if (this.peekCodePoint(0) === Un)
                return this.consumeCodePoint(),
                Dy;
            break;
        case to:
            return this.consumeStringToken(to);
        case ro:
            return Ky;
        case Fn:
            return Ty;
        case Al:
            if (this.peekCodePoint(0) === Un)
                return this.consumeCodePoint(),
                Py;
            break;
        case Yt:
            if (el(e, this.peekCodePoint(0), this.peekCodePoint(1)))
                return this.reconsumeCodePoint(e),
                this.consumeNumericToken();
            break;
        case cy:
            return ky;
        case WA:
            var s = e
              , a = this.peekCodePoint(0)
              , l = this.peekCodePoint(1);
            if (el(s, a, l))
                return this.reconsumeCodePoint(e),
                this.consumeNumericToken();
            if (oo(s, a, l))
                return this.reconsumeCodePoint(e),
                this.consumeIdentLikeToken();
            if (a === WA && l === ty)
                return this.consumeCodePoint(),
                this.consumeCodePoint(),
                Xy;
            break;
        case gi:
            if (el(e, this.peekCodePoint(0), this.peekCodePoint(1)))
                return this.reconsumeCodePoint(e),
                this.consumeNumericToken();
            break;
        case $B:
            if (this.peekCodePoint(0) === Al)
                for (this.consumeCodePoint(); ; ) {
                    var u = this.consumeCodePoint();
                    if (u === Al && (u = this.consumeCodePoint(),
                    u === $B))
                        return this.consumeToken();
                    if (u === Pe)
                        return this.consumeToken()
                }
            break;
        case fy:
            return zy;
        case By:
            return Wy;
        case ey:
            if (this.peekCodePoint(0) === Ay && this.peekCodePoint(1) === WA && this.peekCodePoint(2) === WA)
                return this.consumeCodePoint(),
                this.consumeCodePoint(),
                Gy;
            break;
        case ry:
            var c = this.peekCodePoint(0)
              , f = this.peekCodePoint(1)
              , w = this.peekCodePoint(2);
            if (oo(c, f, w)) {
                var o = this.consumeName();
                return {
                    type: 7,
                    value: o
                }
            }
            break;
        case ny:
            return Jy;
        case Gn:
            if (ht(e, this.peekCodePoint(0)))
                return this.reconsumeCodePoint(e),
                this.consumeIdentLikeToken();
            break;
        case iy:
            return $y;
        case oy:
            if (this.peekCodePoint(0) === Un)
                return this.consumeCodePoint(),
                Oy;
            break;
        case sy:
            return Ny;
        case ay:
            return _y;
        case Uy:
        case my:
            var p = this.peekCodePoint(0)
              , g = this.peekCodePoint(1);
            return p === Yt && (Qr(g) || g === no) && (this.consumeCodePoint(),
            this.consumeUnicodeRangeToken()),
            this.reconsumeCodePoint(e),
            this.consumeIdentLikeToken();
        case YB:
            if (this.peekCodePoint(0) === Un)
                return this.consumeCodePoint(),
                Ry;
            if (this.peekCodePoint(0) === YB)
                return this.consumeCodePoint(),
                My;
            break;
        case ly:
            if (this.peekCodePoint(0) === Un)
                return this.consumeCodePoint(),
                by;
            break;
        case Pe:
            return mu
        }
        return io(e) ? (this.consumeWhiteSpace(),
        Yy) : bA(e) ? (this.reconsumeCodePoint(e),
        this.consumeNumericToken()) : fs(e) ? (this.reconsumeCodePoint(e),
        this.consumeIdentLikeToken()) : {
            type: 6,
            value: dA(e)
        }
    }
    ,
    A.prototype.consumeCodePoint = function() {
        var e = this._value.shift();
        return typeof e > "u" ? -1 : e
    }
    ,
    A.prototype.reconsumeCodePoint = function(e) {
        this._value.unshift(e)
    }
    ,
    A.prototype.peekCodePoint = function(e) {
        return e >= this._value.length ? -1 : this._value[e]
    }
    ,
    A.prototype.consumeUnicodeRangeToken = function() {
        for (var e = [], t = this.consumeCodePoint(); Qr(t) && e.length < 6; )
            e.push(t),
            t = this.consumeCodePoint();
        for (var r = !1; t === no && e.length < 6; )
            e.push(t),
            t = this.consumeCodePoint(),
            r = !0;
        if (r) {
            var n = parseInt(dA.apply(void 0, e.map(function(a) {
                return a === no ? mh : a
            })), 16)
              , i = parseInt(dA.apply(void 0, e.map(function(a) {
                return a === no ? Ih : a
            })), 16);
            return {
                type: 30,
                start: n,
                end: i
            }
        }
        var o = parseInt(dA.apply(void 0, e), 16);
        if (this.peekCodePoint(0) === WA && Qr(this.peekCodePoint(1))) {
            this.consumeCodePoint(),
            t = this.consumeCodePoint();
            for (var s = []; Qr(t) && s.length < 6; )
                s.push(t),
                t = this.consumeCodePoint();
            var i = parseInt(dA.apply(void 0, s), 16);
            return {
                type: 30,
                start: o,
                end: i
            }
        } else
            return {
                type: 30,
                start: o,
                end: o
            }
    }
    ,
    A.prototype.consumeIdentLikeToken = function() {
        var e = this.consumeName();
        return e.toLowerCase() === "url" && this.peekCodePoint(0) === ro ? (this.consumeCodePoint(),
        this.consumeUrlToken()) : this.peekCodePoint(0) === ro ? (this.consumeCodePoint(),
        {
            type: 19,
            value: e
        }) : {
            type: 20,
            value: e
        }
    }
    ,
    A.prototype.consumeUrlToken = function() {
        var e = [];
        if (this.consumeWhiteSpace(),
        this.peekCodePoint(0) === Pe)
            return {
                type: 22,
                value: ""
            };
        var t = this.peekCodePoint(0);
        if (t === to || t === eo) {
            var r = this.consumeStringToken(this.consumeCodePoint());
            return r.type === 0 && (this.consumeWhiteSpace(),
            this.peekCodePoint(0) === Pe || this.peekCodePoint(0) === Fn) ? (this.consumeCodePoint(),
            {
                type: 22,
                value: r.value
            }) : (this.consumeBadUrlRemnants(),
            so)
        }
        for (; ; ) {
            var n = this.consumeCodePoint();
            if (n === Pe || n === Fn)
                return {
                    type: 22,
                    value: dA.apply(void 0, e)
                };
            if (io(n))
                return this.consumeWhiteSpace(),
                this.peekCodePoint(0) === Pe || this.peekCodePoint(0) === Fn ? (this.consumeCodePoint(),
                {
                    type: 22,
                    value: dA.apply(void 0, e)
                }) : (this.consumeBadUrlRemnants(),
                so);
            if (n === eo || n === to || n === ro || Sy(n))
                return this.consumeBadUrlRemnants(),
                so;
            if (n === Gn)
                if (ht(n, this.peekCodePoint(0)))
                    e.push(this.consumeEscapedCodePoint());
                else
                    return this.consumeBadUrlRemnants(),
                    so;
            else
                e.push(n)
        }
    }
    ,
    A.prototype.consumeWhiteSpace = function() {
        for (; io(this.peekCodePoint(0)); )
            this.consumeCodePoint()
    }
    ,
    A.prototype.consumeBadUrlRemnants = function() {
        for (; ; ) {
            var e = this.consumeCodePoint();
            if (e === Fn || e === Pe)
                return;
            ht(e, this.peekCodePoint(0)) && this.consumeEscapedCodePoint()
        }
    }
    ,
    A.prototype.consumeStringSlice = function(e) {
        for (var t = 5e4, r = ""; e > 0; ) {
            var n = Math.min(t, e);
            r += dA.apply(void 0, this._value.splice(0, n)),
            e -= n
        }
        return this._value.shift(),
        r
    }
    ,
    A.prototype.consumeStringToken = function(e) {
        var t = ""
          , r = 0;
        do {
            var n = this._value[r];
            if (n === Pe || n === void 0 || n === e)
                return t += this.consumeStringSlice(r),
                {
                    type: 0,
                    value: t
                };
            if (n === cs)
                return this._value.splice(0, r),
                Vy;
            if (n === Gn) {
                var i = this._value[r + 1];
                i !== Pe && i !== void 0 && (i === cs ? (t += this.consumeStringSlice(r),
                r = -1,
                this._value.shift()) : ht(n, i) && (t += this.consumeStringSlice(r),
                t += dA(this.consumeEscapedCodePoint()),
                r = -1))
            }
            r++
        } while (!0)
    }
    ,
    A.prototype.consumeNumber = function() {
        var e = []
          , t = yi
          , r = this.peekCodePoint(0);
        for ((r === Yt || r === WA) && e.push(this.consumeCodePoint()); bA(this.peekCodePoint(0)); )
            e.push(this.consumeCodePoint());
        r = this.peekCodePoint(0);
        var n = this.peekCodePoint(1);
        if (r === gi && bA(n))
            for (e.push(this.consumeCodePoint(), this.consumeCodePoint()),
            t = JB; bA(this.peekCodePoint(0)); )
                e.push(this.consumeCodePoint());
        r = this.peekCodePoint(0),
        n = this.peekCodePoint(1);
        var i = this.peekCodePoint(2);
        if ((r === Hh || r === yh) && ((n === Yt || n === WA) && bA(i) || bA(n)))
            for (e.push(this.consumeCodePoint(), this.consumeCodePoint()),
            t = JB; bA(this.peekCodePoint(0)); )
                e.push(this.consumeCodePoint());
        return [Ly(e), t]
    }
    ,
    A.prototype.consumeNumericToken = function() {
        var e = this.consumeNumber()
          , t = e[0]
          , r = e[1]
          , n = this.peekCodePoint(0)
          , i = this.peekCodePoint(1)
          , o = this.peekCodePoint(2);
        if (oo(n, i, o)) {
            var s = this.consumeName();
            return {
                type: 15,
                number: t,
                flags: r,
                unit: s
            }
        }
        return n === Zv ? (this.consumeCodePoint(),
        {
            type: 16,
            number: t,
            flags: r
        }) : {
            type: 17,
            number: t,
            flags: r
        }
    }
    ,
    A.prototype.consumeEscapedCodePoint = function() {
        var e = this.consumeCodePoint();
        if (Qr(e)) {
            for (var t = dA(e); Qr(this.peekCodePoint(0)) && t.length < 6; )
                t += dA(this.consumeCodePoint());
            io(this.peekCodePoint(0)) && this.consumeCodePoint();
            var r = parseInt(t, 16);
            return r === 0 || yy(r) || r > 1114111 ? jB : r
        }
        return e === Pe ? jB : e
    }
    ,
    A.prototype.consumeName = function() {
        for (var e = ""; ; ) {
            var t = this.consumeCodePoint();
            if (ZB(t))
                e += dA(t);
            else if (ht(t, this.peekCodePoint(0)))
                e += dA(this.consumeEscapedCodePoint());
            else
                return this.reconsumeCodePoint(t),
                e
        }
    }
    ,
    A
}()
  , Sh = function() {
    function A(e) {
        this._tokens = e
    }
    return A.create = function(e) {
        var t = new xh;
        return t.write(e),
        new A(t.read())
    }
    ,
    A.parseValue = function(e) {
        return A.create(e).parseComponentValue()
    }
    ,
    A.parseValues = function(e) {
        return A.create(e).parseComponentValues()
    }
    ,
    A.prototype.parseComponentValue = function() {
        for (var e = this.consumeToken(); e.type === 31; )
            e = this.consumeToken();
        if (e.type === 32)
            throw new SyntaxError("Error parsing CSS component value, unexpected EOF");
        this.reconsumeToken(e);
        var t = this.consumeComponentValue();
        do
            e = this.consumeToken();
        while (e.type === 31);
        if (e.type === 32)
            return t;
        throw new SyntaxError("Error parsing CSS component value, multiple values found when expecting only one")
    }
    ,
    A.prototype.parseComponentValues = function() {
        for (var e = []; ; ) {
            var t = this.consumeComponentValue();
            if (t.type === 32)
                return e;
            e.push(t),
            e.push()
        }
    }
    ,
    A.prototype.consumeComponentValue = function() {
        var e = this.consumeToken();
        switch (e.type) {
        case 11:
        case 28:
        case 2:
            return this.consumeSimpleBlock(e.type);
        case 19:
            return this.consumeFunction(e)
        }
        return e
    }
    ,
    A.prototype.consumeSimpleBlock = function(e) {
        for (var t = {
            type: e,
            values: []
        }, r = this.consumeToken(); ; ) {
            if (r.type === 32 || jy(r, e))
                return t;
            this.reconsumeToken(r),
            t.values.push(this.consumeComponentValue()),
            r = this.consumeToken()
        }
    }
    ,
    A.prototype.consumeFunction = function(e) {
        for (var t = {
            name: e.value,
            values: [],
            type: 18
        }; ; ) {
            var r = this.consumeToken();
            if (r.type === 32 || r.type === 3)
                return t;
            this.reconsumeToken(r),
            t.values.push(this.consumeComponentValue())
        }
    }
    ,
    A.prototype.consumeToken = function() {
        var e = this._tokens.shift();
        return typeof e > "u" ? mu : e
    }
    ,
    A.prototype.reconsumeToken = function(e) {
        this._tokens.unshift(e)
    }
    ,
    A
}()
  , Ei = function(A) {
    return A.type === 15
}
  , aa = function(A) {
    return A.type === 17
}
  , fA = function(A) {
    return A.type === 20
}
  , vu = function(A, e) {
    return fA(A) && A.value === e
}
  , la = function(A) {
    return A.type !== 31 && A.type !== 4
}
  , Ye = function(A) {
    var e = []
      , t = [];
    return A.forEach(function(r) {
        if (r.type === 4) {
            if (t.length === 0)
                throw new Error("Error parsing function args, zero tokens for arg");
            e.push(t),
            t = [];
            return
        }
        r.type !== 31 && t.push(r)
    }),
    t.length && e.push(t),
    e
}
  , jy = function(A, e) {
    return e === 11 && A.type === 12 || e === 28 && A.type === 29 ? !0 : e === 2 && A.type === 3
}
  , Mt = function(A) {
    return A.type === 17 || A.type === 15
}
  , QA = function(A) {
    return A.type === 16 || Mt(A)
}
  , Lh = function(A) {
    return A.length > 1 ? [A[0], A[1]] : [A[0]]
}
  , TA = {
    type: 17,
    number: 0,
    flags: yi
}
  , Pc = {
    type: 16,
    number: 50,
    flags: yi
}
  , vt = {
    type: 16,
    number: 100,
    flags: yi
}
  , Ln = function(A, e, t) {
    var r = A[0]
      , n = A[1];
    return [Z(r, e), Z(typeof n < "u" ? n : r, t)]
}
  , Z = function(A, e) {
    if (A.type === 16)
        return A.number / 100 * e;
    if (Ei(A))
        switch (A.unit) {
        case "rem":
        case "em":
            return 16 * A.number;
        case "px":
        default:
            return A.number
        }
    return A.number
}
  , Kh = "deg"
  , Th = "grad"
  , kh = "rad"
  , Dh = "turn"
  , ua = {
    name: "angle",
    parse: function(A, e) {
        if (e.type === 15)
            switch (e.unit) {
            case Kh:
                return Math.PI * e.number / 180;
            case Th:
                return Math.PI / 200 * e.number;
            case kh:
                return e.number;
            case Dh:
                return Math.PI * 2 * e.number
            }
        throw new Error("Unsupported angle type")
    }
}
  , Oh = function(A) {
    return A.type === 15 && (A.unit === Kh || A.unit === Th || A.unit === kh || A.unit === Dh)
}
  , Mh = function(A) {
    var e = A.filter(fA).map(function(t) {
        return t.value
    }).join(" ");
    switch (e) {
    case "to bottom right":
    case "to right bottom":
    case "left top":
    case "top left":
        return [TA, TA];
    case "to top":
    case "bottom":
        return ye(0);
    case "to bottom left":
    case "to left bottom":
    case "right top":
    case "top right":
        return [TA, vt];
    case "to right":
    case "left":
        return ye(90);
    case "to top left":
    case "to left top":
    case "right bottom":
    case "bottom right":
        return [vt, vt];
    case "to bottom":
    case "top":
        return ye(180);
    case "to top right":
    case "to right top":
    case "left bottom":
    case "bottom left":
        return [vt, TA];
    case "to left":
    case "right":
        return ye(270)
    }
    return 0
}
  , ye = function(A) {
    return Math.PI * A / 180
}
  , kt = {
    name: "color",
    parse: function(A, e) {
        if (e.type === 18) {
            var t = Zy[e.name];
            if (typeof t > "u")
                throw new Error('Attempting to parse an unsupported color function "' + e.name + '"');
            return t(A, e.values)
        }
        if (e.type === 5) {
            if (e.value.length === 3) {
                var r = e.value.substring(0, 1)
                  , n = e.value.substring(1, 2)
                  , i = e.value.substring(2, 3);
                return yt(parseInt(r + r, 16), parseInt(n + n, 16), parseInt(i + i, 16), 1)
            }
            if (e.value.length === 4) {
                var r = e.value.substring(0, 1)
                  , n = e.value.substring(1, 2)
                  , i = e.value.substring(2, 3)
                  , o = e.value.substring(3, 4);
                return yt(parseInt(r + r, 16), parseInt(n + n, 16), parseInt(i + i, 16), parseInt(o + o, 16) / 255)
            }
            if (e.value.length === 6) {
                var r = e.value.substring(0, 2)
                  , n = e.value.substring(2, 4)
                  , i = e.value.substring(4, 6);
                return yt(parseInt(r, 16), parseInt(n, 16), parseInt(i, 16), 1)
            }
            if (e.value.length === 8) {
                var r = e.value.substring(0, 2)
                  , n = e.value.substring(2, 4)
                  , i = e.value.substring(4, 6)
                  , o = e.value.substring(6, 8);
                return yt(parseInt(r, 16), parseInt(n, 16), parseInt(i, 16), parseInt(o, 16) / 255)
            }
        }
        if (e.type === 20) {
            var s = pi[e.value.toUpperCase()];
            if (typeof s < "u")
                return s
        }
        return pi.TRANSPARENT
    }
}
  , zr = function(A) {
    return (255 & A) === 0
}
  , HA = function(A) {
    var e = 255 & A
      , t = 255 & A >> 8
      , r = 255 & A >> 16
      , n = 255 & A >> 24;
    return e < 255 ? "rgba(" + n + "," + r + "," + t + "," + e / 255 + ")" : "rgb(" + n + "," + r + "," + t + ")"
}
  , yt = function(A, e, t, r) {
    return (A << 24 | e << 16 | t << 8 | Math.round(r * 255) << 0) >>> 0
}
  , qB = function(A, e) {
    if (A.type === 17)
        return A.number;
    if (A.type === 16) {
        var t = e === 3 ? 1 : 255;
        return e === 3 ? A.number / 100 * t : Math.round(A.number / 100 * t)
    }
    return 0
}
  , Ad = function(A, e) {
    var t = e.filter(la);
    if (t.length === 3) {
        var r = t.map(qB)
          , n = r[0]
          , i = r[1]
          , o = r[2];
        return yt(n, i, o, 1)
    }
    if (t.length === 4) {
        var s = t.map(qB)
          , n = s[0]
          , i = s[1]
          , o = s[2]
          , a = s[3];
        return yt(n, i, o, a)
    }
    return 0
};
function tl(A, e, t) {
    return t < 0 && (t += 1),
    t >= 1 && (t -= 1),
    t < 1 / 6 ? (e - A) * t * 6 + A : t < 1 / 2 ? e : t < 2 / 3 ? (e - A) * 6 * (2 / 3 - t) + A : A
}
var ed = function(A, e) {
    var t = e.filter(la)
      , r = t[0]
      , n = t[1]
      , i = t[2]
      , o = t[3]
      , s = (r.type === 17 ? ye(r.number) : ua.parse(A, r)) / (Math.PI * 2)
      , a = QA(n) ? n.number / 100 : 0
      , l = QA(i) ? i.number / 100 : 0
      , u = typeof o < "u" && QA(o) ? Z(o, 1) : 1;
    if (a === 0)
        return yt(l * 255, l * 255, l * 255, 1);
    var c = l <= .5 ? l * (a + 1) : l + a - l * a
      , f = l * 2 - c
      , w = tl(f, c, s + 1 / 3)
      , p = tl(f, c, s)
      , g = tl(f, c, s - 1 / 3);
    return yt(w * 255, p * 255, g * 255, u)
}
  , Zy = {
    hsl: ed,
    hsla: ed,
    rgb: Ad,
    rgba: Ad
}
  , td = function(A, e) {
    return kt.parse(A, Sh.create(e).parseComponentValue())
}
  , pi = {
    ALICEBLUE: 4042850303,
    ANTIQUEWHITE: 4209760255,
    AQUA: 16777215,
    AQUAMARINE: 2147472639,
    AZURE: 4043309055,
    BEIGE: 4126530815,
    BISQUE: 4293182719,
    BLACK: 255,
    BLANCHEDALMOND: 4293643775,
    BLUE: 65535,
    BLUEVIOLET: 2318131967,
    BROWN: 2771004159,
    BURLYWOOD: 3736635391,
    CADETBLUE: 1604231423,
    CHARTREUSE: 2147418367,
    CHOCOLATE: 3530104575,
    CORAL: 4286533887,
    CORNFLOWERBLUE: 1687547391,
    CORNSILK: 4294499583,
    CRIMSON: 3692313855,
    CYAN: 16777215,
    DARKBLUE: 35839,
    DARKCYAN: 9145343,
    DARKGOLDENROD: 3095837695,
    DARKGRAY: 2846468607,
    DARKGREEN: 6553855,
    DARKGREY: 2846468607,
    DARKKHAKI: 3182914559,
    DARKMAGENTA: 2332068863,
    DARKOLIVEGREEN: 1433087999,
    DARKORANGE: 4287365375,
    DARKORCHID: 2570243327,
    DARKRED: 2332033279,
    DARKSALMON: 3918953215,
    DARKSEAGREEN: 2411499519,
    DARKSLATEBLUE: 1211993087,
    DARKSLATEGRAY: 793726975,
    DARKSLATEGREY: 793726975,
    DARKTURQUOISE: 13554175,
    DARKVIOLET: 2483082239,
    DEEPPINK: 4279538687,
    DEEPSKYBLUE: 12582911,
    DIMGRAY: 1768516095,
    DIMGREY: 1768516095,
    DODGERBLUE: 512819199,
    FIREBRICK: 2988581631,
    FLORALWHITE: 4294635775,
    FORESTGREEN: 579543807,
    FUCHSIA: 4278255615,
    GAINSBORO: 3705462015,
    GHOSTWHITE: 4177068031,
    GOLD: 4292280575,
    GOLDENROD: 3668254975,
    GRAY: 2155905279,
    GREEN: 8388863,
    GREENYELLOW: 2919182335,
    GREY: 2155905279,
    HONEYDEW: 4043305215,
    HOTPINK: 4285117695,
    INDIANRED: 3445382399,
    INDIGO: 1258324735,
    IVORY: 4294963455,
    KHAKI: 4041641215,
    LAVENDER: 3873897215,
    LAVENDERBLUSH: 4293981695,
    LAWNGREEN: 2096890111,
    LEMONCHIFFON: 4294626815,
    LIGHTBLUE: 2916673279,
    LIGHTCORAL: 4034953471,
    LIGHTCYAN: 3774873599,
    LIGHTGOLDENRODYELLOW: 4210742015,
    LIGHTGRAY: 3553874943,
    LIGHTGREEN: 2431553791,
    LIGHTGREY: 3553874943,
    LIGHTPINK: 4290167295,
    LIGHTSALMON: 4288707327,
    LIGHTSEAGREEN: 548580095,
    LIGHTSKYBLUE: 2278488831,
    LIGHTSLATEGRAY: 2005441023,
    LIGHTSLATEGREY: 2005441023,
    LIGHTSTEELBLUE: 2965692159,
    LIGHTYELLOW: 4294959359,
    LIME: 16711935,
    LIMEGREEN: 852308735,
    LINEN: 4210091775,
    MAGENTA: 4278255615,
    MAROON: 2147483903,
    MEDIUMAQUAMARINE: 1724754687,
    MEDIUMBLUE: 52735,
    MEDIUMORCHID: 3126187007,
    MEDIUMPURPLE: 2473647103,
    MEDIUMSEAGREEN: 1018393087,
    MEDIUMSLATEBLUE: 2070474495,
    MEDIUMSPRINGGREEN: 16423679,
    MEDIUMTURQUOISE: 1221709055,
    MEDIUMVIOLETRED: 3340076543,
    MIDNIGHTBLUE: 421097727,
    MINTCREAM: 4127193855,
    MISTYROSE: 4293190143,
    MOCCASIN: 4293178879,
    NAVAJOWHITE: 4292783615,
    NAVY: 33023,
    OLDLACE: 4260751103,
    OLIVE: 2155872511,
    OLIVEDRAB: 1804477439,
    ORANGE: 4289003775,
    ORANGERED: 4282712319,
    ORCHID: 3664828159,
    PALEGOLDENROD: 4008225535,
    PALEGREEN: 2566625535,
    PALETURQUOISE: 2951671551,
    PALEVIOLETRED: 3681588223,
    PAPAYAWHIP: 4293907967,
    PEACHPUFF: 4292524543,
    PERU: 3448061951,
    PINK: 4290825215,
    PLUM: 3718307327,
    POWDERBLUE: 2967529215,
    PURPLE: 2147516671,
    REBECCAPURPLE: 1714657791,
    RED: 4278190335,
    ROSYBROWN: 3163525119,
    ROYALBLUE: 1097458175,
    SADDLEBROWN: 2336560127,
    SALMON: 4202722047,
    SANDYBROWN: 4104413439,
    SEAGREEN: 780883967,
    SEASHELL: 4294307583,
    SIENNA: 2689740287,
    SILVER: 3233857791,
    SKYBLUE: 2278484991,
    SLATEBLUE: 1784335871,
    SLATEGRAY: 1887473919,
    SLATEGREY: 1887473919,
    SNOW: 4294638335,
    SPRINGGREEN: 16744447,
    STEELBLUE: 1182971135,
    TAN: 3535047935,
    TEAL: 8421631,
    THISTLE: 3636451583,
    TOMATO: 4284696575,
    TRANSPARENT: 0,
    TURQUOISE: 1088475391,
    VIOLET: 4001558271,
    WHEAT: 4125012991,
    WHITE: 4294967295,
    WHITESMOKE: 4126537215,
    YELLOW: 4294902015,
    YELLOWGREEN: 2597139199
}
  , qy = {
    name: "background-clip",
    initialValue: "border-box",
    prefix: !1,
    type: 1,
    parse: function(A, e) {
        return e.map(function(t) {
            if (fA(t))
                switch (t.value) {
                case "padding-box":
                    return 1;
                case "content-box":
                    return 2
                }
            return 0
        })
    }
}
  , A1 = {
    name: "background-color",
    initialValue: "transparent",
    prefix: !1,
    type: 3,
    format: "color"
}
  , ca = function(A, e) {
    var t = kt.parse(A, e[0])
      , r = e[1];
    return r && QA(r) ? {
        color: t,
        stop: r
    } : {
        color: t,
        stop: null
    }
}
  , rd = function(A, e) {
    var t = A[0]
      , r = A[A.length - 1];
    t.stop === null && (t.stop = TA),
    r.stop === null && (r.stop = vt);
    for (var n = [], i = 0, o = 0; o < A.length; o++) {
        var s = A[o].stop;
        if (s !== null) {
            var a = Z(s, e);
            a > i ? n.push(a) : n.push(i),
            i = a
        } else
            n.push(null)
    }
    for (var l = null, o = 0; o < n.length; o++) {
        var u = n[o];
        if (u === null)
            l === null && (l = o);
        else if (l !== null) {
            for (var c = o - l, f = n[l - 1], w = (u - f) / (c + 1), p = 1; p <= c; p++)
                n[l + p - 1] = w * p;
            l = null
        }
    }
    return A.map(function(g, v) {
        var d = g.color;
        return {
            color: d,
            stop: Math.max(Math.min(1, n[v] / e), 0)
        }
    })
}
  , e1 = function(A, e, t) {
    var r = e / 2
      , n = t / 2
      , i = Z(A[0], e) - r
      , o = n - Z(A[1], t);
    return (Math.atan2(o, i) + Math.PI * 2) % (Math.PI * 2)
}
  , t1 = function(A, e, t) {
    var r = typeof A == "number" ? A : e1(A, e, t)
      , n = Math.abs(e * Math.sin(r)) + Math.abs(t * Math.cos(r))
      , i = e / 2
      , o = t / 2
      , s = n / 2
      , a = Math.sin(r - Math.PI / 2) * s
      , l = Math.cos(r - Math.PI / 2) * s;
    return [n, i - l, i + l, o - a, o + a]
}
  , Ke = function(A, e) {
    return Math.sqrt(A * A + e * e)
}
  , nd = function(A, e, t, r, n) {
    var i = [[0, 0], [0, e], [A, 0], [A, e]];
    return i.reduce(function(o, s) {
        var a = s[0]
          , l = s[1]
          , u = Ke(t - a, r - l);
        return (n ? u < o.optimumDistance : u > o.optimumDistance) ? {
            optimumCorner: s,
            optimumDistance: u
        } : o
    }, {
        optimumDistance: n ? 1 / 0 : -1 / 0,
        optimumCorner: null
    }).optimumCorner
}
  , r1 = function(A, e, t, r, n) {
    var i = 0
      , o = 0;
    switch (A.size) {
    case 0:
        A.shape === 0 ? i = o = Math.min(Math.abs(e), Math.abs(e - r), Math.abs(t), Math.abs(t - n)) : A.shape === 1 && (i = Math.min(Math.abs(e), Math.abs(e - r)),
        o = Math.min(Math.abs(t), Math.abs(t - n)));
        break;
    case 2:
        if (A.shape === 0)
            i = o = Math.min(Ke(e, t), Ke(e, t - n), Ke(e - r, t), Ke(e - r, t - n));
        else if (A.shape === 1) {
            var s = Math.min(Math.abs(t), Math.abs(t - n)) / Math.min(Math.abs(e), Math.abs(e - r))
              , a = nd(r, n, e, t, !0)
              , l = a[0]
              , u = a[1];
            i = Ke(l - e, (u - t) / s),
            o = s * i
        }
        break;
    case 1:
        A.shape === 0 ? i = o = Math.max(Math.abs(e), Math.abs(e - r), Math.abs(t), Math.abs(t - n)) : A.shape === 1 && (i = Math.max(Math.abs(e), Math.abs(e - r)),
        o = Math.max(Math.abs(t), Math.abs(t - n)));
        break;
    case 3:
        if (A.shape === 0)
            i = o = Math.max(Ke(e, t), Ke(e, t - n), Ke(e - r, t), Ke(e - r, t - n));
        else if (A.shape === 1) {
            var s = Math.max(Math.abs(t), Math.abs(t - n)) / Math.max(Math.abs(e), Math.abs(e - r))
              , c = nd(r, n, e, t, !1)
              , l = c[0]
              , u = c[1];
            i = Ke(l - e, (u - t) / s),
            o = s * i
        }
        break
    }
    return Array.isArray(A.size) && (i = Z(A.size[0], r),
    o = A.size.length === 2 ? Z(A.size[1], n) : i),
    [i, o]
}
  , n1 = function(A, e) {
    var t = ye(180)
      , r = [];
    return Ye(e).forEach(function(n, i) {
        if (i === 0) {
            var o = n[0];
            if (o.type === 20 && o.value === "to") {
                t = Mh(n);
                return
            } else if (Oh(o)) {
                t = ua.parse(A, o);
                return
            }
        }
        var s = ca(A, n);
        r.push(s)
    }),
    {
        angle: t,
        stops: r,
        type: 1
    }
}
  , ao = function(A, e) {
    var t = ye(180)
      , r = [];
    return Ye(e).forEach(function(n, i) {
        if (i === 0) {
            var o = n[0];
            if (o.type === 20 && ["top", "left", "right", "bottom"].indexOf(o.value) !== -1) {
                t = Mh(n);
                return
            } else if (Oh(o)) {
                t = (ua.parse(A, o) + ye(270)) % ye(360);
                return
            }
        }
        var s = ca(A, n);
        r.push(s)
    }),
    {
        angle: t,
        stops: r,
        type: 1
    }
}
  , i1 = function(A, e) {
    var t = ye(180)
      , r = []
      , n = 1
      , i = 0
      , o = 3
      , s = [];
    return Ye(e).forEach(function(a, l) {
        var u = a[0];
        if (l === 0) {
            if (fA(u) && u.value === "linear") {
                n = 1;
                return
            } else if (fA(u) && u.value === "radial") {
                n = 2;
                return
            }
        }
        if (u.type === 18) {
            if (u.name === "from") {
                var c = kt.parse(A, u.values[0]);
                r.push({
                    stop: TA,
                    color: c
                })
            } else if (u.name === "to") {
                var c = kt.parse(A, u.values[0]);
                r.push({
                    stop: vt,
                    color: c
                })
            } else if (u.name === "color-stop") {
                var f = u.values.filter(la);
                if (f.length === 2) {
                    var c = kt.parse(A, f[1])
                      , w = f[0];
                    aa(w) && r.push({
                        stop: {
                            type: 16,
                            number: w.number * 100,
                            flags: w.flags
                        },
                        color: c
                    })
                }
            }
        }
    }),
    n === 1 ? {
        angle: (t + ye(180)) % ye(360),
        stops: r,
        type: n
    } : {
        size: o,
        shape: i,
        stops: r,
        position: s,
        type: n
    }
}
  , Rh = "closest-side"
  , bh = "farthest-side"
  , Nh = "closest-corner"
  , _h = "farthest-corner"
  , Ph = "circle"
  , Vh = "ellipse"
  , Gh = "cover"
  , Xh = "contain"
  , o1 = function(A, e) {
    var t = 0
      , r = 3
      , n = []
      , i = [];
    return Ye(e).forEach(function(o, s) {
        var a = !0;
        if (s === 0) {
            var l = !1;
            a = o.reduce(function(c, f) {
                if (l)
                    if (fA(f))
                        switch (f.value) {
                        case "center":
                            return i.push(Pc),
                            c;
                        case "top":
                        case "left":
                            return i.push(TA),
                            c;
                        case "right":
                        case "bottom":
                            return i.push(vt),
                            c
                        }
                    else
                        (QA(f) || Mt(f)) && i.push(f);
                else if (fA(f))
                    switch (f.value) {
                    case Ph:
                        return t = 0,
                        !1;
                    case Vh:
                        return t = 1,
                        !1;
                    case "at":
                        return l = !0,
                        !1;
                    case Rh:
                        return r = 0,
                        !1;
                    case Gh:
                    case bh:
                        return r = 1,
                        !1;
                    case Xh:
                    case Nh:
                        return r = 2,
                        !1;
                    case _h:
                        return r = 3,
                        !1
                    }
                else if (Mt(f) || QA(f))
                    return Array.isArray(r) || (r = []),
                    r.push(f),
                    !1;
                return c
            }, a)
        }
        if (a) {
            var u = ca(A, o);
            n.push(u)
        }
    }),
    {
        size: r,
        shape: t,
        stops: n,
        position: i,
        type: 2
    }
}
  , lo = function(A, e) {
    var t = 0
      , r = 3
      , n = []
      , i = [];
    return Ye(e).forEach(function(o, s) {
        var a = !0;
        if (s === 0 ? a = o.reduce(function(u, c) {
            if (fA(c))
                switch (c.value) {
                case "center":
                    return i.push(Pc),
                    !1;
                case "top":
                case "left":
                    return i.push(TA),
                    !1;
                case "right":
                case "bottom":
                    return i.push(vt),
                    !1
                }
            else if (QA(c) || Mt(c))
                return i.push(c),
                !1;
            return u
        }, a) : s === 1 && (a = o.reduce(function(u, c) {
            if (fA(c))
                switch (c.value) {
                case Ph:
                    return t = 0,
                    !1;
                case Vh:
                    return t = 1,
                    !1;
                case Xh:
                case Rh:
                    return r = 0,
                    !1;
                case bh:
                    return r = 1,
                    !1;
                case Nh:
                    return r = 2,
                    !1;
                case Gh:
                case _h:
                    return r = 3,
                    !1
                }
            else if (Mt(c) || QA(c))
                return Array.isArray(r) || (r = []),
                r.push(c),
                !1;
            return u
        }, a)),
        a) {
            var l = ca(A, o);
            n.push(l)
        }
    }),
    {
        size: r,
        shape: t,
        stops: n,
        position: i,
        type: 2
    }
}
  , s1 = function(A) {
    return A.type === 1
}
  , a1 = function(A) {
    return A.type === 2
}
  , Vc = {
    name: "image",
    parse: function(A, e) {
        if (e.type === 22) {
            var t = {
                url: e.value,
                type: 0
            };
            return A.cache.addImage(e.value),
            t
        }
        if (e.type === 18) {
            var r = zh[e.name];
            if (typeof r > "u")
                throw new Error('Attempting to parse an unsupported image function "' + e.name + '"');
            return r(A, e.values)
        }
        throw new Error("Unsupported image type " + e.type)
    }
};
function l1(A) {
    return !(A.type === 20 && A.value === "none") && (A.type !== 18 || !!zh[A.name])
}
var zh = {
    "linear-gradient": n1,
    "-moz-linear-gradient": ao,
    "-ms-linear-gradient": ao,
    "-o-linear-gradient": ao,
    "-webkit-linear-gradient": ao,
    "radial-gradient": o1,
    "-moz-radial-gradient": lo,
    "-ms-radial-gradient": lo,
    "-o-radial-gradient": lo,
    "-webkit-radial-gradient": lo,
    "-webkit-gradient": i1
}, u1 = {
    name: "background-image",
    initialValue: "none",
    type: 1,
    prefix: !1,
    parse: function(A, e) {
        if (e.length === 0)
            return [];
        var t = e[0];
        return t.type === 20 && t.value === "none" ? [] : e.filter(function(r) {
            return la(r) && l1(r)
        }).map(function(r) {
            return Vc.parse(A, r)
        })
    }
}, c1 = {
    name: "background-origin",
    initialValue: "border-box",
    prefix: !1,
    type: 1,
    parse: function(A, e) {
        return e.map(function(t) {
            if (fA(t))
                switch (t.value) {
                case "padding-box":
                    return 1;
                case "content-box":
                    return 2
                }
            return 0
        })
    }
}, f1 = {
    name: "background-position",
    initialValue: "0% 0%",
    type: 1,
    prefix: !1,
    parse: function(A, e) {
        return Ye(e).map(function(t) {
            return t.filter(QA)
        }).map(Lh)
    }
}, B1 = {
    name: "background-repeat",
    initialValue: "repeat",
    prefix: !1,
    type: 1,
    parse: function(A, e) {
        return Ye(e).map(function(t) {
            return t.filter(fA).map(function(r) {
                return r.value
            }).join(" ")
        }).map(d1)
    }
}, d1 = function(A) {
    switch (A) {
    case "no-repeat":
        return 1;
    case "repeat-x":
    case "repeat no-repeat":
        return 2;
    case "repeat-y":
    case "no-repeat repeat":
        return 3;
    case "repeat":
    default:
        return 0
    }
}, Wr;
(function(A) {
    A.AUTO = "auto",
    A.CONTAIN = "contain",
    A.COVER = "cover"
}
)(Wr || (Wr = {}));
var g1 = {
    name: "background-size",
    initialValue: "0",
    prefix: !1,
    type: 1,
    parse: function(A, e) {
        return Ye(e).map(function(t) {
            return t.filter(p1)
        })
    }
}, p1 = function(A) {
    return fA(A) || QA(A)
}, fa = function(A) {
    return {
        name: "border-" + A + "-color",
        initialValue: "transparent",
        prefix: !1,
        type: 3,
        format: "color"
    }
}, h1 = fa("top"), w1 = fa("right"), Q1 = fa("bottom"), C1 = fa("left"), Ba = function(A) {
    return {
        name: "border-radius-" + A,
        initialValue: "0 0",
        prefix: !1,
        type: 1,
        parse: function(e, t) {
            return Lh(t.filter(QA))
        }
    }
}, U1 = Ba("top-left"), F1 = Ba("top-right"), m1 = Ba("bottom-right"), v1 = Ba("bottom-left"), da = function(A) {
    return {
        name: "border-" + A + "-style",
        initialValue: "solid",
        prefix: !1,
        type: 2,
        parse: function(e, t) {
            switch (t) {
            case "none":
                return 0;
            case "dashed":
                return 2;
            case "dotted":
                return 3;
            case "double":
                return 4
            }
            return 1
        }
    }
}, y1 = da("top"), E1 = da("right"), H1 = da("bottom"), I1 = da("left"), ga = function(A) {
    return {
        name: "border-" + A + "-width",
        initialValue: "0",
        type: 0,
        prefix: !1,
        parse: function(e, t) {
            return Ei(t) ? t.number : 0
        }
    }
}, x1 = ga("top"), S1 = ga("right"), L1 = ga("bottom"), K1 = ga("left"), T1 = {
    name: "color",
    initialValue: "transparent",
    prefix: !1,
    type: 3,
    format: "color"
}, k1 = {
    name: "direction",
    initialValue: "ltr",
    prefix: !1,
    type: 2,
    parse: function(A, e) {
        switch (e) {
        case "rtl":
            return 1;
        case "ltr":
        default:
            return 0
        }
    }
}, D1 = {
    name: "display",
    initialValue: "inline-block",
    prefix: !1,
    type: 1,
    parse: function(A, e) {
        return e.filter(fA).reduce(function(t, r) {
            return t | O1(r.value)
        }, 0)
    }
}, O1 = function(A) {
    switch (A) {
    case "block":
    case "-webkit-box":
        return 2;
    case "inline":
        return 4;
    case "run-in":
        return 8;
    case "flow":
        return 16;
    case "flow-root":
        return 32;
    case "table":
        return 64;
    case "flex":
    case "-webkit-flex":
        return 128;
    case "grid":
    case "-ms-grid":
        return 256;
    case "ruby":
        return 512;
    case "subgrid":
        return 1024;
    case "list-item":
        return 2048;
    case "table-row-group":
        return 4096;
    case "table-header-group":
        return 8192;
    case "table-footer-group":
        return 16384;
    case "table-row":
        return 32768;
    case "table-cell":
        return 65536;
    case "table-column-group":
        return 131072;
    case "table-column":
        return 262144;
    case "table-caption":
        return 524288;
    case "ruby-base":
        return 1048576;
    case "ruby-text":
        return 2097152;
    case "ruby-base-container":
        return 4194304;
    case "ruby-text-container":
        return 8388608;
    case "contents":
        return 16777216;
    case "inline-block":
        return 33554432;
    case "inline-list-item":
        return 67108864;
    case "inline-table":
        return 134217728;
    case "inline-flex":
        return 268435456;
    case "inline-grid":
        return 536870912
    }
    return 0
}, M1 = {
    name: "float",
    initialValue: "none",
    prefix: !1,
    type: 2,
    parse: function(A, e) {
        switch (e) {
        case "left":
            return 1;
        case "right":
            return 2;
        case "inline-start":
            return 3;
        case "inline-end":
            return 4
        }
        return 0
    }
}, R1 = {
    name: "letter-spacing",
    initialValue: "0",
    prefix: !1,
    type: 0,
    parse: function(A, e) {
        return e.type === 20 && e.value === "normal" ? 0 : e.type === 17 || e.type === 15 ? e.number : 0
    }
}, Bs;
(function(A) {
    A.NORMAL = "normal",
    A.STRICT = "strict"
}
)(Bs || (Bs = {}));
var b1 = {
    name: "line-break",
    initialValue: "normal",
    prefix: !1,
    type: 2,
    parse: function(A, e) {
        switch (e) {
        case "strict":
            return Bs.STRICT;
        case "normal":
        default:
            return Bs.NORMAL
        }
    }
}, N1 = {
    name: "line-height",
    initialValue: "normal",
    prefix: !1,
    type: 4
}, id = function(A, e) {
    return fA(A) && A.value === "normal" ? 1.2 * e : A.type === 17 ? e * A.number : QA(A) ? Z(A, e) : e
}, _1 = {
    name: "list-style-image",
    initialValue: "none",
    type: 0,
    prefix: !1,
    parse: function(A, e) {
        return e.type === 20 && e.value === "none" ? null : Vc.parse(A, e)
    }
}, P1 = {
    name: "list-style-position",
    initialValue: "outside",
    prefix: !1,
    type: 2,
    parse: function(A, e) {
        switch (e) {
        case "inside":
            return 0;
        case "outside":
        default:
            return 1
        }
    }
}, V1 = {
    name: "list-style-type",
    initialValue: "none",
    prefix: !1,
    type: 2,
    parse: function(A, e) {
        switch (e) {
        case "disc":
            return 0;
        case "circle":
            return 1;
        case "square":
            return 2;
        case "decimal":
            return 3;
        case "cjk-decimal":
            return 4;
        case "decimal-leading-zero":
            return 5;
        case "lower-roman":
            return 6;
        case "upper-roman":
            return 7;
        case "lower-greek":
            return 8;
        case "lower-alpha":
            return 9;
        case "upper-alpha":
            return 10;
        case "arabic-indic":
            return 11;
        case "armenian":
            return 12;
        case "bengali":
            return 13;
        case "cambodian":
            return 14;
        case "cjk-earthly-branch":
            return 15;
        case "cjk-heavenly-stem":
            return 16;
        case "cjk-ideographic":
            return 17;
        case "devanagari":
            return 18;
        case "ethiopic-numeric":
            return 19;
        case "georgian":
            return 20;
        case "gujarati":
            return 21;
        case "gurmukhi":
            return 22;
        case "hebrew":
            return 22;
        case "hiragana":
            return 23;
        case "hiragana-iroha":
            return 24;
        case "japanese-formal":
            return 25;
        case "japanese-informal":
            return 26;
        case "kannada":
            return 27;
        case "katakana":
            return 28;
        case "katakana-iroha":
            return 29;
        case "khmer":
            return 30;
        case "korean-hangul-formal":
            return 31;
        case "korean-hanja-formal":
            return 32;
        case "korean-hanja-informal":
            return 33;
        case "lao":
            return 34;
        case "lower-armenian":
            return 35;
        case "malayalam":
            return 36;
        case "mongolian":
            return 37;
        case "myanmar":
            return 38;
        case "oriya":
            return 39;
        case "persian":
            return 40;
        case "simp-chinese-formal":
            return 41;
        case "simp-chinese-informal":
            return 42;
        case "tamil":
            return 43;
        case "telugu":
            return 44;
        case "thai":
            return 45;
        case "tibetan":
            return 46;
        case "trad-chinese-formal":
            return 47;
        case "trad-chinese-informal":
            return 48;
        case "upper-armenian":
            return 49;
        case "disclosure-open":
            return 50;
        case "disclosure-closed":
            return 51;
        case "none":
        default:
            return -1
        }
    }
}, pa = function(A) {
    return {
        name: "margin-" + A,
        initialValue: "0",
        prefix: !1,
        type: 4
    }
}, G1 = pa("top"), X1 = pa("right"), z1 = pa("bottom"), W1 = pa("left"), J1 = {
    name: "overflow",
    initialValue: "visible",
    prefix: !1,
    type: 1,
    parse: function(A, e) {
        return e.filter(fA).map(function(t) {
            switch (t.value) {
            case "hidden":
                return 1;
            case "scroll":
                return 2;
            case "clip":
                return 3;
            case "auto":
                return 4;
            case "visible":
            default:
                return 0
            }
        })
    }
}, $1 = {
    name: "overflow-wrap",
    initialValue: "normal",
    prefix: !1,
    type: 2,
    parse: function(A, e) {
        switch (e) {
        case "break-word":
            return "break-word";
        case "normal":
        default:
            return "normal"
        }
    }
}, ha = function(A) {
    return {
        name: "padding-" + A,
        initialValue: "0",
        prefix: !1,
        type: 3,
        format: "length-percentage"
    }
}, Y1 = ha("top"), j1 = ha("right"), Z1 = ha("bottom"), q1 = ha("left"), AE = {
    name: "text-align",
    initialValue: "left",
    prefix: !1,
    type: 2,
    parse: function(A, e) {
        switch (e) {
        case "right":
            return 2;
        case "center":
        case "justify":
            return 1;
        case "left":
        default:
            return 0
        }
    }
}, eE = {
    name: "position",
    initialValue: "static",
    prefix: !1,
    type: 2,
    parse: function(A, e) {
        switch (e) {
        case "relative":
            return 1;
        case "absolute":
            return 2;
        case "fixed":
            return 3;
        case "sticky":
            return 4
        }
        return 0
    }
}, tE = {
    name: "text-shadow",
    initialValue: "none",
    type: 1,
    prefix: !1,
    parse: function(A, e) {
        return e.length === 1 && vu(e[0], "none") ? [] : Ye(e).map(function(t) {
            for (var r = {
                color: pi.TRANSPARENT,
                offsetX: TA,
                offsetY: TA,
                blur: TA
            }, n = 0, i = 0; i < t.length; i++) {
                var o = t[i];
                Mt(o) ? (n === 0 ? r.offsetX = o : n === 1 ? r.offsetY = o : r.blur = o,
                n++) : r.color = kt.parse(A, o)
            }
            return r
        })
    }
}, rE = {
    name: "text-transform",
    initialValue: "none",
    prefix: !1,
    type: 2,
    parse: function(A, e) {
        switch (e) {
        case "uppercase":
            return 2;
        case "lowercase":
            return 1;
        case "capitalize":
            return 3
        }
        return 0
    }
}, nE = {
    name: "transform",
    initialValue: "none",
    prefix: !0,
    type: 0,
    parse: function(A, e) {
        if (e.type === 20 && e.value === "none")
            return null;
        if (e.type === 18) {
            var t = sE[e.name];
            if (typeof t > "u")
                throw new Error('Attempting to parse an unsupported transform function "' + e.name + '"');
            return t(e.values)
        }
        return null
    }
}, iE = function(A) {
    var e = A.filter(function(t) {
        return t.type === 17
    }).map(function(t) {
        return t.number
    });
    return e.length === 6 ? e : null
}, oE = function(A) {
    var e = A.filter(function(a) {
        return a.type === 17
    }).map(function(a) {
        return a.number
    })
      , t = e[0]
      , r = e[1];
    e[2],
    e[3];
    var n = e[4]
      , i = e[5];
    e[6],
    e[7],
    e[8],
    e[9],
    e[10],
    e[11];
    var o = e[12]
      , s = e[13];
    return e[14],
    e[15],
    e.length === 16 ? [t, r, n, i, o, s] : null
}, sE = {
    matrix: iE,
    matrix3d: oE
}, od = {
    type: 16,
    number: 50,
    flags: yi
}, aE = [od, od], lE = {
    name: "transform-origin",
    initialValue: "50% 50%",
    prefix: !0,
    type: 1,
    parse: function(A, e) {
        var t = e.filter(QA);
        return t.length !== 2 ? aE : [t[0], t[1]]
    }
}, uE = {
    name: "visible",
    initialValue: "none",
    prefix: !1,
    type: 2,
    parse: function(A, e) {
        switch (e) {
        case "hidden":
            return 1;
        case "collapse":
            return 2;
        case "visible":
        default:
            return 0
        }
    }
}, Xn;
(function(A) {
    A.NORMAL = "normal",
    A.BREAK_ALL = "break-all",
    A.KEEP_ALL = "keep-all"
}
)(Xn || (Xn = {}));
var cE = {
    name: "word-break",
    initialValue: "normal",
    prefix: !1,
    type: 2,
    parse: function(A, e) {
        switch (e) {
        case "break-all":
            return Xn.BREAK_ALL;
        case "keep-all":
            return Xn.KEEP_ALL;
        case "normal":
        default:
            return Xn.NORMAL
        }
    }
}
  , fE = {
    name: "z-index",
    initialValue: "auto",
    prefix: !1,
    type: 0,
    parse: function(A, e) {
        if (e.type === 20)
            return {
                auto: !0,
                order: 0
            };
        if (aa(e))
            return {
                auto: !1,
                order: e.number
            };
        throw new Error("Invalid z-index number parsed")
    }
}
  , Wh = {
    name: "time",
    parse: function(A, e) {
        if (e.type === 15)
            switch (e.unit.toLowerCase()) {
            case "s":
                return 1e3 * e.number;
            case "ms":
                return e.number
            }
        throw new Error("Unsupported time type")
    }
}
  , BE = {
    name: "opacity",
    initialValue: "1",
    type: 0,
    prefix: !1,
    parse: function(A, e) {
        return aa(e) ? e.number : 1
    }
}
  , dE = {
    name: "text-decoration-color",
    initialValue: "transparent",
    prefix: !1,
    type: 3,
    format: "color"
}
  , gE = {
    name: "text-decoration-line",
    initialValue: "none",
    prefix: !1,
    type: 1,
    parse: function(A, e) {
        return e.filter(fA).map(function(t) {
            switch (t.value) {
            case "underline":
                return 1;
            case "overline":
                return 2;
            case "line-through":
                return 3;
            case "none":
                return 4
            }
            return 0
        }).filter(function(t) {
            return t !== 0
        })
    }
}
  , pE = {
    name: "font-family",
    initialValue: "",
    prefix: !1,
    type: 1,
    parse: function(A, e) {
        var t = []
          , r = [];
        return e.forEach(function(n) {
            switch (n.type) {
            case 20:
            case 0:
                t.push(n.value);
                break;
            case 17:
                t.push(n.number.toString());
                break;
            case 4:
                r.push(t.join(" ")),
                t.length = 0;
                break
            }
        }),
        t.length && r.push(t.join(" ")),
        r.map(function(n) {
            return n.indexOf(" ") === -1 ? n : "'" + n + "'"
        })
    }
}
  , hE = {
    name: "font-size",
    initialValue: "0",
    prefix: !1,
    type: 3,
    format: "length"
}
  , wE = {
    name: "font-weight",
    initialValue: "normal",
    type: 0,
    prefix: !1,
    parse: function(A, e) {
        if (aa(e))
            return e.number;
        if (fA(e))
            switch (e.value) {
            case "bold":
                return 700;
            case "normal":
            default:
                return 400
            }
        return 400
    }
}
  , QE = {
    name: "font-variant",
    initialValue: "none",
    type: 1,
    prefix: !1,
    parse: function(A, e) {
        return e.filter(fA).map(function(t) {
            return t.value
        })
    }
}
  , CE = {
    name: "font-style",
    initialValue: "normal",
    prefix: !1,
    type: 2,
    parse: function(A, e) {
        switch (e) {
        case "oblique":
            return "oblique";
        case "italic":
            return "italic";
        case "normal":
        default:
            return "normal"
        }
    }
}
  , vA = function(A, e) {
    return (A & e) !== 0
}
  , UE = {
    name: "duration",
    initialValue: "0s",
    prefix: !1,
    type: 1,
    parse: function(A, e) {
        return e.filter(Ei).map(function(t) {
            return Wh.parse(A, t)
        })
    }
}
  , FE = {
    name: "box-shadow",
    initialValue: "none",
    type: 1,
    prefix: !1,
    parse: function(A, e) {
        return e.length === 1 && vu(e[0], "none") ? [] : Ye(e).map(function(t) {
            for (var r = {
                color: 255,
                offsetX: TA,
                offsetY: TA,
                blur: TA,
                spread: TA,
                inset: !1
            }, n = 0, i = 0; i < t.length; i++) {
                var o = t[i];
                vu(o, "inset") ? r.inset = !0 : Mt(o) ? (n === 0 ? r.offsetX = o : n === 1 ? r.offsetY = o : n === 2 ? r.blur = o : r.spread = o,
                n++) : r.color = kt.parse(A, o)
            }
            return r
        })
    }
}
  , mE = {
    name: "paint-order",
    initialValue: "normal",
    prefix: !1,
    type: 1,
    parse: function(A, e) {
        var t = [0, 1, 2]
          , r = [];
        return e.filter(fA).forEach(function(n) {
            switch (n.value) {
            case "stroke":
                r.push(1);
                break;
            case "fill":
                r.push(0);
                break;
            case "markers":
                r.push(2);
                break
            }
        }),
        t.forEach(function(n) {
            r.indexOf(n) === -1 && r.push(n)
        }),
        r
    }
}
  , vE = {
    name: "-webkit-text-stroke-color",
    initialValue: "currentcolor",
    prefix: !1,
    type: 3,
    format: "color"
}
  , yE = {
    name: "-webkit-text-stroke-width",
    initialValue: "0",
    type: 0,
    prefix: !1,
    parse: function(A, e) {
        return Ei(e) ? e.number : 0
    }
}
  , EE = function() {
    function A(e, t) {
        var r, n;
        this.animationDuration = K(e, UE, t.animationDuration),
        this.backgroundClip = K(e, qy, t.backgroundClip),
        this.backgroundColor = K(e, A1, t.backgroundColor),
        this.backgroundImage = K(e, u1, t.backgroundImage),
        this.backgroundOrigin = K(e, c1, t.backgroundOrigin),
        this.backgroundPosition = K(e, f1, t.backgroundPosition),
        this.backgroundRepeat = K(e, B1, t.backgroundRepeat),
        this.backgroundSize = K(e, g1, t.backgroundSize),
        this.borderTopColor = K(e, h1, t.borderTopColor),
        this.borderRightColor = K(e, w1, t.borderRightColor),
        this.borderBottomColor = K(e, Q1, t.borderBottomColor),
        this.borderLeftColor = K(e, C1, t.borderLeftColor),
        this.borderTopLeftRadius = K(e, U1, t.borderTopLeftRadius),
        this.borderTopRightRadius = K(e, F1, t.borderTopRightRadius),
        this.borderBottomRightRadius = K(e, m1, t.borderBottomRightRadius),
        this.borderBottomLeftRadius = K(e, v1, t.borderBottomLeftRadius),
        this.borderTopStyle = K(e, y1, t.borderTopStyle),
        this.borderRightStyle = K(e, E1, t.borderRightStyle),
        this.borderBottomStyle = K(e, H1, t.borderBottomStyle),
        this.borderLeftStyle = K(e, I1, t.borderLeftStyle),
        this.borderTopWidth = K(e, x1, t.borderTopWidth),
        this.borderRightWidth = K(e, S1, t.borderRightWidth),
        this.borderBottomWidth = K(e, L1, t.borderBottomWidth),
        this.borderLeftWidth = K(e, K1, t.borderLeftWidth),
        this.boxShadow = K(e, FE, t.boxShadow),
        this.color = K(e, T1, t.color),
        this.direction = K(e, k1, t.direction),
        this.display = K(e, D1, t.display),
        this.float = K(e, M1, t.cssFloat),
        this.fontFamily = K(e, pE, t.fontFamily),
        this.fontSize = K(e, hE, t.fontSize),
        this.fontStyle = K(e, CE, t.fontStyle),
        this.fontVariant = K(e, QE, t.fontVariant),
        this.fontWeight = K(e, wE, t.fontWeight),
        this.letterSpacing = K(e, R1, t.letterSpacing),
        this.lineBreak = K(e, b1, t.lineBreak),
        this.lineHeight = K(e, N1, t.lineHeight),
        this.listStyleImage = K(e, _1, t.listStyleImage),
        this.listStylePosition = K(e, P1, t.listStylePosition),
        this.listStyleType = K(e, V1, t.listStyleType),
        this.marginTop = K(e, G1, t.marginTop),
        this.marginRight = K(e, X1, t.marginRight),
        this.marginBottom = K(e, z1, t.marginBottom),
        this.marginLeft = K(e, W1, t.marginLeft),
        this.opacity = K(e, BE, t.opacity);
        var i = K(e, J1, t.overflow);
        this.overflowX = i[0],
        this.overflowY = i[i.length > 1 ? 1 : 0],
        this.overflowWrap = K(e, $1, t.overflowWrap),
        this.paddingTop = K(e, Y1, t.paddingTop),
        this.paddingRight = K(e, j1, t.paddingRight),
        this.paddingBottom = K(e, Z1, t.paddingBottom),
        this.paddingLeft = K(e, q1, t.paddingLeft),
        this.paintOrder = K(e, mE, t.paintOrder),
        this.position = K(e, eE, t.position),
        this.textAlign = K(e, AE, t.textAlign),
        this.textDecorationColor = K(e, dE, (r = t.textDecorationColor) !== null && r !== void 0 ? r : t.color),
        this.textDecorationLine = K(e, gE, (n = t.textDecorationLine) !== null && n !== void 0 ? n : t.textDecoration),
        this.textShadow = K(e, tE, t.textShadow),
        this.textTransform = K(e, rE, t.textTransform),
        this.transform = K(e, nE, t.transform),
        this.transformOrigin = K(e, lE, t.transformOrigin),
        this.visibility = K(e, uE, t.visibility),
        this.webkitTextStrokeColor = K(e, vE, t.webkitTextStrokeColor),
        this.webkitTextStrokeWidth = K(e, yE, t.webkitTextStrokeWidth),
        this.wordBreak = K(e, cE, t.wordBreak),
        this.zIndex = K(e, fE, t.zIndex)
    }
    return A.prototype.isVisible = function() {
        return this.display > 0 && this.opacity > 0 && this.visibility === 0
    }
    ,
    A.prototype.isTransparent = function() {
        return zr(this.backgroundColor)
    }
    ,
    A.prototype.isTransformed = function() {
        return this.transform !== null
    }
    ,
    A.prototype.isPositioned = function() {
        return this.position !== 0
    }
    ,
    A.prototype.isPositionedWithZIndex = function() {
        return this.isPositioned() && !this.zIndex.auto
    }
    ,
    A.prototype.isFloating = function() {
        return this.float !== 0
    }
    ,
    A.prototype.isInlineLevel = function() {
        return vA(this.display, 4) || vA(this.display, 33554432) || vA(this.display, 268435456) || vA(this.display, 536870912) || vA(this.display, 67108864) || vA(this.display, 134217728)
    }
    ,
    A
}()
  , K = function(A, e, t) {
    var r = new xh
      , n = t !== null && typeof t < "u" ? t.toString() : e.initialValue;
    r.write(n);
    var i = new Sh(r.read());
    switch (e.type) {
    case 2:
        var o = i.parseComponentValue();
        return e.parse(A, fA(o) ? o.value : e.initialValue);
    case 0:
        return e.parse(A, i.parseComponentValue());
    case 1:
        return e.parse(A, i.parseComponentValues());
    case 4:
        return i.parseComponentValue();
    case 3:
        switch (e.format) {
        case "angle":
            return ua.parse(A, i.parseComponentValue());
        case "color":
            return kt.parse(A, i.parseComponentValue());
        case "image":
            return Vc.parse(A, i.parseComponentValue());
        case "length":
            var s = i.parseComponentValue();
            return Mt(s) ? s : TA;
        case "length-percentage":
            var a = i.parseComponentValue();
            return QA(a) ? a : TA;
        case "time":
            return Wh.parse(A, i.parseComponentValue())
        }
        break
    }
}
  , HE = "data-html2canvas-debug"
  , IE = function(A) {
    var e = A.getAttribute(HE);
    switch (e) {
    case "all":
        return 1;
    case "clone":
        return 2;
    case "parse":
        return 3;
    case "render":
        return 4;
    default:
        return 0
    }
}
  , sd = function(A, e) {
    var t = IE(A);
    return t === 1 || e === t
}
  , je = function() {
    function A(e, t) {
        if (this.context = e,
        this.textNodes = [],
        this.elements = [],
        this.flags = 0,
        sd(t, 3))
            debugger ;this.styles = new EE(e,window.getComputedStyle(t, null)),
        IH(t) && (this.styles.animationDuration.some(function(r) {
            return r > 0
        }) && (t.style.animationDuration = "0s"),
        this.styles.transform !== null && (t.style.transform = "none")),
        this.bounds = Nc(this.context, t),
        sd(t, 4) && (this.flags |= 16)
    }
    return A
}()
  , xE = "AAAAAAAAAAAAEA4AGBkAAFAaAAACAAAAAAAIABAAGAAwADgACAAQAAgAEAAIABAACAAQAAgAEAAIABAACAAQAAgAEAAIABAAQABIAEQATAAIABAACAAQAAgAEAAIABAAVABcAAgAEAAIABAACAAQAGAAaABwAHgAgACIAI4AlgAIABAAmwCjAKgAsAC2AL4AvQDFAMoA0gBPAVYBWgEIAAgACACMANoAYgFkAWwBdAF8AX0BhQGNAZUBlgGeAaMBlQGWAasBswF8AbsBwwF0AcsBYwHTAQgA2wG/AOMBdAF8AekB8QF0AfkB+wHiAHQBfAEIAAMC5gQIAAsCEgIIAAgAFgIeAggAIgIpAggAMQI5AkACygEIAAgASAJQAlgCYAIIAAgACAAKBQoFCgUTBRMFGQUrBSsFCAAIAAgACAAIAAgACAAIAAgACABdAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABoAmgCrwGvAQgAbgJ2AggAHgEIAAgACADnAXsCCAAIAAgAgwIIAAgACAAIAAgACACKAggAkQKZAggAPADJAAgAoQKkAqwCsgK6AsICCADJAggA0AIIAAgACAAIANYC3gIIAAgACAAIAAgACABAAOYCCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAkASoB+QIEAAgACAA8AEMCCABCBQgACABJBVAFCAAIAAgACAAIAAgACAAIAAgACABTBVoFCAAIAFoFCABfBWUFCAAIAAgACAAIAAgAbQUIAAgACAAIAAgACABzBXsFfQWFBYoFigWKBZEFigWKBYoFmAWfBaYFrgWxBbkFCAAIAAgACAAIAAgACAAIAAgACAAIAMEFCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAMgFCADQBQgACAAIAAgACAAIAAgACAAIAAgACAAIAO4CCAAIAAgAiQAIAAgACABAAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAD0AggACAD8AggACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIANYFCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAMDvwAIAAgAJAIIAAgACAAIAAgACAAIAAgACwMTAwgACAB9BOsEGwMjAwgAKwMyAwsFYgE3A/MEPwMIAEUDTQNRAwgAWQOsAGEDCAAIAAgACAAIAAgACABpAzQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFIQUoBSwFCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABtAwgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABMAEwACAAIAAgACAAIABgACAAIAAgACAC/AAgACAAyAQgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACACAAIAAwAAgACAAIAAgACAAIAAgACAAIAAAARABIAAgACAAIABQASAAIAAgAIABwAEAAjgCIABsAqAC2AL0AigDQAtwC+IJIQqVAZUBWQqVAZUBlQGVAZUBlQGrC5UBlQGVAZUBlQGVAZUBlQGVAXsKlQGVAbAK6wsrDGUMpQzlDJUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAfAKAAuZA64AtwCJALoC6ADwAAgAuACgA/oEpgO6AqsD+AAIAAgAswMIAAgACAAIAIkAuwP5AfsBwwPLAwgACAAIAAgACADRA9kDCAAIAOED6QMIAAgACAAIAAgACADuA/YDCAAIAP4DyQAIAAgABgQIAAgAXQAOBAgACAAIAAgACAAIABMECAAIAAgACAAIAAgACAD8AAQBCAAIAAgAGgQiBCoECAExBAgAEAEIAAgACAAIAAgACAAIAAgACAAIAAgACAA4BAgACABABEYECAAIAAgATAQYAQgAVAQIAAgACAAIAAgACAAIAAgACAAIAFoECAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAOQEIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAB+BAcACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAEABhgSMBAgACAAIAAgAlAQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAwAEAAQABAADAAMAAwADAAQABAAEAAQABAAEAAQABHATAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAdQMIAAgACAAIAAgACAAIAMkACAAIAAgAfQMIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACACFA4kDCAAIAAgACAAIAOcBCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAIcDCAAIAAgACAAIAAgACAAIAAgACAAIAJEDCAAIAAgACADFAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABgBAgAZgQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAbAQCBXIECAAIAHkECAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABAAJwEQACjBKoEsgQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAC6BMIECAAIAAgACAAIAAgACABmBAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAxwQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAGYECAAIAAgAzgQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAigWKBYoFigWKBYoFigWKBd0FXwUIAOIF6gXxBYoF3gT5BQAGCAaKBYoFigWKBYoFigWKBYoFigWKBYoFigXWBIoFigWKBYoFigWKBYoFigWKBYsFEAaKBYoFigWKBYoFigWKBRQGCACKBYoFigWKBQgACAAIANEECAAIABgGigUgBggAJgYIAC4GMwaKBYoF0wQ3Bj4GigWKBYoFigWKBYoFigWKBYoFigWKBYoFigUIAAgACAAIAAgACAAIAAgAigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWLBf///////wQABAAEAAQABAAEAAQABAAEAAQAAwAEAAQAAgAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAQADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAUAAAAFAAUAAAAFAAUAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUAAQAAAAUABQAFAAUABQAFAAAAAAAFAAUAAAAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAFAAUAAQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABwAFAAUABQAFAAAABwAHAAcAAAAHAAcABwAFAAEAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAcABwAFAAUAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAQABAAAAAAAAAAAAAAAFAAUABQAFAAAABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAcABwAHAAcAAAAHAAcAAAAAAAUABQAHAAUAAQAHAAEABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABwABAAUABQAFAAUAAAAAAAAAAAAAAAEAAQABAAEAAQABAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABwAFAAUAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUAAQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABQANAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAABQAHAAUABQAFAAAAAAAAAAcABQAFAAUABQAFAAQABAAEAAQABAAEAAQABAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUAAAAFAAUABQAFAAUAAAAFAAUABQAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAAAAAAAAAAAAUABQAFAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAUAAAAHAAcABwAFAAUABQAFAAUABQAFAAUABwAHAAcABwAFAAcABwAAAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAUABwAHAAUABQAFAAUAAAAAAAcABwAAAAAABwAHAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAABQAFAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAABwAHAAcABQAFAAAAAAAAAAAABQAFAAAAAAAFAAUABQAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAFAAUABQAFAAUAAAAFAAUABwAAAAcABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAFAAUABwAFAAUABQAFAAAAAAAHAAcAAAAAAAcABwAFAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAcABwAAAAAAAAAHAAcABwAAAAcABwAHAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAABQAHAAcABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAHAAcABwAAAAUABQAFAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAcABQAHAAcABQAHAAcAAAAFAAcABwAAAAcABwAFAAUAAAAAAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAUABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAFAAcABwAFAAUABQAAAAUAAAAHAAcABwAHAAcABwAHAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAHAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAABwAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAUAAAAFAAAAAAAAAAAABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABwAFAAUABQAFAAUAAAAFAAUAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABwAFAAUABQAFAAUABQAAAAUABQAHAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABQAFAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAcABQAFAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAHAAUABQAFAAUABQAFAAUABwAHAAcABwAHAAcABwAHAAUABwAHAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABwAHAAcABwAFAAUABwAHAAcAAAAAAAAAAAAHAAcABQAHAAcABwAHAAcABwAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAcABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAHAAUABQAFAAUABQAFAAUAAAAFAAAABQAAAAAABQAFAAUABQAFAAUABQAFAAcABwAHAAcABwAHAAUABQAFAAUABQAFAAUABQAFAAUAAAAAAAUABQAFAAUABQAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABwAFAAcABwAHAAcABwAFAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAUABQAFAAUABwAHAAUABQAHAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAcABQAFAAcABwAHAAUABwAFAAUABQAHAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABwAHAAcABwAHAAUABQAFAAUABQAFAAUABQAHAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAcABQAFAAUABQAFAAUABQAAAAAAAAAAAAUAAAAAAAAAAAAAAAAABQAAAAAABwAFAAUAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUAAAAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAABQAAAAAAAAAFAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAUABQAHAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAHAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAHAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAcABwAFAAUABQAFAAcABwAFAAUABwAHAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAcABwAFAAUABwAHAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAFAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAFAAUABQAAAAAABQAFAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAFAAcABwAAAAAAAAAAAAAABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAFAAcABwAFAAcABwAAAAcABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAFAAUABQAAAAUABQAAAAAAAAAAAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABwAFAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABQAFAAUABQAFAAUABQAFAAUABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAHAAcABQAHAAUABQAAAAAAAAAAAAAAAAAFAAAABwAHAAcABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAHAAcABwAAAAAABwAHAAAAAAAHAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAAAAAAFAAUABQAFAAUABQAFAAAAAAAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAUABQAFAAUABwAHAAUABQAFAAcABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAcABQAFAAUABQAFAAUABwAFAAcABwAFAAcABQAFAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAcABQAFAAUABQAAAAAABwAHAAcABwAFAAUABwAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAHAAUABQAFAAUABQAFAAUABQAHAAcABQAHAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAFAAcABwAFAAUABQAFAAUABQAHAAUAAAAAAAAAAAAAAAAAAAAAAAcABwAFAAUABQAFAAcABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAUABQAFAAUABQAHAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAAAAAAFAAUABwAHAAcABwAFAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABwAHAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAFAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAcABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAAAHAAUABQAFAAUABQAFAAUABwAFAAUABwAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUAAAAAAAAABQAAAAUABQAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAHAAcAAAAFAAUAAAAHAAcABQAHAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAAAAAAAAAAAAAAAAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAUABQAFAAAAAAAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAABQAFAAUABQAFAAUABQAAAAUABQAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAFAAUABQAFAAUADgAOAA4ADgAOAA4ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAAAAAAAAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAMAAwADAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkAAAAAAAAAAAAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAAAAAAAAAAAAsADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwACwAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAADgAOAA4AAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAAAA4ADgAOAA4ADgAOAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAAAA4AAAAOAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAADgAAAAAAAAAAAA4AAAAOAAAAAAAAAAAADgAOAA4AAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAA4ADgAOAA4ADgAOAA4ADgAOAAAADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4AAAAAAAAAAAAAAAAAAAAAAA4ADgAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAOAA4ADgAOAA4ADgAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAAAAAAAAA="
  , ad = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
  , Kn = typeof Uint8Array > "u" ? [] : new Uint8Array(256);
for (var uo = 0; uo < ad.length; uo++)
    Kn[ad.charCodeAt(uo)] = uo;
var SE = function(A) {
    var e = A.length * .75, t = A.length, r, n = 0, i, o, s, a;
    A[A.length - 1] === "=" && (e--,
    A[A.length - 2] === "=" && e--);
    var l = typeof ArrayBuffer < "u" && typeof Uint8Array < "u" && typeof Uint8Array.prototype.slice < "u" ? new ArrayBuffer(e) : new Array(e)
      , u = Array.isArray(l) ? l : new Uint8Array(l);
    for (r = 0; r < t; r += 4)
        i = Kn[A.charCodeAt(r)],
        o = Kn[A.charCodeAt(r + 1)],
        s = Kn[A.charCodeAt(r + 2)],
        a = Kn[A.charCodeAt(r + 3)],
        u[n++] = i << 2 | o >> 4,
        u[n++] = (o & 15) << 4 | s >> 2,
        u[n++] = (s & 3) << 6 | a & 63;
    return l
}
  , LE = function(A) {
    for (var e = A.length, t = [], r = 0; r < e; r += 2)
        t.push(A[r + 1] << 8 | A[r]);
    return t
}
  , KE = function(A) {
    for (var e = A.length, t = [], r = 0; r < e; r += 4)
        t.push(A[r + 3] << 24 | A[r + 2] << 16 | A[r + 1] << 8 | A[r]);
    return t
}
  , Ar = 5
  , Gc = 11
  , rl = 2
  , TE = Gc - Ar
  , Jh = 65536 >> Ar
  , kE = 1 << Ar
  , nl = kE - 1
  , DE = 1024 >> Ar
  , OE = Jh + DE
  , ME = OE
  , RE = 32
  , bE = ME + RE
  , NE = 65536 >> Gc
  , _E = 1 << TE
  , PE = _E - 1
  , ld = function(A, e, t) {
    return A.slice ? A.slice(e, t) : new Uint16Array(Array.prototype.slice.call(A, e, t))
}
  , VE = function(A, e, t) {
    return A.slice ? A.slice(e, t) : new Uint32Array(Array.prototype.slice.call(A, e, t))
}
  , GE = function(A, e) {
    var t = SE(A)
      , r = Array.isArray(t) ? KE(t) : new Uint32Array(t)
      , n = Array.isArray(t) ? LE(t) : new Uint16Array(t)
      , i = 24
      , o = ld(n, i / 2, r[4] / 2)
      , s = r[5] === 2 ? ld(n, (i + r[4]) / 2) : VE(r, Math.ceil((i + r[4]) / 4));
    return new XE(r[0],r[1],r[2],r[3],o,s)
}
  , XE = function() {
    function A(e, t, r, n, i, o) {
        this.initialValue = e,
        this.errorValue = t,
        this.highStart = r,
        this.highValueIndex = n,
        this.index = i,
        this.data = o
    }
    return A.prototype.get = function(e) {
        var t;
        if (e >= 0) {
            if (e < 55296 || e > 56319 && e <= 65535)
                return t = this.index[e >> Ar],
                t = (t << rl) + (e & nl),
                this.data[t];
            if (e <= 65535)
                return t = this.index[Jh + (e - 55296 >> Ar)],
                t = (t << rl) + (e & nl),
                this.data[t];
            if (e < this.highStart)
                return t = bE - NE + (e >> Gc),
                t = this.index[t],
                t += e >> Ar & PE,
                t = this.index[t],
                t = (t << rl) + (e & nl),
                this.data[t];
            if (e <= 1114111)
                return this.data[this.highValueIndex]
        }
        return this.errorValue
    }
    ,
    A
}()
  , ud = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
  , zE = typeof Uint8Array > "u" ? [] : new Uint8Array(256);
for (var co = 0; co < ud.length; co++)
    zE[ud.charCodeAt(co)] = co;
var WE = 1, il = 2, ol = 3, cd = 4, fd = 5, JE = 7, Bd = 8, sl = 9, al = 10, dd = 11, gd = 12, pd = 13, hd = 14, ll = 15, $E = function(A) {
    for (var e = [], t = 0, r = A.length; t < r; ) {
        var n = A.charCodeAt(t++);
        if (n >= 55296 && n <= 56319 && t < r) {
            var i = A.charCodeAt(t++);
            (i & 64512) === 56320 ? e.push(((n & 1023) << 10) + (i & 1023) + 65536) : (e.push(n),
            t--)
        } else
            e.push(n)
    }
    return e
}, YE = function() {
    for (var A = [], e = 0; e < arguments.length; e++)
        A[e] = arguments[e];
    if (String.fromCodePoint)
        return String.fromCodePoint.apply(String, A);
    var t = A.length;
    if (!t)
        return "";
    for (var r = [], n = -1, i = ""; ++n < t; ) {
        var o = A[n];
        o <= 65535 ? r.push(o) : (o -= 65536,
        r.push((o >> 10) + 55296, o % 1024 + 56320)),
        (n + 1 === t || r.length > 16384) && (i += String.fromCharCode.apply(String, r),
        r.length = 0)
    }
    return i
}, jE = GE(xE), we = "×", ul = "÷", ZE = function(A) {
    return jE.get(A)
}, qE = function(A, e, t) {
    var r = t - 2
      , n = e[r]
      , i = e[t - 1]
      , o = e[t];
    if (i === il && o === ol)
        return we;
    if (i === il || i === ol || i === cd || o === il || o === ol || o === cd)
        return ul;
    if (i === Bd && [Bd, sl, dd, gd].indexOf(o) !== -1 || (i === dd || i === sl) && (o === sl || o === al) || (i === gd || i === al) && o === al || o === pd || o === fd || o === JE || i === WE)
        return we;
    if (i === pd && o === hd) {
        for (; n === fd; )
            n = e[--r];
        if (n === hd)
            return we
    }
    if (i === ll && o === ll) {
        for (var s = 0; n === ll; )
            s++,
            n = e[--r];
        if (s % 2 === 0)
            return we
    }
    return ul
}, AH = function(A) {
    var e = $E(A)
      , t = e.length
      , r = 0
      , n = 0
      , i = e.map(ZE);
    return {
        next: function() {
            if (r >= t)
                return {
                    done: !0,
                    value: null
                };
            for (var o = we; r < t && (o = qE(e, i, ++r)) === we; )
                ;
            if (o !== we || r === t) {
                var s = YE.apply(null, e.slice(n, r));
                return n = r,
                {
                    value: s,
                    done: !1
                }
            }
            return {
                done: !0,
                value: null
            }
        }
    }
}, eH = function(A) {
    for (var e = AH(A), t = [], r; !(r = e.next()).done; )
        r.value && t.push(r.value.slice());
    return t
}, tH = function(A) {
    var e = 123;
    if (A.createRange) {
        var t = A.createRange();
        if (t.getBoundingClientRect) {
            var r = A.createElement("boundtest");
            r.style.height = e + "px",
            r.style.display = "block",
            A.body.appendChild(r),
            t.selectNode(r);
            var n = t.getBoundingClientRect()
              , i = Math.round(n.height);
            if (A.body.removeChild(r),
            i === e)
                return !0
        }
    }
    return !1
}, rH = function(A) {
    var e = A.createElement("boundtest");
    e.style.width = "50px",
    e.style.display = "block",
    e.style.fontSize = "12px",
    e.style.letterSpacing = "0px",
    e.style.wordSpacing = "0px",
    A.body.appendChild(e);
    var t = A.createRange();
    e.innerHTML = typeof "".repeat == "function" ? "&#128104;".repeat(10) : "";
    var r = e.firstChild
      , n = sa(r.data).map(function(a) {
        return dA(a)
    })
      , i = 0
      , o = {}
      , s = n.every(function(a, l) {
        t.setStart(r, i),
        t.setEnd(r, i + a.length);
        var u = t.getBoundingClientRect();
        i += a.length;
        var c = u.x > o.x || u.y > o.y;
        return o = u,
        l === 0 ? !0 : c
    });
    return A.body.removeChild(e),
    s
}, nH = function() {
    return typeof new Image().crossOrigin < "u"
}, iH = function() {
    return typeof new XMLHttpRequest().responseType == "string"
}, oH = function(A) {
    var e = new Image
      , t = A.createElement("canvas")
      , r = t.getContext("2d");
    if (!r)
        return !1;
    e.src = "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'></svg>";
    try {
        r.drawImage(e, 0, 0),
        t.toDataURL()
    } catch {
        return !1
    }
    return !0
}, wd = function(A) {
    return A[0] === 0 && A[1] === 255 && A[2] === 0 && A[3] === 255
}, sH = function(A) {
    var e = A.createElement("canvas")
      , t = 100;
    e.width = t,
    e.height = t;
    var r = e.getContext("2d");
    if (!r)
        return Promise.reject(!1);
    r.fillStyle = "rgb(0, 255, 0)",
    r.fillRect(0, 0, t, t);
    var n = new Image
      , i = e.toDataURL();
    n.src = i;
    var o = yu(t, t, 0, 0, n);
    return r.fillStyle = "red",
    r.fillRect(0, 0, t, t),
    Qd(o).then(function(s) {
        r.drawImage(s, 0, 0);
        var a = r.getImageData(0, 0, t, t).data;
        r.fillStyle = "red",
        r.fillRect(0, 0, t, t);
        var l = A.createElement("div");
        return l.style.backgroundImage = "url(" + i + ")",
        l.style.height = t + "px",
        wd(a) ? Qd(yu(t, t, 0, 0, l)) : Promise.reject(!1)
    }).then(function(s) {
        return r.drawImage(s, 0, 0),
        wd(r.getImageData(0, 0, t, t).data)
    }).catch(function() {
        return !1
    })
}, yu = function(A, e, t, r, n) {
    var i = "http://www.w3.org/2000/svg"
      , o = document.createElementNS(i, "svg")
      , s = document.createElementNS(i, "foreignObject");
    return o.setAttributeNS(null, "width", A.toString()),
    o.setAttributeNS(null, "height", e.toString()),
    s.setAttributeNS(null, "width", "100%"),
    s.setAttributeNS(null, "height", "100%"),
    s.setAttributeNS(null, "x", t.toString()),
    s.setAttributeNS(null, "y", r.toString()),
    s.setAttributeNS(null, "externalResourcesRequired", "true"),
    o.appendChild(s),
    s.appendChild(n),
    o
}, Qd = function(A) {
    return new Promise(function(e, t) {
        var r = new Image;
        r.onload = function() {
            return e(r)
        }
        ,
        r.onerror = t,
        r.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(A))
    }
    )
}, te = {
    get SUPPORT_RANGE_BOUNDS() {
        var A = tH(document);
        return Object.defineProperty(te, "SUPPORT_RANGE_BOUNDS", {
            value: A
        }),
        A
    },
    get SUPPORT_WORD_BREAKING() {
        var A = te.SUPPORT_RANGE_BOUNDS && rH(document);
        return Object.defineProperty(te, "SUPPORT_WORD_BREAKING", {
            value: A
        }),
        A
    },
    get SUPPORT_SVG_DRAWING() {
        var A = oH(document);
        return Object.defineProperty(te, "SUPPORT_SVG_DRAWING", {
            value: A
        }),
        A
    },
    get SUPPORT_FOREIGNOBJECT_DRAWING() {
        var A = typeof Array.from == "function" && typeof window.fetch == "function" ? sH(document) : Promise.resolve(!1);
        return Object.defineProperty(te, "SUPPORT_FOREIGNOBJECT_DRAWING", {
            value: A
        }),
        A
    },
    get SUPPORT_CORS_IMAGES() {
        var A = nH();
        return Object.defineProperty(te, "SUPPORT_CORS_IMAGES", {
            value: A
        }),
        A
    },
    get SUPPORT_RESPONSE_TYPE() {
        var A = iH();
        return Object.defineProperty(te, "SUPPORT_RESPONSE_TYPE", {
            value: A
        }),
        A
    },
    get SUPPORT_CORS_XHR() {
        var A = "withCredentials"in new XMLHttpRequest;
        return Object.defineProperty(te, "SUPPORT_CORS_XHR", {
            value: A
        }),
        A
    },
    get SUPPORT_NATIVE_TEXT_SEGMENTATION() {
        var A = !!(typeof Intl < "u" && Intl.Segmenter);
        return Object.defineProperty(te, "SUPPORT_NATIVE_TEXT_SEGMENTATION", {
            value: A
        }),
        A
    }
}, zn = function() {
    function A(e, t) {
        this.text = e,
        this.bounds = t
    }
    return A
}(), aH = function(A, e, t, r) {
    var n = cH(e, t)
      , i = []
      , o = 0;
    return n.forEach(function(s) {
        if (t.textDecorationLine.length || s.trim().length > 0)
            if (te.SUPPORT_RANGE_BOUNDS) {
                var a = Cd(r, o, s.length).getClientRects();
                if (a.length > 1) {
                    var l = Xc(s)
                      , u = 0;
                    l.forEach(function(f) {
                        i.push(new zn(f,sr.fromDOMRectList(A, Cd(r, u + o, f.length).getClientRects()))),
                        u += f.length
                    })
                } else
                    i.push(new zn(s,sr.fromDOMRectList(A, a)))
            } else {
                var c = r.splitText(s.length);
                i.push(new zn(s,lH(A, r))),
                r = c
            }
        else
            te.SUPPORT_RANGE_BOUNDS || (r = r.splitText(s.length));
        o += s.length
    }),
    i
}, lH = function(A, e) {
    var t = e.ownerDocument;
    if (t) {
        var r = t.createElement("html2canvaswrapper");
        r.appendChild(e.cloneNode(!0));
        var n = e.parentNode;
        if (n) {
            n.replaceChild(r, e);
            var i = Nc(A, r);
            return r.firstChild && n.replaceChild(r.firstChild, r),
            i
        }
    }
    return sr.EMPTY
}, Cd = function(A, e, t) {
    var r = A.ownerDocument;
    if (!r)
        throw new Error("Node has no owner document");
    var n = r.createRange();
    return n.setStart(A, e),
    n.setEnd(A, e + t),
    n
}, Xc = function(A) {
    if (te.SUPPORT_NATIVE_TEXT_SEGMENTATION) {
        var e = new Intl.Segmenter(void 0,{
            granularity: "grapheme"
        });
        return Array.from(e.segment(A)).map(function(t) {
            return t.segment
        })
    }
    return eH(A)
}, uH = function(A, e) {
    if (te.SUPPORT_NATIVE_TEXT_SEGMENTATION) {
        var t = new Intl.Segmenter(void 0,{
            granularity: "word"
        });
        return Array.from(t.segment(A)).map(function(r) {
            return r.segment
        })
    }
    return BH(A, e)
}, cH = function(A, e) {
    return e.letterSpacing !== 0 ? Xc(A) : uH(A, e)
}, fH = [32, 160, 4961, 65792, 65793, 4153, 4241], BH = function(A, e) {
    for (var t = Xv(A, {
        lineBreak: e.lineBreak,
        wordBreak: e.overflowWrap === "break-word" ? "break-word" : e.wordBreak
    }), r = [], n, i = function() {
        if (n.value) {
            var o = n.value.slice()
              , s = sa(o)
              , a = "";
            s.forEach(function(l) {
                fH.indexOf(l) === -1 ? a += dA(l) : (a.length && r.push(a),
                r.push(dA(l)),
                a = "")
            }),
            a.length && r.push(a)
        }
    }; !(n = t.next()).done; )
        i();
    return r
}, dH = function() {
    function A(e, t, r) {
        this.text = gH(t.data, r.textTransform),
        this.textBounds = aH(e, this.text, r, t)
    }
    return A
}(), gH = function(A, e) {
    switch (e) {
    case 1:
        return A.toLowerCase();
    case 3:
        return A.replace(pH, hH);
    case 2:
        return A.toUpperCase();
    default:
        return A
    }
}, pH = /(^|\s|:|-|\(|\))([a-z])/g, hH = function(A, e, t) {
    return A.length > 0 ? e + t.toUpperCase() : A
}, $h = function(A) {
    Ne(e, A);
    function e(t, r) {
        var n = A.call(this, t, r) || this;
        return n.src = r.currentSrc || r.src,
        n.intrinsicWidth = r.naturalWidth,
        n.intrinsicHeight = r.naturalHeight,
        n.context.cache.addImage(n.src),
        n
    }
    return e
}(je), Yh = function(A) {
    Ne(e, A);
    function e(t, r) {
        var n = A.call(this, t, r) || this;
        return n.canvas = r,
        n.intrinsicWidth = r.width,
        n.intrinsicHeight = r.height,
        n
    }
    return e
}(je), jh = function(A) {
    Ne(e, A);
    function e(t, r) {
        var n = A.call(this, t, r) || this
          , i = new XMLSerializer
          , o = Nc(t, r);
        return r.setAttribute("width", o.width + "px"),
        r.setAttribute("height", o.height + "px"),
        n.svg = "data:image/svg+xml," + encodeURIComponent(i.serializeToString(r)),
        n.intrinsicWidth = r.width.baseVal.value,
        n.intrinsicHeight = r.height.baseVal.value,
        n.context.cache.addImage(n.svg),
        n
    }
    return e
}(je), Zh = function(A) {
    Ne(e, A);
    function e(t, r) {
        var n = A.call(this, t, r) || this;
        return n.value = r.value,
        n
    }
    return e
}(je), Eu = function(A) {
    Ne(e, A);
    function e(t, r) {
        var n = A.call(this, t, r) || this;
        return n.start = r.start,
        n.reversed = typeof r.reversed == "boolean" && r.reversed === !0,
        n
    }
    return e
}(je), wH = [{
    type: 15,
    flags: 0,
    unit: "px",
    number: 3
}], QH = [{
    type: 16,
    flags: 0,
    number: 50
}], CH = function(A) {
    return A.width > A.height ? new sr(A.left + (A.width - A.height) / 2,A.top,A.height,A.height) : A.width < A.height ? new sr(A.left,A.top + (A.height - A.width) / 2,A.width,A.width) : A
}, UH = function(A) {
    var e = A.type === FH ? new Array(A.value.length + 1).join("•") : A.value;
    return e.length === 0 ? A.placeholder || "" : e
}, ds = "checkbox", gs = "radio", FH = "password", Ud = 707406591, zc = function(A) {
    Ne(e, A);
    function e(t, r) {
        var n = A.call(this, t, r) || this;
        switch (n.type = r.type.toLowerCase(),
        n.checked = r.checked,
        n.value = UH(r),
        (n.type === ds || n.type === gs) && (n.styles.backgroundColor = 3739148031,
        n.styles.borderTopColor = n.styles.borderRightColor = n.styles.borderBottomColor = n.styles.borderLeftColor = 2779096575,
        n.styles.borderTopWidth = n.styles.borderRightWidth = n.styles.borderBottomWidth = n.styles.borderLeftWidth = 1,
        n.styles.borderTopStyle = n.styles.borderRightStyle = n.styles.borderBottomStyle = n.styles.borderLeftStyle = 1,
        n.styles.backgroundClip = [0],
        n.styles.backgroundOrigin = [0],
        n.bounds = CH(n.bounds)),
        n.type) {
        case ds:
            n.styles.borderTopRightRadius = n.styles.borderTopLeftRadius = n.styles.borderBottomRightRadius = n.styles.borderBottomLeftRadius = wH;
            break;
        case gs:
            n.styles.borderTopRightRadius = n.styles.borderTopLeftRadius = n.styles.borderBottomRightRadius = n.styles.borderBottomLeftRadius = QH;
            break
        }
        return n
    }
    return e
}(je), qh = function(A) {
    Ne(e, A);
    function e(t, r) {
        var n = A.call(this, t, r) || this
          , i = r.options[r.selectedIndex || 0];
        return n.value = i && i.text || "",
        n
    }
    return e
}(je), A0 = function(A) {
    Ne(e, A);
    function e(t, r) {
        var n = A.call(this, t, r) || this;
        return n.value = r.value,
        n
    }
    return e
}(je), e0 = function(A) {
    Ne(e, A);
    function e(t, r) {
        var n = A.call(this, t, r) || this;
        n.src = r.src,
        n.width = parseInt(r.width, 10) || 0,
        n.height = parseInt(r.height, 10) || 0,
        n.backgroundColor = n.styles.backgroundColor;
        try {
            if (r.contentWindow && r.contentWindow.document && r.contentWindow.document.documentElement) {
                n.tree = vH(t, r.contentWindow.document.documentElement);
                var i = r.contentWindow.document.documentElement ? td(t, getComputedStyle(r.contentWindow.document.documentElement).backgroundColor) : pi.TRANSPARENT
                  , o = r.contentWindow.document.body ? td(t, getComputedStyle(r.contentWindow.document.body).backgroundColor) : pi.TRANSPARENT;
                n.backgroundColor = zr(i) ? zr(o) ? n.styles.backgroundColor : o : i
            }
        } catch {}
        return n
    }
    return e
}(je), mH = ["OL", "UL", "MENU"], Oo = function(A, e, t, r) {
    for (var n = e.firstChild, i = void 0; n; n = i)
        if (i = n.nextSibling,
        HH(n) && n.data.trim().length > 0)
            t.textNodes.push(new dH(A,n,t.styles));
        else if (r0(n))
            if (MH(n) && n.assignedNodes)
                n.assignedNodes().forEach(function(s) {
                    return Oo(A, s, t, r)
                });
            else {
                var o = t0(A, n);
                o.styles.isVisible() && (yH(n, o, r) ? o.flags |= 4 : EH(o.styles) && (o.flags |= 2),
                mH.indexOf(n.tagName) !== -1 && (o.flags |= 8),
                t.elements.push(o),
                n.slot,
                n.shadowRoot ? Oo(A, n.shadowRoot, o, r) : !i0(n) && !n0(n) && !o0(n) && Oo(A, n, o, r))
            }
}, t0 = function(A, e) {
    return DH(e) ? new $h(A,e) : kH(e) ? new Yh(A,e) : n0(e) ? new jh(A,e) : SH(e) ? new Zh(A,e) : LH(e) ? new Eu(A,e) : KH(e) ? new zc(A,e) : o0(e) ? new qh(A,e) : i0(e) ? new A0(A,e) : OH(e) ? new e0(A,e) : new je(A,e)
}, vH = function(A, e) {
    var t = t0(A, e);
    return t.flags |= 4,
    Oo(A, e, t, t),
    t
}, yH = function(A, e, t) {
    return e.styles.isPositionedWithZIndex() || e.styles.opacity < 1 || e.styles.isTransformed() || TH(A) && t.styles.isTransparent()
}, EH = function(A) {
    return A.isPositioned() || A.isFloating()
}, HH = function(A) {
    return A.nodeType === Node.TEXT_NODE
}, r0 = function(A) {
    return A.nodeType === Node.ELEMENT_NODE
}, IH = function(A) {
    return r0(A) && typeof A.style < "u" && !xH(A)
}, xH = function(A) {
    return typeof A.className == "object"
}, SH = function(A) {
    return A.tagName === "LI"
}, LH = function(A) {
    return A.tagName === "OL"
}, KH = function(A) {
    return A.tagName === "INPUT"
}, n0 = function(A) {
    return A.tagName === "svg"
}, TH = function(A) {
    return A.tagName === "BODY"
}, kH = function(A) {
    return A.tagName === "CANVAS"
}, DH = function(A) {
    return A.tagName === "IMG"
}, OH = function(A) {
    return A.tagName === "IFRAME"
}, i0 = function(A) {
    return A.tagName === "TEXTAREA"
}, o0 = function(A) {
    return A.tagName === "SELECT"
}, MH = function(A) {
    return A.tagName === "SLOT"
}, Fd = {
    integers: [1e3, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1],
    values: ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"]
}, md = {
    integers: [9e3, 8e3, 7e3, 6e3, 5e3, 4e3, 3e3, 2e3, 1e3, 900, 800, 700, 600, 500, 400, 300, 200, 100, 90, 80, 70, 60, 50, 40, 30, 20, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1],
    values: ["Ք", "Փ", "Ւ", "Ց", "Ր", "Տ", "Վ", "Ս", "Ռ", "Ջ", "Պ", "Չ", "Ո", "Շ", "Ն", "Յ", "Մ", "Ճ", "Ղ", "Ձ", "Հ", "Կ", "Ծ", "Խ", "Լ", "Ի", "Ժ", "Թ", "Ը", "Է", "Զ", "Ե", "Դ", "Գ", "Բ", "Ա"]
}, RH = {
    integers: [1e4, 9e3, 8e3, 7e3, 6e3, 5e3, 4e3, 3e3, 2e3, 1e3, 400, 300, 200, 100, 90, 80, 70, 60, 50, 40, 30, 20, 19, 18, 17, 16, 15, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1],
    values: ["י׳", "ט׳", "ח׳", "ז׳", "ו׳", "ה׳", "ד׳", "ג׳", "ב׳", "א׳", "ת", "ש", "ר", "ק", "צ", "פ", "ע", "ס", "נ", "מ", "ל", "כ", "יט", "יח", "יז", "טז", "טו", "י", "ט", "ח", "ז", "ו", "ה", "ד", "ג", "ב", "א"]
}, bH = {
    integers: [1e4, 9e3, 8e3, 7e3, 6e3, 5e3, 4e3, 3e3, 2e3, 1e3, 900, 800, 700, 600, 500, 400, 300, 200, 100, 90, 80, 70, 60, 50, 40, 30, 20, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1],
    values: ["ჵ", "ჰ", "ჯ", "ჴ", "ხ", "ჭ", "წ", "ძ", "ც", "ჩ", "შ", "ყ", "ღ", "ქ", "ფ", "ჳ", "ტ", "ს", "რ", "ჟ", "პ", "ო", "ჲ", "ნ", "მ", "ლ", "კ", "ი", "თ", "ჱ", "ზ", "ვ", "ე", "დ", "გ", "ბ", "ა"]
}, Cr = function(A, e, t, r, n, i) {
    return A < e || A > t ? Wc(A, n, i.length > 0) : r.integers.reduce(function(o, s, a) {
        for (; A >= s; )
            A -= s,
            o += r.values[a];
        return o
    }, "") + i
}, s0 = function(A, e, t, r) {
    var n = "";
    do
        t || A--,
        n = r(A) + n,
        A /= e;
    while (A * e >= e);
    return n
}, BA = function(A, e, t, r, n) {
    var i = t - e + 1;
    return (A < 0 ? "-" : "") + (s0(Math.abs(A), i, r, function(o) {
        return dA(Math.floor(o % i) + e)
    }) + n)
}, _t = function(A, e, t) {
    t === void 0 && (t = ". ");
    var r = e.length;
    return s0(Math.abs(A), r, !1, function(n) {
        return e[Math.floor(n % r)]
    }) + t
}, mr = 1, Bt = 2, dt = 4, Tn = 8, At = function(A, e, t, r, n, i) {
    if (A < -9999 || A > 9999)
        return Wc(A, 4, n.length > 0);
    var o = Math.abs(A)
      , s = n;
    if (o === 0)
        return e[0] + s;
    for (var a = 0; o > 0 && a <= 4; a++) {
        var l = o % 10;
        l === 0 && vA(i, mr) && s !== "" ? s = e[l] + s : l > 1 || l === 1 && a === 0 || l === 1 && a === 1 && vA(i, Bt) || l === 1 && a === 1 && vA(i, dt) && A > 100 || l === 1 && a > 1 && vA(i, Tn) ? s = e[l] + (a > 0 ? t[a - 1] : "") + s : l === 1 && a > 0 && (s = t[a - 1] + s),
        o = Math.floor(o / 10)
    }
    return (A < 0 ? r : "") + s
}, vd = "十百千萬", yd = "拾佰仟萬", Ed = "マイナス", cl = "마이너스", Wc = function(A, e, t) {
    var r = t ? ". " : ""
      , n = t ? "、" : ""
      , i = t ? ", " : ""
      , o = t ? " " : "";
    switch (e) {
    case 0:
        return "•" + o;
    case 1:
        return "◦" + o;
    case 2:
        return "◾" + o;
    case 5:
        var s = BA(A, 48, 57, !0, r);
        return s.length < 4 ? "0" + s : s;
    case 4:
        return _t(A, "〇一二三四五六七八九", n);
    case 6:
        return Cr(A, 1, 3999, Fd, 3, r).toLowerCase();
    case 7:
        return Cr(A, 1, 3999, Fd, 3, r);
    case 8:
        return BA(A, 945, 969, !1, r);
    case 9:
        return BA(A, 97, 122, !1, r);
    case 10:
        return BA(A, 65, 90, !1, r);
    case 11:
        return BA(A, 1632, 1641, !0, r);
    case 12:
    case 49:
        return Cr(A, 1, 9999, md, 3, r);
    case 35:
        return Cr(A, 1, 9999, md, 3, r).toLowerCase();
    case 13:
        return BA(A, 2534, 2543, !0, r);
    case 14:
    case 30:
        return BA(A, 6112, 6121, !0, r);
    case 15:
        return _t(A, "子丑寅卯辰巳午未申酉戌亥", n);
    case 16:
        return _t(A, "甲乙丙丁戊己庚辛壬癸", n);
    case 17:
    case 48:
        return At(A, "零一二三四五六七八九", vd, "負", n, Bt | dt | Tn);
    case 47:
        return At(A, "零壹貳參肆伍陸柒捌玖", yd, "負", n, mr | Bt | dt | Tn);
    case 42:
        return At(A, "零一二三四五六七八九", vd, "负", n, Bt | dt | Tn);
    case 41:
        return At(A, "零壹贰叁肆伍陆柒捌玖", yd, "负", n, mr | Bt | dt | Tn);
    case 26:
        return At(A, "〇一二三四五六七八九", "十百千万", Ed, n, 0);
    case 25:
        return At(A, "零壱弐参四伍六七八九", "拾百千万", Ed, n, mr | Bt | dt);
    case 31:
        return At(A, "영일이삼사오육칠팔구", "십백천만", cl, i, mr | Bt | dt);
    case 33:
        return At(A, "零一二三四五六七八九", "十百千萬", cl, i, 0);
    case 32:
        return At(A, "零壹貳參四五六七八九", "拾百千", cl, i, mr | Bt | dt);
    case 18:
        return BA(A, 2406, 2415, !0, r);
    case 20:
        return Cr(A, 1, 19999, bH, 3, r);
    case 21:
        return BA(A, 2790, 2799, !0, r);
    case 22:
        return BA(A, 2662, 2671, !0, r);
    case 22:
        return Cr(A, 1, 10999, RH, 3, r);
    case 23:
        return _t(A, "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわゐゑをん");
    case 24:
        return _t(A, "いろはにほへとちりぬるをわかよたれそつねならむうゐのおくやまけふこえてあさきゆめみしゑひもせす");
    case 27:
        return BA(A, 3302, 3311, !0, r);
    case 28:
        return _t(A, "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヰヱヲン", n);
    case 29:
        return _t(A, "イロハニホヘトチリヌルヲワカヨタレソツネナラムウヰノオクヤマケフコエテアサキユメミシヱヒモセス", n);
    case 34:
        return BA(A, 3792, 3801, !0, r);
    case 37:
        return BA(A, 6160, 6169, !0, r);
    case 38:
        return BA(A, 4160, 4169, !0, r);
    case 39:
        return BA(A, 2918, 2927, !0, r);
    case 40:
        return BA(A, 1776, 1785, !0, r);
    case 43:
        return BA(A, 3046, 3055, !0, r);
    case 44:
        return BA(A, 3174, 3183, !0, r);
    case 45:
        return BA(A, 3664, 3673, !0, r);
    case 46:
        return BA(A, 3872, 3881, !0, r);
    case 3:
    default:
        return BA(A, 48, 57, !0, r)
    }
}, Hd;
(function(A) {
    A[A.BEFORE = 0] = "BEFORE",
    A[A.AFTER = 1] = "AFTER"
}
)(Hd || (Hd = {}));
var NH = function() {
    function A() {}
    return A.getOrigin = function(e) {
        var t = A._link;
        return t ? (t.href = e,
        t.href = t.href,
        t.protocol + t.hostname + t.port) : "about:blank"
    }
    ,
    A.isSameOrigin = function(e) {
        return A.getOrigin(e) === A._origin
    }
    ,
    A.setContext = function(e) {
        A._link = e.document.createElement("a"),
        A._origin = A.getOrigin(e.location.href)
    }
    ,
    A._origin = "about:blank",
    A
}(), x = function() {
    function A(e, t) {
        this.type = 0,
        this.x = e,
        this.y = t
    }
    return A.prototype.add = function(e, t) {
        return new A(this.x + e,this.y + t)
    }
    ,
    A
}(), Ur = function(A, e, t) {
    return new x(A.x + (e.x - A.x) * t,A.y + (e.y - A.y) * t)
}, fo = function() {
    function A(e, t, r, n) {
        this.type = 1,
        this.start = e,
        this.startControl = t,
        this.endControl = r,
        this.end = n
    }
    return A.prototype.subdivide = function(e, t) {
        var r = Ur(this.start, this.startControl, e)
          , n = Ur(this.startControl, this.endControl, e)
          , i = Ur(this.endControl, this.end, e)
          , o = Ur(r, n, e)
          , s = Ur(n, i, e)
          , a = Ur(o, s, e);
        return t ? new A(this.start,r,o,a) : new A(a,s,i,this.end)
    }
    ,
    A.prototype.add = function(e, t) {
        return new A(this.start.add(e, t),this.startControl.add(e, t),this.endControl.add(e, t),this.end.add(e, t))
    }
    ,
    A.prototype.reverse = function() {
        return new A(this.end,this.endControl,this.startControl,this.start)
    }
    ,
    A
}(), me = function(A) {
    return A.type === 1
}, _H = function() {
    function A(e) {
        var t = e.styles
          , r = e.bounds
          , n = Ln(t.borderTopLeftRadius, r.width, r.height)
          , i = n[0]
          , o = n[1]
          , s = Ln(t.borderTopRightRadius, r.width, r.height)
          , a = s[0]
          , l = s[1]
          , u = Ln(t.borderBottomRightRadius, r.width, r.height)
          , c = u[0]
          , f = u[1]
          , w = Ln(t.borderBottomLeftRadius, r.width, r.height)
          , p = w[0]
          , g = w[1]
          , v = [];
        v.push((i + a) / r.width),
        v.push((p + c) / r.width),
        v.push((o + g) / r.height),
        v.push((l + f) / r.height);
        var d = Math.max.apply(Math, v);
        d > 1 && (i /= d,
        o /= d,
        a /= d,
        l /= d,
        c /= d,
        f /= d,
        p /= d,
        g /= d);
        var B = r.width - a
          , h = r.height - f
          , Q = r.width - c
          , U = r.height - g
          , C = t.borderTopWidth
          , F = t.borderRightWidth
          , y = t.borderBottomWidth
          , H = t.borderLeftWidth
          , m = Z(t.paddingTop, e.bounds.width)
          , R = Z(t.paddingRight, e.bounds.width)
          , N = Z(t.paddingBottom, e.bounds.width)
          , M = Z(t.paddingLeft, e.bounds.width);
        this.topLeftBorderDoubleOuterBox = i > 0 || o > 0 ? nA(r.left + H / 3, r.top + C / 3, i - H / 3, o - C / 3, W.TOP_LEFT) : new x(r.left + H / 3,r.top + C / 3),
        this.topRightBorderDoubleOuterBox = i > 0 || o > 0 ? nA(r.left + B, r.top + C / 3, a - F / 3, l - C / 3, W.TOP_RIGHT) : new x(r.left + r.width - F / 3,r.top + C / 3),
        this.bottomRightBorderDoubleOuterBox = c > 0 || f > 0 ? nA(r.left + Q, r.top + h, c - F / 3, f - y / 3, W.BOTTOM_RIGHT) : new x(r.left + r.width - F / 3,r.top + r.height - y / 3),
        this.bottomLeftBorderDoubleOuterBox = p > 0 || g > 0 ? nA(r.left + H / 3, r.top + U, p - H / 3, g - y / 3, W.BOTTOM_LEFT) : new x(r.left + H / 3,r.top + r.height - y / 3),
        this.topLeftBorderDoubleInnerBox = i > 0 || o > 0 ? nA(r.left + H * 2 / 3, r.top + C * 2 / 3, i - H * 2 / 3, o - C * 2 / 3, W.TOP_LEFT) : new x(r.left + H * 2 / 3,r.top + C * 2 / 3),
        this.topRightBorderDoubleInnerBox = i > 0 || o > 0 ? nA(r.left + B, r.top + C * 2 / 3, a - F * 2 / 3, l - C * 2 / 3, W.TOP_RIGHT) : new x(r.left + r.width - F * 2 / 3,r.top + C * 2 / 3),
        this.bottomRightBorderDoubleInnerBox = c > 0 || f > 0 ? nA(r.left + Q, r.top + h, c - F * 2 / 3, f - y * 2 / 3, W.BOTTOM_RIGHT) : new x(r.left + r.width - F * 2 / 3,r.top + r.height - y * 2 / 3),
        this.bottomLeftBorderDoubleInnerBox = p > 0 || g > 0 ? nA(r.left + H * 2 / 3, r.top + U, p - H * 2 / 3, g - y * 2 / 3, W.BOTTOM_LEFT) : new x(r.left + H * 2 / 3,r.top + r.height - y * 2 / 3),
        this.topLeftBorderStroke = i > 0 || o > 0 ? nA(r.left + H / 2, r.top + C / 2, i - H / 2, o - C / 2, W.TOP_LEFT) : new x(r.left + H / 2,r.top + C / 2),
        this.topRightBorderStroke = i > 0 || o > 0 ? nA(r.left + B, r.top + C / 2, a - F / 2, l - C / 2, W.TOP_RIGHT) : new x(r.left + r.width - F / 2,r.top + C / 2),
        this.bottomRightBorderStroke = c > 0 || f > 0 ? nA(r.left + Q, r.top + h, c - F / 2, f - y / 2, W.BOTTOM_RIGHT) : new x(r.left + r.width - F / 2,r.top + r.height - y / 2),
        this.bottomLeftBorderStroke = p > 0 || g > 0 ? nA(r.left + H / 2, r.top + U, p - H / 2, g - y / 2, W.BOTTOM_LEFT) : new x(r.left + H / 2,r.top + r.height - y / 2),
        this.topLeftBorderBox = i > 0 || o > 0 ? nA(r.left, r.top, i, o, W.TOP_LEFT) : new x(r.left,r.top),
        this.topRightBorderBox = a > 0 || l > 0 ? nA(r.left + B, r.top, a, l, W.TOP_RIGHT) : new x(r.left + r.width,r.top),
        this.bottomRightBorderBox = c > 0 || f > 0 ? nA(r.left + Q, r.top + h, c, f, W.BOTTOM_RIGHT) : new x(r.left + r.width,r.top + r.height),
        this.bottomLeftBorderBox = p > 0 || g > 0 ? nA(r.left, r.top + U, p, g, W.BOTTOM_LEFT) : new x(r.left,r.top + r.height),
        this.topLeftPaddingBox = i > 0 || o > 0 ? nA(r.left + H, r.top + C, Math.max(0, i - H), Math.max(0, o - C), W.TOP_LEFT) : new x(r.left + H,r.top + C),
        this.topRightPaddingBox = a > 0 || l > 0 ? nA(r.left + Math.min(B, r.width - F), r.top + C, B > r.width + F ? 0 : Math.max(0, a - F), Math.max(0, l - C), W.TOP_RIGHT) : new x(r.left + r.width - F,r.top + C),
        this.bottomRightPaddingBox = c > 0 || f > 0 ? nA(r.left + Math.min(Q, r.width - H), r.top + Math.min(h, r.height - y), Math.max(0, c - F), Math.max(0, f - y), W.BOTTOM_RIGHT) : new x(r.left + r.width - F,r.top + r.height - y),
        this.bottomLeftPaddingBox = p > 0 || g > 0 ? nA(r.left + H, r.top + Math.min(U, r.height - y), Math.max(0, p - H), Math.max(0, g - y), W.BOTTOM_LEFT) : new x(r.left + H,r.top + r.height - y),
        this.topLeftContentBox = i > 0 || o > 0 ? nA(r.left + H + M, r.top + C + m, Math.max(0, i - (H + M)), Math.max(0, o - (C + m)), W.TOP_LEFT) : new x(r.left + H + M,r.top + C + m),
        this.topRightContentBox = a > 0 || l > 0 ? nA(r.left + Math.min(B, r.width + H + M), r.top + C + m, B > r.width + H + M ? 0 : a - H + M, l - (C + m), W.TOP_RIGHT) : new x(r.left + r.width - (F + R),r.top + C + m),
        this.bottomRightContentBox = c > 0 || f > 0 ? nA(r.left + Math.min(Q, r.width - (H + M)), r.top + Math.min(h, r.height + C + m), Math.max(0, c - (F + R)), f - (y + N), W.BOTTOM_RIGHT) : new x(r.left + r.width - (F + R),r.top + r.height - (y + N)),
        this.bottomLeftContentBox = p > 0 || g > 0 ? nA(r.left + H + M, r.top + U, Math.max(0, p - (H + M)), g - (y + N), W.BOTTOM_LEFT) : new x(r.left + H + M,r.top + r.height - (y + N))
    }
    return A
}(), W;
(function(A) {
    A[A.TOP_LEFT = 0] = "TOP_LEFT",
    A[A.TOP_RIGHT = 1] = "TOP_RIGHT",
    A[A.BOTTOM_RIGHT = 2] = "BOTTOM_RIGHT",
    A[A.BOTTOM_LEFT = 3] = "BOTTOM_LEFT"
}
)(W || (W = {}));
var nA = function(A, e, t, r, n) {
    var i = 4 * ((Math.sqrt(2) - 1) / 3)
      , o = t * i
      , s = r * i
      , a = A + t
      , l = e + r;
    switch (n) {
    case W.TOP_LEFT:
        return new fo(new x(A,l),new x(A,l - s),new x(a - o,e),new x(a,e));
    case W.TOP_RIGHT:
        return new fo(new x(A,e),new x(A + o,e),new x(a,l - s),new x(a,l));
    case W.BOTTOM_RIGHT:
        return new fo(new x(a,e),new x(a,e + s),new x(A + o,l),new x(A,l));
    case W.BOTTOM_LEFT:
    default:
        return new fo(new x(a,l),new x(a - o,l),new x(A,e + s),new x(A,e))
    }
}
  , ps = function(A) {
    return [A.topLeftBorderBox, A.topRightBorderBox, A.bottomRightBorderBox, A.bottomLeftBorderBox]
}
  , PH = function(A) {
    return [A.topLeftContentBox, A.topRightContentBox, A.bottomRightContentBox, A.bottomLeftContentBox]
}
  , hs = function(A) {
    return [A.topLeftPaddingBox, A.topRightPaddingBox, A.bottomRightPaddingBox, A.bottomLeftPaddingBox]
}
  , VH = function() {
    function A(e, t, r) {
        this.offsetX = e,
        this.offsetY = t,
        this.matrix = r,
        this.type = 0,
        this.target = 6
    }
    return A
}()
  , Bo = function() {
    function A(e, t) {
        this.path = e,
        this.target = t,
        this.type = 1
    }
    return A
}()
  , GH = function() {
    function A(e) {
        this.opacity = e,
        this.type = 2,
        this.target = 6
    }
    return A
}()
  , XH = function(A) {
    return A.type === 0
}
  , a0 = function(A) {
    return A.type === 1
}
  , zH = function(A) {
    return A.type === 2
}
  , Id = function(A, e) {
    return A.length === e.length ? A.some(function(t, r) {
        return t === e[r]
    }) : !1
}
  , WH = function(A, e, t, r, n) {
    return A.map(function(i, o) {
        switch (o) {
        case 0:
            return i.add(e, t);
        case 1:
            return i.add(e + r, t);
        case 2:
            return i.add(e + r, t + n);
        case 3:
            return i.add(e, t + n)
        }
        return i
    })
}
  , l0 = function() {
    function A(e) {
        this.element = e,
        this.inlineLevel = [],
        this.nonInlineLevel = [],
        this.negativeZIndex = [],
        this.zeroOrAutoZIndexOrTransformedOrOpacity = [],
        this.positiveZIndex = [],
        this.nonPositionedFloats = [],
        this.nonPositionedInlineLevel = []
    }
    return A
}()
  , u0 = function() {
    function A(e, t) {
        if (this.container = e,
        this.parent = t,
        this.effects = [],
        this.curves = new _H(this.container),
        this.container.styles.opacity < 1 && this.effects.push(new GH(this.container.styles.opacity)),
        this.container.styles.transform !== null) {
            var r = this.container.bounds.left + this.container.styles.transformOrigin[0].number
              , n = this.container.bounds.top + this.container.styles.transformOrigin[1].number
              , i = this.container.styles.transform;
            this.effects.push(new VH(r,n,i))
        }
        if (this.container.styles.overflowX !== 0) {
            var o = ps(this.curves)
              , s = hs(this.curves);
            Id(o, s) ? this.effects.push(new Bo(o,6)) : (this.effects.push(new Bo(o,2)),
            this.effects.push(new Bo(s,4)))
        }
    }
    return A.prototype.getEffects = function(e) {
        for (var t = [2, 3].indexOf(this.container.styles.position) === -1, r = this.parent, n = this.effects.slice(0); r; ) {
            var i = r.effects.filter(function(a) {
                return !a0(a)
            });
            if (t || r.container.styles.position !== 0 || !r.parent) {
                if (n.unshift.apply(n, i),
                t = [2, 3].indexOf(r.container.styles.position) === -1,
                r.container.styles.overflowX !== 0) {
                    var o = ps(r.curves)
                      , s = hs(r.curves);
                    Id(o, s) || n.unshift(new Bo(s,6))
                }
            } else
                n.unshift.apply(n, i);
            r = r.parent
        }
        return n.filter(function(a) {
            return vA(a.target, e)
        })
    }
    ,
    A
}()
  , Hu = function(A, e, t, r) {
    A.container.elements.forEach(function(n) {
        var i = vA(n.flags, 4)
          , o = vA(n.flags, 2)
          , s = new u0(n,A);
        vA(n.styles.display, 2048) && r.push(s);
        var a = vA(n.flags, 8) ? [] : r;
        if (i || o) {
            var l = i || n.styles.isPositioned() ? t : e
              , u = new l0(s);
            if (n.styles.isPositioned() || n.styles.opacity < 1 || n.styles.isTransformed()) {
                var c = n.styles.zIndex.order;
                if (c < 0) {
                    var f = 0;
                    l.negativeZIndex.some(function(p, g) {
                        return c > p.element.container.styles.zIndex.order ? (f = g,
                        !1) : f > 0
                    }),
                    l.negativeZIndex.splice(f, 0, u)
                } else if (c > 0) {
                    var w = 0;
                    l.positiveZIndex.some(function(p, g) {
                        return c >= p.element.container.styles.zIndex.order ? (w = g + 1,
                        !1) : w > 0
                    }),
                    l.positiveZIndex.splice(w, 0, u)
                } else
                    l.zeroOrAutoZIndexOrTransformedOrOpacity.push(u)
            } else
                n.styles.isFloating() ? l.nonPositionedFloats.push(u) : l.nonPositionedInlineLevel.push(u);
            Hu(s, u, i ? u : t, a)
        } else
            n.styles.isInlineLevel() ? e.inlineLevel.push(s) : e.nonInlineLevel.push(s),
            Hu(s, e, t, a);
        vA(n.flags, 8) && c0(n, a)
    })
}
  , c0 = function(A, e) {
    for (var t = A instanceof Eu ? A.start : 1, r = A instanceof Eu ? A.reversed : !1, n = 0; n < e.length; n++) {
        var i = e[n];
        i.container instanceof Zh && typeof i.container.value == "number" && i.container.value !== 0 && (t = i.container.value),
        i.listValue = Wc(t, i.container.styles.listStyleType, !0),
        t += r ? -1 : 1
    }
}
  , JH = function(A) {
    var e = new u0(A,null)
      , t = new l0(e)
      , r = [];
    return Hu(e, t, t, r),
    c0(e.container, r),
    t
}
  , xd = function(A, e) {
    switch (e) {
    case 0:
        return Ee(A.topLeftBorderBox, A.topLeftPaddingBox, A.topRightBorderBox, A.topRightPaddingBox);
    case 1:
        return Ee(A.topRightBorderBox, A.topRightPaddingBox, A.bottomRightBorderBox, A.bottomRightPaddingBox);
    case 2:
        return Ee(A.bottomRightBorderBox, A.bottomRightPaddingBox, A.bottomLeftBorderBox, A.bottomLeftPaddingBox);
    case 3:
    default:
        return Ee(A.bottomLeftBorderBox, A.bottomLeftPaddingBox, A.topLeftBorderBox, A.topLeftPaddingBox)
    }
}
  , $H = function(A, e) {
    switch (e) {
    case 0:
        return Ee(A.topLeftBorderBox, A.topLeftBorderDoubleOuterBox, A.topRightBorderBox, A.topRightBorderDoubleOuterBox);
    case 1:
        return Ee(A.topRightBorderBox, A.topRightBorderDoubleOuterBox, A.bottomRightBorderBox, A.bottomRightBorderDoubleOuterBox);
    case 2:
        return Ee(A.bottomRightBorderBox, A.bottomRightBorderDoubleOuterBox, A.bottomLeftBorderBox, A.bottomLeftBorderDoubleOuterBox);
    case 3:
    default:
        return Ee(A.bottomLeftBorderBox, A.bottomLeftBorderDoubleOuterBox, A.topLeftBorderBox, A.topLeftBorderDoubleOuterBox)
    }
}
  , YH = function(A, e) {
    switch (e) {
    case 0:
        return Ee(A.topLeftBorderDoubleInnerBox, A.topLeftPaddingBox, A.topRightBorderDoubleInnerBox, A.topRightPaddingBox);
    case 1:
        return Ee(A.topRightBorderDoubleInnerBox, A.topRightPaddingBox, A.bottomRightBorderDoubleInnerBox, A.bottomRightPaddingBox);
    case 2:
        return Ee(A.bottomRightBorderDoubleInnerBox, A.bottomRightPaddingBox, A.bottomLeftBorderDoubleInnerBox, A.bottomLeftPaddingBox);
    case 3:
    default:
        return Ee(A.bottomLeftBorderDoubleInnerBox, A.bottomLeftPaddingBox, A.topLeftBorderDoubleInnerBox, A.topLeftPaddingBox)
    }
}
  , jH = function(A, e) {
    switch (e) {
    case 0:
        return go(A.topLeftBorderStroke, A.topRightBorderStroke);
    case 1:
        return go(A.topRightBorderStroke, A.bottomRightBorderStroke);
    case 2:
        return go(A.bottomRightBorderStroke, A.bottomLeftBorderStroke);
    case 3:
    default:
        return go(A.bottomLeftBorderStroke, A.topLeftBorderStroke)
    }
}
  , go = function(A, e) {
    var t = [];
    return me(A) ? t.push(A.subdivide(.5, !1)) : t.push(A),
    me(e) ? t.push(e.subdivide(.5, !0)) : t.push(e),
    t
}
  , Ee = function(A, e, t, r) {
    var n = [];
    return me(A) ? n.push(A.subdivide(.5, !1)) : n.push(A),
    me(t) ? n.push(t.subdivide(.5, !0)) : n.push(t),
    me(r) ? n.push(r.subdivide(.5, !0).reverse()) : n.push(r),
    me(e) ? n.push(e.subdivide(.5, !1).reverse()) : n.push(e),
    n
}
  , f0 = function(A) {
    var e = A.bounds
      , t = A.styles;
    return e.add(t.borderLeftWidth, t.borderTopWidth, -(t.borderRightWidth + t.borderLeftWidth), -(t.borderTopWidth + t.borderBottomWidth))
}
  , ws = function(A) {
    var e = A.styles
      , t = A.bounds
      , r = Z(e.paddingLeft, t.width)
      , n = Z(e.paddingRight, t.width)
      , i = Z(e.paddingTop, t.width)
      , o = Z(e.paddingBottom, t.width);
    return t.add(r + e.borderLeftWidth, i + e.borderTopWidth, -(e.borderRightWidth + e.borderLeftWidth + r + n), -(e.borderTopWidth + e.borderBottomWidth + i + o))
}
  , ZH = function(A, e) {
    return A === 0 ? e.bounds : A === 2 ? ws(e) : f0(e)
}
  , qH = function(A, e) {
    return A === 0 ? e.bounds : A === 2 ? ws(e) : f0(e)
}
  , fl = function(A, e, t) {
    var r = ZH(vr(A.styles.backgroundOrigin, e), A)
      , n = qH(vr(A.styles.backgroundClip, e), A)
      , i = AI(vr(A.styles.backgroundSize, e), t, r)
      , o = i[0]
      , s = i[1]
      , a = Ln(vr(A.styles.backgroundPosition, e), r.width - o, r.height - s)
      , l = eI(vr(A.styles.backgroundRepeat, e), a, i, r, n)
      , u = Math.round(r.left + a[0])
      , c = Math.round(r.top + a[1]);
    return [l, u, c, o, s]
}
  , Fr = function(A) {
    return fA(A) && A.value === Wr.AUTO
}
  , po = function(A) {
    return typeof A == "number"
}
  , AI = function(A, e, t) {
    var r = e[0]
      , n = e[1]
      , i = e[2]
      , o = A[0]
      , s = A[1];
    if (!o)
        return [0, 0];
    if (QA(o) && s && QA(s))
        return [Z(o, t.width), Z(s, t.height)];
    var a = po(i);
    if (fA(o) && (o.value === Wr.CONTAIN || o.value === Wr.COVER)) {
        if (po(i)) {
            var l = t.width / t.height;
            return l < i != (o.value === Wr.COVER) ? [t.width, t.width / i] : [t.height * i, t.height]
        }
        return [t.width, t.height]
    }
    var u = po(r)
      , c = po(n)
      , f = u || c;
    if (Fr(o) && (!s || Fr(s))) {
        if (u && c)
            return [r, n];
        if (!a && !f)
            return [t.width, t.height];
        if (f && a) {
            var w = u ? r : n * i
              , p = c ? n : r / i;
            return [w, p]
        }
        var g = u ? r : t.width
          , v = c ? n : t.height;
        return [g, v]
    }
    if (a) {
        var d = 0
          , B = 0;
        return QA(o) ? d = Z(o, t.width) : QA(s) && (B = Z(s, t.height)),
        Fr(o) ? d = B * i : (!s || Fr(s)) && (B = d / i),
        [d, B]
    }
    var h = null
      , Q = null;
    if (QA(o) ? h = Z(o, t.width) : s && QA(s) && (Q = Z(s, t.height)),
    h !== null && (!s || Fr(s)) && (Q = u && c ? h / r * n : t.height),
    Q !== null && Fr(o) && (h = u && c ? Q / n * r : t.width),
    h !== null && Q !== null)
        return [h, Q];
    throw new Error("Unable to calculate background-size for element")
}
  , vr = function(A, e) {
    var t = A[e];
    return typeof t > "u" ? A[0] : t
}
  , eI = function(A, e, t, r, n) {
    var i = e[0]
      , o = e[1]
      , s = t[0]
      , a = t[1];
    switch (A) {
    case 2:
        return [new x(Math.round(r.left),Math.round(r.top + o)), new x(Math.round(r.left + r.width),Math.round(r.top + o)), new x(Math.round(r.left + r.width),Math.round(a + r.top + o)), new x(Math.round(r.left),Math.round(a + r.top + o))];
    case 3:
        return [new x(Math.round(r.left + i),Math.round(r.top)), new x(Math.round(r.left + i + s),Math.round(r.top)), new x(Math.round(r.left + i + s),Math.round(r.height + r.top)), new x(Math.round(r.left + i),Math.round(r.height + r.top))];
    case 1:
        return [new x(Math.round(r.left + i),Math.round(r.top + o)), new x(Math.round(r.left + i + s),Math.round(r.top + o)), new x(Math.round(r.left + i + s),Math.round(r.top + o + a)), new x(Math.round(r.left + i),Math.round(r.top + o + a))];
    default:
        return [new x(Math.round(n.left),Math.round(n.top)), new x(Math.round(n.left + n.width),Math.round(n.top)), new x(Math.round(n.left + n.width),Math.round(n.height + n.top)), new x(Math.round(n.left),Math.round(n.height + n.top))]
    }
}
  , tI = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
  , Sd = "Hidden Text"
  , rI = function() {
    function A(e) {
        this._data = {},
        this._document = e
    }
    return A.prototype.parseMetrics = function(e, t) {
        var r = this._document.createElement("div")
          , n = this._document.createElement("img")
          , i = this._document.createElement("span")
          , o = this._document.body;
        r.style.visibility = "hidden",
        r.style.fontFamily = e,
        r.style.fontSize = t,
        r.style.margin = "0",
        r.style.padding = "0",
        r.style.whiteSpace = "nowrap",
        o.appendChild(r),
        n.src = tI,
        n.width = 1,
        n.height = 1,
        n.style.margin = "0",
        n.style.padding = "0",
        n.style.verticalAlign = "baseline",
        i.style.fontFamily = e,
        i.style.fontSize = t,
        i.style.margin = "0",
        i.style.padding = "0",
        i.appendChild(this._document.createTextNode(Sd)),
        r.appendChild(i),
        r.appendChild(n);
        var s = n.offsetTop - i.offsetTop + 2;
        r.removeChild(i),
        r.appendChild(this._document.createTextNode(Sd)),
        r.style.lineHeight = "normal",
        n.style.verticalAlign = "super";
        var a = n.offsetTop - r.offsetTop + 2;
        return o.removeChild(r),
        {
            baseline: s,
            middle: a
        }
    }
    ,
    A.prototype.getMetrics = function(e, t) {
        var r = e + " " + t;
        return typeof this._data[r] > "u" && (this._data[r] = this.parseMetrics(e, t)),
        this._data[r]
    }
    ,
    A
}()
  , B0 = function() {
    function A(e, t) {
        this.context = e,
        this.options = t
    }
    return A
}()
  , nI = 1e4;
(function(A) {
    Ne(e, A);
    function e(t, r) {
        var n = A.call(this, t, r) || this;
        return n._activeEffects = [],
        n.canvas = r.canvas ? r.canvas : document.createElement("canvas"),
        n.ctx = n.canvas.getContext("2d"),
        r.canvas || (n.canvas.width = Math.floor(r.width * r.scale),
        n.canvas.height = Math.floor(r.height * r.scale),
        n.canvas.style.width = r.width + "px",
        n.canvas.style.height = r.height + "px"),
        n.fontMetrics = new rI(document),
        n.ctx.scale(n.options.scale, n.options.scale),
        n.ctx.translate(-r.x, -r.y),
        n.ctx.textBaseline = "bottom",
        n._activeEffects = [],
        n.context.logger.debug("Canvas renderer initialized (" + r.width + "x" + r.height + ") with scale " + r.scale),
        n
    }
    return e.prototype.applyEffects = function(t) {
        for (var r = this; this._activeEffects.length; )
            this.popEffect();
        t.forEach(function(n) {
            return r.applyEffect(n)
        })
    }
    ,
    e.prototype.applyEffect = function(t) {
        this.ctx.save(),
        zH(t) && (this.ctx.globalAlpha = t.opacity),
        XH(t) && (this.ctx.translate(t.offsetX, t.offsetY),
        this.ctx.transform(t.matrix[0], t.matrix[1], t.matrix[2], t.matrix[3], t.matrix[4], t.matrix[5]),
        this.ctx.translate(-t.offsetX, -t.offsetY)),
        a0(t) && (this.path(t.path),
        this.ctx.clip()),
        this._activeEffects.push(t)
    }
    ,
    e.prototype.popEffect = function() {
        this._activeEffects.pop(),
        this.ctx.restore()
    }
    ,
    e.prototype.renderStack = function(t) {
        return he(this, void 0, void 0, function() {
            var r;
            return Ae(this, function(n) {
                switch (n.label) {
                case 0:
                    return r = t.element.container.styles,
                    r.isVisible() ? [4, this.renderStackContent(t)] : [3, 2];
                case 1:
                    n.sent(),
                    n.label = 2;
                case 2:
                    return [2]
                }
            })
        })
    }
    ,
    e.prototype.renderNode = function(t) {
        return he(this, void 0, void 0, function() {
            return Ae(this, function(r) {
                switch (r.label) {
                case 0:
                    if (vA(t.container.flags, 16))
                        debugger ;return t.container.styles.isVisible() ? [4, this.renderNodeBackgroundAndBorders(t)] : [3, 3];
                case 1:
                    return r.sent(),
                    [4, this.renderNodeContent(t)];
                case 2:
                    r.sent(),
                    r.label = 3;
                case 3:
                    return [2]
                }
            })
        })
    }
    ,
    e.prototype.renderTextWithLetterSpacing = function(t, r, n) {
        var i = this;
        if (r === 0)
            this.ctx.fillText(t.text, t.bounds.left, t.bounds.top + n);
        else {
            var o = Xc(t.text);
            o.reduce(function(s, a) {
                return i.ctx.fillText(a, s, t.bounds.top + n),
                s + i.ctx.measureText(a).width
            }, t.bounds.left)
        }
    }
    ,
    e.prototype.createFontStyle = function(t) {
        var r = t.fontVariant.filter(function(o) {
            return o === "normal" || o === "small-caps"
        }).join("")
          , n = lI(t.fontFamily).join(", ")
          , i = Ei(t.fontSize) ? "" + t.fontSize.number + t.fontSize.unit : t.fontSize.number + "px";
        return [[t.fontStyle, r, t.fontWeight, i, n].join(" "), n, i]
    }
    ,
    e.prototype.renderTextNode = function(t, r) {
        return he(this, void 0, void 0, function() {
            var n, i, o, s, a, l, u, c, f = this;
            return Ae(this, function(w) {
                return n = this.createFontStyle(r),
                i = n[0],
                o = n[1],
                s = n[2],
                this.ctx.font = i,
                this.ctx.direction = r.direction === 1 ? "rtl" : "ltr",
                this.ctx.textAlign = "left",
                this.ctx.textBaseline = "alphabetic",
                a = this.fontMetrics.getMetrics(o, s),
                l = a.baseline,
                u = a.middle,
                c = r.paintOrder,
                t.textBounds.forEach(function(p) {
                    c.forEach(function(g) {
                        switch (g) {
                        case 0:
                            f.ctx.fillStyle = HA(r.color),
                            f.renderTextWithLetterSpacing(p, r.letterSpacing, l);
                            var v = r.textShadow;
                            v.length && p.text.trim().length && (v.slice(0).reverse().forEach(function(d) {
                                f.ctx.shadowColor = HA(d.color),
                                f.ctx.shadowOffsetX = d.offsetX.number * f.options.scale,
                                f.ctx.shadowOffsetY = d.offsetY.number * f.options.scale,
                                f.ctx.shadowBlur = d.blur.number,
                                f.renderTextWithLetterSpacing(p, r.letterSpacing, l)
                            }),
                            f.ctx.shadowColor = "",
                            f.ctx.shadowOffsetX = 0,
                            f.ctx.shadowOffsetY = 0,
                            f.ctx.shadowBlur = 0),
                            r.textDecorationLine.length && (f.ctx.fillStyle = HA(r.textDecorationColor || r.color),
                            r.textDecorationLine.forEach(function(d) {
                                switch (d) {
                                case 1:
                                    f.ctx.fillRect(p.bounds.left, Math.round(p.bounds.top + l), p.bounds.width, 1);
                                    break;
                                case 2:
                                    f.ctx.fillRect(p.bounds.left, Math.round(p.bounds.top), p.bounds.width, 1);
                                    break;
                                case 3:
                                    f.ctx.fillRect(p.bounds.left, Math.ceil(p.bounds.top + u), p.bounds.width, 1);
                                    break
                                }
                            }));
                            break;
                        case 1:
                            r.webkitTextStrokeWidth && p.text.trim().length && (f.ctx.strokeStyle = HA(r.webkitTextStrokeColor),
                            f.ctx.lineWidth = r.webkitTextStrokeWidth,
                            f.ctx.lineJoin = window.chrome ? "miter" : "round",
                            f.ctx.strokeText(p.text, p.bounds.left, p.bounds.top + l)),
                            f.ctx.strokeStyle = "",
                            f.ctx.lineWidth = 0,
                            f.ctx.lineJoin = "miter";
                            break
                        }
                    })
                }),
                [2]
            })
        })
    }
    ,
    e.prototype.renderReplacedElement = function(t, r, n) {
        if (n && t.intrinsicWidth > 0 && t.intrinsicHeight > 0) {
            var i = ws(t)
              , o = hs(r);
            this.path(o),
            this.ctx.save(),
            this.ctx.clip(),
            this.ctx.drawImage(n, 0, 0, t.intrinsicWidth, t.intrinsicHeight, i.left, i.top, i.width, i.height),
            this.ctx.restore()
        }
    }
    ,
    e.prototype.renderNodeContent = function(t) {
        return he(this, void 0, void 0, function() {
            var r, n, i, o, s, a, B, B, l, u, c, f, Q, w, p, U, g, v, d, B, h, Q, U;
            return Ae(this, function(C) {
                switch (C.label) {
                case 0:
                    this.applyEffects(t.getEffects(4)),
                    r = t.container,
                    n = t.curves,
                    i = r.styles,
                    o = 0,
                    s = r.textNodes,
                    C.label = 1;
                case 1:
                    return o < s.length ? (a = s[o],
                    [4, this.renderTextNode(a, i)]) : [3, 4];
                case 2:
                    C.sent(),
                    C.label = 3;
                case 3:
                    return o++,
                    [3, 1];
                case 4:
                    if (!(r instanceof $h))
                        return [3, 8];
                    C.label = 5;
                case 5:
                    return C.trys.push([5, 7, , 8]),
                    [4, this.context.cache.match(r.src)];
                case 6:
                    return B = C.sent(),
                    this.renderReplacedElement(r, n, B),
                    [3, 8];
                case 7:
                    return C.sent(),
                    this.context.logger.error("Error loading image " + r.src),
                    [3, 8];
                case 8:
                    if (r instanceof Yh && this.renderReplacedElement(r, n, r.canvas),
                    !(r instanceof jh))
                        return [3, 12];
                    C.label = 9;
                case 9:
                    return C.trys.push([9, 11, , 12]),
                    [4, this.context.cache.match(r.svg)];
                case 10:
                    return B = C.sent(),
                    this.renderReplacedElement(r, n, B),
                    [3, 12];
                case 11:
                    return C.sent(),
                    this.context.logger.error("Error loading svg " + r.svg.substring(0, 255)),
                    [3, 12];
                case 12:
                    return r instanceof e0 && r.tree ? (l = new e(this.context,{
                        scale: this.options.scale,
                        backgroundColor: r.backgroundColor,
                        x: 0,
                        y: 0,
                        width: r.width,
                        height: r.height
                    }),
                    [4, l.render(r.tree)]) : [3, 14];
                case 13:
                    u = C.sent(),
                    r.width && r.height && this.ctx.drawImage(u, 0, 0, r.width, r.height, r.bounds.left, r.bounds.top, r.bounds.width, r.bounds.height),
                    C.label = 14;
                case 14:
                    if (r instanceof zc && (c = Math.min(r.bounds.width, r.bounds.height),
                    r.type === ds ? r.checked && (this.ctx.save(),
                    this.path([new x(r.bounds.left + c * .39363,r.bounds.top + c * .79), new x(r.bounds.left + c * .16,r.bounds.top + c * .5549), new x(r.bounds.left + c * .27347,r.bounds.top + c * .44071), new x(r.bounds.left + c * .39694,r.bounds.top + c * .5649), new x(r.bounds.left + c * .72983,r.bounds.top + c * .23), new x(r.bounds.left + c * .84,r.bounds.top + c * .34085), new x(r.bounds.left + c * .39363,r.bounds.top + c * .79)]),
                    this.ctx.fillStyle = HA(Ud),
                    this.ctx.fill(),
                    this.ctx.restore()) : r.type === gs && r.checked && (this.ctx.save(),
                    this.ctx.beginPath(),
                    this.ctx.arc(r.bounds.left + c / 2, r.bounds.top + c / 2, c / 4, 0, Math.PI * 2, !0),
                    this.ctx.fillStyle = HA(Ud),
                    this.ctx.fill(),
                    this.ctx.restore())),
                    iI(r) && r.value.length) {
                        switch (f = this.createFontStyle(i),
                        Q = f[0],
                        w = f[1],
                        p = this.fontMetrics.getMetrics(Q, w).baseline,
                        this.ctx.font = Q,
                        this.ctx.fillStyle = HA(i.color),
                        this.ctx.textBaseline = "alphabetic",
                        this.ctx.textAlign = sI(r.styles.textAlign),
                        U = ws(r),
                        g = 0,
                        r.styles.textAlign) {
                        case 1:
                            g += U.width / 2;
                            break;
                        case 2:
                            g += U.width;
                            break
                        }
                        v = U.add(g, 0, 0, -U.height / 2 + 1),
                        this.ctx.save(),
                        this.path([new x(U.left,U.top), new x(U.left + U.width,U.top), new x(U.left + U.width,U.top + U.height), new x(U.left,U.top + U.height)]),
                        this.ctx.clip(),
                        this.renderTextWithLetterSpacing(new zn(r.value,v), i.letterSpacing, p),
                        this.ctx.restore(),
                        this.ctx.textBaseline = "alphabetic",
                        this.ctx.textAlign = "left"
                    }
                    if (!vA(r.styles.display, 2048))
                        return [3, 20];
                    if (r.styles.listStyleImage === null)
                        return [3, 19];
                    if (d = r.styles.listStyleImage,
                    d.type !== 0)
                        return [3, 18];
                    B = void 0,
                    h = d.url,
                    C.label = 15;
                case 15:
                    return C.trys.push([15, 17, , 18]),
                    [4, this.context.cache.match(h)];
                case 16:
                    return B = C.sent(),
                    this.ctx.drawImage(B, r.bounds.left - (B.width + 10), r.bounds.top),
                    [3, 18];
                case 17:
                    return C.sent(),
                    this.context.logger.error("Error loading list-style-image " + h),
                    [3, 18];
                case 18:
                    return [3, 20];
                case 19:
                    t.listValue && r.styles.listStyleType !== -1 && (Q = this.createFontStyle(i)[0],
                    this.ctx.font = Q,
                    this.ctx.fillStyle = HA(i.color),
                    this.ctx.textBaseline = "middle",
                    this.ctx.textAlign = "right",
                    U = new sr(r.bounds.left,r.bounds.top + Z(r.styles.paddingTop, r.bounds.width),r.bounds.width,id(i.lineHeight, i.fontSize.number) / 2 + 1),
                    this.renderTextWithLetterSpacing(new zn(t.listValue,U), i.letterSpacing, id(i.lineHeight, i.fontSize.number) / 2 + 2),
                    this.ctx.textBaseline = "bottom",
                    this.ctx.textAlign = "left"),
                    C.label = 20;
                case 20:
                    return [2]
                }
            })
        })
    }
    ,
    e.prototype.renderStackContent = function(t) {
        return he(this, void 0, void 0, function() {
            var r, n, d, i, o, d, s, a, d, l, u, d, c, f, d, w, p, d, g, v, d;
            return Ae(this, function(B) {
                switch (B.label) {
                case 0:
                    if (vA(t.element.container.flags, 16))
                        debugger ;return [4, this.renderNodeBackgroundAndBorders(t.element)];
                case 1:
                    B.sent(),
                    r = 0,
                    n = t.negativeZIndex,
                    B.label = 2;
                case 2:
                    return r < n.length ? (d = n[r],
                    [4, this.renderStack(d)]) : [3, 5];
                case 3:
                    B.sent(),
                    B.label = 4;
                case 4:
                    return r++,
                    [3, 2];
                case 5:
                    return [4, this.renderNodeContent(t.element)];
                case 6:
                    B.sent(),
                    i = 0,
                    o = t.nonInlineLevel,
                    B.label = 7;
                case 7:
                    return i < o.length ? (d = o[i],
                    [4, this.renderNode(d)]) : [3, 10];
                case 8:
                    B.sent(),
                    B.label = 9;
                case 9:
                    return i++,
                    [3, 7];
                case 10:
                    s = 0,
                    a = t.nonPositionedFloats,
                    B.label = 11;
                case 11:
                    return s < a.length ? (d = a[s],
                    [4, this.renderStack(d)]) : [3, 14];
                case 12:
                    B.sent(),
                    B.label = 13;
                case 13:
                    return s++,
                    [3, 11];
                case 14:
                    l = 0,
                    u = t.nonPositionedInlineLevel,
                    B.label = 15;
                case 15:
                    return l < u.length ? (d = u[l],
                    [4, this.renderStack(d)]) : [3, 18];
                case 16:
                    B.sent(),
                    B.label = 17;
                case 17:
                    return l++,
                    [3, 15];
                case 18:
                    c = 0,
                    f = t.inlineLevel,
                    B.label = 19;
                case 19:
                    return c < f.length ? (d = f[c],
                    [4, this.renderNode(d)]) : [3, 22];
                case 20:
                    B.sent(),
                    B.label = 21;
                case 21:
                    return c++,
                    [3, 19];
                case 22:
                    w = 0,
                    p = t.zeroOrAutoZIndexOrTransformedOrOpacity,
                    B.label = 23;
                case 23:
                    return w < p.length ? (d = p[w],
                    [4, this.renderStack(d)]) : [3, 26];
                case 24:
                    B.sent(),
                    B.label = 25;
                case 25:
                    return w++,
                    [3, 23];
                case 26:
                    g = 0,
                    v = t.positiveZIndex,
                    B.label = 27;
                case 27:
                    return g < v.length ? (d = v[g],
                    [4, this.renderStack(d)]) : [3, 30];
                case 28:
                    B.sent(),
                    B.label = 29;
                case 29:
                    return g++,
                    [3, 27];
                case 30:
                    return [2]
                }
            })
        })
    }
    ,
    e.prototype.mask = function(t) {
        this.ctx.beginPath(),
        this.ctx.moveTo(0, 0),
        this.ctx.lineTo(this.canvas.width, 0),
        this.ctx.lineTo(this.canvas.width, this.canvas.height),
        this.ctx.lineTo(0, this.canvas.height),
        this.ctx.lineTo(0, 0),
        this.formatPath(t.slice(0).reverse()),
        this.ctx.closePath()
    }
    ,
    e.prototype.path = function(t) {
        this.ctx.beginPath(),
        this.formatPath(t),
        this.ctx.closePath()
    }
    ,
    e.prototype.formatPath = function(t) {
        var r = this;
        t.forEach(function(n, i) {
            var o = me(n) ? n.start : n;
            i === 0 ? r.ctx.moveTo(o.x, o.y) : r.ctx.lineTo(o.x, o.y),
            me(n) && r.ctx.bezierCurveTo(n.startControl.x, n.startControl.y, n.endControl.x, n.endControl.y, n.end.x, n.end.y)
        })
    }
    ,
    e.prototype.renderRepeat = function(t, r, n, i) {
        this.path(t),
        this.ctx.fillStyle = r,
        this.ctx.translate(n, i),
        this.ctx.fill(),
        this.ctx.translate(-n, -i)
    }
    ,
    e.prototype.resizeImage = function(t, r, n) {
        var i;
        if (t.width === r && t.height === n)
            return t;
        var o = (i = this.canvas.ownerDocument) !== null && i !== void 0 ? i : document
          , s = o.createElement("canvas");
        s.width = Math.max(1, r),
        s.height = Math.max(1, n);
        var a = s.getContext("2d");
        return a.drawImage(t, 0, 0, t.width, t.height, 0, 0, r, n),
        s
    }
    ,
    e.prototype.renderBackgroundImage = function(t) {
        return he(this, void 0, void 0, function() {
            var r, n, i, o, s, a;
            return Ae(this, function(l) {
                switch (l.label) {
                case 0:
                    r = t.styles.backgroundImage.length - 1,
                    n = function(u) {
                        var c, f, w, m, j, hA, M, V, y, p, m, j, hA, M, V, g, v, d, B, h, Q, U, C, F, y, H, m, R, N, M, V, UA, j, hA, I, D, O, Y, tA, de, FA, ge;
                        return Ae(this, function(EA) {
                            switch (EA.label) {
                            case 0:
                                if (u.type !== 0)
                                    return [3, 5];
                                c = void 0,
                                f = u.url,
                                EA.label = 1;
                            case 1:
                                return EA.trys.push([1, 3, , 4]),
                                [4, i.context.cache.match(f)];
                            case 2:
                                return c = EA.sent(),
                                [3, 4];
                            case 3:
                                return EA.sent(),
                                i.context.logger.error("Error loading background-image " + f),
                                [3, 4];
                            case 4:
                                return c && (w = fl(t, r, [c.width, c.height, c.width / c.height]),
                                m = w[0],
                                j = w[1],
                                hA = w[2],
                                M = w[3],
                                V = w[4],
                                y = i.ctx.createPattern(i.resizeImage(c, M, V), "repeat"),
                                i.renderRepeat(m, y, j, hA)),
                                [3, 6];
                            case 5:
                                s1(u) ? (p = fl(t, r, [null, null, null]),
                                m = p[0],
                                j = p[1],
                                hA = p[2],
                                M = p[3],
                                V = p[4],
                                g = t1(u.angle, M, V),
                                v = g[0],
                                d = g[1],
                                B = g[2],
                                h = g[3],
                                Q = g[4],
                                U = document.createElement("canvas"),
                                U.width = M,
                                U.height = V,
                                C = U.getContext("2d"),
                                F = C.createLinearGradient(d, h, B, Q),
                                rd(u.stops, v).forEach(function(pe) {
                                    return F.addColorStop(pe.stop, HA(pe.color))
                                }),
                                C.fillStyle = F,
                                C.fillRect(0, 0, M, V),
                                M > 0 && V > 0 && (y = i.ctx.createPattern(U, "repeat"),
                                i.renderRepeat(m, y, j, hA))) : a1(u) && (H = fl(t, r, [null, null, null]),
                                m = H[0],
                                R = H[1],
                                N = H[2],
                                M = H[3],
                                V = H[4],
                                UA = u.position.length === 0 ? [Pc] : u.position,
                                j = Z(UA[0], M),
                                hA = Z(UA[UA.length - 1], V),
                                I = r1(u, j, hA, M, V),
                                D = I[0],
                                O = I[1],
                                D > 0 && O > 0 && (Y = i.ctx.createRadialGradient(R + j, N + hA, 0, R + j, N + hA, D),
                                rd(u.stops, D * 2).forEach(function(pe) {
                                    return Y.addColorStop(pe.stop, HA(pe.color))
                                }),
                                i.path(m),
                                i.ctx.fillStyle = Y,
                                D !== O ? (tA = t.bounds.left + .5 * t.bounds.width,
                                de = t.bounds.top + .5 * t.bounds.height,
                                FA = O / D,
                                ge = 1 / FA,
                                i.ctx.save(),
                                i.ctx.translate(tA, de),
                                i.ctx.transform(1, 0, 0, FA, 0, 0),
                                i.ctx.translate(-tA, -de),
                                i.ctx.fillRect(R, ge * (N - de) + de, M, V * ge),
                                i.ctx.restore()) : i.ctx.fill())),
                                EA.label = 6;
                            case 6:
                                return r--,
                                [2]
                            }
                        })
                    }
                    ,
                    i = this,
                    o = 0,
                    s = t.styles.backgroundImage.slice(0).reverse(),
                    l.label = 1;
                case 1:
                    return o < s.length ? (a = s[o],
                    [5, n(a)]) : [3, 4];
                case 2:
                    l.sent(),
                    l.label = 3;
                case 3:
                    return o++,
                    [3, 1];
                case 4:
                    return [2]
                }
            })
        })
    }
    ,
    e.prototype.renderSolidBorder = function(t, r, n) {
        return he(this, void 0, void 0, function() {
            return Ae(this, function(i) {
                return this.path(xd(n, r)),
                this.ctx.fillStyle = HA(t),
                this.ctx.fill(),
                [2]
            })
        })
    }
    ,
    e.prototype.renderDoubleBorder = function(t, r, n, i) {
        return he(this, void 0, void 0, function() {
            var o, s;
            return Ae(this, function(a) {
                switch (a.label) {
                case 0:
                    return r < 3 ? [4, this.renderSolidBorder(t, n, i)] : [3, 2];
                case 1:
                    return a.sent(),
                    [2];
                case 2:
                    return o = $H(i, n),
                    this.path(o),
                    this.ctx.fillStyle = HA(t),
                    this.ctx.fill(),
                    s = YH(i, n),
                    this.path(s),
                    this.ctx.fill(),
                    [2]
                }
            })
        })
    }
    ,
    e.prototype.renderNodeBackgroundAndBorders = function(t) {
        return he(this, void 0, void 0, function() {
            var r, n, i, o, s, a, l, u, c = this;
            return Ae(this, function(f) {
                switch (f.label) {
                case 0:
                    return this.applyEffects(t.getEffects(2)),
                    r = t.container.styles,
                    n = !zr(r.backgroundColor) || r.backgroundImage.length,
                    i = [{
                        style: r.borderTopStyle,
                        color: r.borderTopColor,
                        width: r.borderTopWidth
                    }, {
                        style: r.borderRightStyle,
                        color: r.borderRightColor,
                        width: r.borderRightWidth
                    }, {
                        style: r.borderBottomStyle,
                        color: r.borderBottomColor,
                        width: r.borderBottomWidth
                    }, {
                        style: r.borderLeftStyle,
                        color: r.borderLeftColor,
                        width: r.borderLeftWidth
                    }],
                    o = oI(vr(r.backgroundClip, 0), t.curves),
                    n || r.boxShadow.length ? (this.ctx.save(),
                    this.path(o),
                    this.ctx.clip(),
                    zr(r.backgroundColor) || (this.ctx.fillStyle = HA(r.backgroundColor),
                    this.ctx.fill()),
                    [4, this.renderBackgroundImage(t.container)]) : [3, 2];
                case 1:
                    f.sent(),
                    this.ctx.restore(),
                    r.boxShadow.slice(0).reverse().forEach(function(w) {
                        c.ctx.save();
                        var p = ps(t.curves)
                          , g = w.inset ? 0 : nI
                          , v = WH(p, -g + (w.inset ? 1 : -1) * w.spread.number, (w.inset ? 1 : -1) * w.spread.number, w.spread.number * (w.inset ? -2 : 2), w.spread.number * (w.inset ? -2 : 2));
                        w.inset ? (c.path(p),
                        c.ctx.clip(),
                        c.mask(v)) : (c.mask(p),
                        c.ctx.clip(),
                        c.path(v)),
                        c.ctx.shadowOffsetX = w.offsetX.number + g,
                        c.ctx.shadowOffsetY = w.offsetY.number,
                        c.ctx.shadowColor = HA(w.color),
                        c.ctx.shadowBlur = w.blur.number,
                        c.ctx.fillStyle = w.inset ? HA(w.color) : "rgba(0,0,0,1)",
                        c.ctx.fill(),
                        c.ctx.restore()
                    }),
                    f.label = 2;
                case 2:
                    s = 0,
                    a = 0,
                    l = i,
                    f.label = 3;
                case 3:
                    return a < l.length ? (u = l[a],
                    u.style !== 0 && !zr(u.color) && u.width > 0 ? u.style !== 2 ? [3, 5] : [4, this.renderDashedDottedBorder(u.color, u.width, s, t.curves, 2)] : [3, 11]) : [3, 13];
                case 4:
                    return f.sent(),
                    [3, 11];
                case 5:
                    return u.style !== 3 ? [3, 7] : [4, this.renderDashedDottedBorder(u.color, u.width, s, t.curves, 3)];
                case 6:
                    return f.sent(),
                    [3, 11];
                case 7:
                    return u.style !== 4 ? [3, 9] : [4, this.renderDoubleBorder(u.color, u.width, s, t.curves)];
                case 8:
                    return f.sent(),
                    [3, 11];
                case 9:
                    return [4, this.renderSolidBorder(u.color, s, t.curves)];
                case 10:
                    f.sent(),
                    f.label = 11;
                case 11:
                    s++,
                    f.label = 12;
                case 12:
                    return a++,
                    [3, 3];
                case 13:
                    return [2]
                }
            })
        })
    }
    ,
    e.prototype.renderDashedDottedBorder = function(t, r, n, i, o) {
        return he(this, void 0, void 0, function() {
            var s, a, l, u, c, f, w, p, g, v, d, B, h, Q, U, C, U, C;
            return Ae(this, function(F) {
                return this.ctx.save(),
                s = jH(i, n),
                a = xd(i, n),
                o === 2 && (this.path(a),
                this.ctx.clip()),
                me(a[0]) ? (l = a[0].start.x,
                u = a[0].start.y) : (l = a[0].x,
                u = a[0].y),
                me(a[1]) ? (c = a[1].end.x,
                f = a[1].end.y) : (c = a[1].x,
                f = a[1].y),
                n === 0 || n === 2 ? w = Math.abs(l - c) : w = Math.abs(u - f),
                this.ctx.beginPath(),
                o === 3 ? this.formatPath(s) : this.formatPath(a.slice(0, 2)),
                p = r < 3 ? r * 3 : r * 2,
                g = r < 3 ? r * 2 : r,
                o === 3 && (p = r,
                g = r),
                v = !0,
                w <= p * 2 ? v = !1 : w <= p * 2 + g ? (d = w / (2 * p + g),
                p *= d,
                g *= d) : (B = Math.floor((w + g) / (p + g)),
                h = (w - B * p) / (B - 1),
                Q = (w - (B + 1) * p) / B,
                g = Q <= 0 || Math.abs(g - h) < Math.abs(g - Q) ? h : Q),
                v && (o === 3 ? this.ctx.setLineDash([0, p + g]) : this.ctx.setLineDash([p, g])),
                o === 3 ? (this.ctx.lineCap = "round",
                this.ctx.lineWidth = r) : this.ctx.lineWidth = r * 2 + 1.1,
                this.ctx.strokeStyle = HA(t),
                this.ctx.stroke(),
                this.ctx.setLineDash([]),
                o === 2 && (me(a[0]) && (U = a[3],
                C = a[0],
                this.ctx.beginPath(),
                this.formatPath([new x(U.end.x,U.end.y), new x(C.start.x,C.start.y)]),
                this.ctx.stroke()),
                me(a[1]) && (U = a[1],
                C = a[2],
                this.ctx.beginPath(),
                this.formatPath([new x(U.end.x,U.end.y), new x(C.start.x,C.start.y)]),
                this.ctx.stroke())),
                this.ctx.restore(),
                [2]
            })
        })
    }
    ,
    e.prototype.render = function(t) {
        return he(this, void 0, void 0, function() {
            var r;
            return Ae(this, function(n) {
                switch (n.label) {
                case 0:
                    return this.options.backgroundColor && (this.ctx.fillStyle = HA(this.options.backgroundColor),
                    this.ctx.fillRect(this.options.x, this.options.y, this.options.width, this.options.height)),
                    r = JH(t),
                    [4, this.renderStack(r)];
                case 1:
                    return n.sent(),
                    this.applyEffects([]),
                    [2, this.canvas]
                }
            })
        })
    }
    ,
    e
}
)(B0);
var iI = function(A) {
    return A instanceof A0 || A instanceof qh ? !0 : A instanceof zc && A.type !== gs && A.type !== ds
}
  , oI = function(A, e) {
    switch (A) {
    case 0:
        return ps(e);
    case 2:
        return PH(e);
    case 1:
    default:
        return hs(e)
    }
}
  , sI = function(A) {
    switch (A) {
    case 1:
        return "center";
    case 2:
        return "right";
    case 0:
    default:
        return "left"
    }
}
  , aI = ["-apple-system", "system-ui"]
  , lI = function(A) {
    return /iPhone OS 15_(0|1)/.test(window.navigator.userAgent) ? A.filter(function(e) {
        return aI.indexOf(e) === -1
    }) : A
};
(function(A) {
    Ne(e, A);
    function e(t, r) {
        var n = A.call(this, t, r) || this;
        return n.canvas = r.canvas ? r.canvas : document.createElement("canvas"),
        n.ctx = n.canvas.getContext("2d"),
        n.options = r,
        n.canvas.width = Math.floor(r.width * r.scale),
        n.canvas.height = Math.floor(r.height * r.scale),
        n.canvas.style.width = r.width + "px",
        n.canvas.style.height = r.height + "px",
        n.ctx.scale(n.options.scale, n.options.scale),
        n.ctx.translate(-r.x, -r.y),
        n.context.logger.debug("EXPERIMENTAL ForeignObject renderer initialized (" + r.width + "x" + r.height + " at " + r.x + "," + r.y + ") with scale " + r.scale),
        n
    }
    return e.prototype.render = function(t) {
        return he(this, void 0, void 0, function() {
            var r, n;
            return Ae(this, function(i) {
                switch (i.label) {
                case 0:
                    return r = yu(this.options.width * this.options.scale, this.options.height * this.options.scale, this.options.scale, this.options.scale, t),
                    [4, uI(r)];
                case 1:
                    return n = i.sent(),
                    this.options.backgroundColor && (this.ctx.fillStyle = HA(this.options.backgroundColor),
                    this.ctx.fillRect(0, 0, this.options.width * this.options.scale, this.options.height * this.options.scale)),
                    this.ctx.drawImage(n, -this.options.x * this.options.scale, -this.options.y * this.options.scale),
                    [2, this.canvas]
                }
            })
        })
    }
    ,
    e
}
)(B0);
var uI = function(A) {
    return new Promise(function(e, t) {
        var r = new Image;
        r.onload = function() {
            e(r)
        }
        ,
        r.onerror = t,
        r.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(A))
    }
    )
};
typeof window < "u" && NH.setContext(window);
function cI(A) {
    const e = T.useRef(null);
    return S.jsxs("div", {
        children: [S.jsxs(Km, {
            ref: e,
            className: "controllerClass",
            style: {
                backgroundSize: "cover",
                backgroundPosition: "center",
                position: "relative"
            },
            children: [S.jsx("div", {
                className: "imageClassGeneral",
                style: {
                    backgroundImage: `url(${A.image})`,
                    backgroundSize: "cover",
                    position: "absolute",
                    top: "1%",
                    right: "1%"
                }
            }), S.jsx("div", {
                className: "frameClass",
                style: {
                    backgroundImage: `url(${A.frame})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "absolute",
                    bottom: "0",
                    right: "0"
                }
            }), A.text && S.jsx("div", {
                className: "box_font",
                style: {
                    boxSizing: "border-box",
                    backgroundColor: "transparent",
                    position: "absolute",
                    color: "white",
                    width: "67%",
                    height: "19.5%",
                    left: "29.5%",
                    bottom: "7.5%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "flex-start",
                    padding: "0.5em",
                    textAlign: "left",
                    fontSize: "1em"
                },
                children: !A.size && S.jsx("em", {
                    style: {
                        margin: "0",
                        padding: "0"
                    },
                    children: S.jsx("strong", {
                        children: A.text
                    })
                })
            }), S.jsx("div", {
                style: {
                    width: "54%",
                    height: "3.5%",
                    position: "absolute",
                    right: "0",
                    bottom: "0",
                    fontSize: "0.5em",
                    textAlign: "center",
                    color: "#050a30"
                },
                children: "Designed by E K Brand Consult (c) 2024"
            })]
        }), S.jsx("br", {}), S.jsx("br", {})]
    })
}
function fI() {
    const [A,e] = T.useState(null)
      , [t,r] = T.useState(!1)
      , i = [["Of course, I am an Okatakyie. I have a unique number for life."], ["Of course, I am an Okatakyie. Nothing intimidates me."], ["I am an Okatakyie. Ever reliable"], ["I am an Okatakyie. Santensberg trained."]].map(a => S.jsx(cI, {
        image: A,
        frame: lv,
        text: a
    }))
      , o = a => {
        const l = a.target.files[0]
          , u = new FileReader;
        u.onload = c => {
            e(c.target.result)
        }
        ,
        u.readAsDataURL(l)
    }
    ;
    function s() {
        r(!t)
    }
    return S.jsxs("div", {
        className: "appClass",
        children: [S.jsx("img", {
            src: uv,
            style: {
                width: "50%",
                paddingTop: "10%"
            }
        }), S.jsxs("div", {
            style: {
                width: "90%"
            },
            children: [S.jsx("br", {}), S.jsx("br", {}), S.jsx("br", {}), S.jsx("br", {}), S.jsxs("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    margin: "5%",
                    padding: "0px "
                },
                children: [S.jsx("strong", {
                    children: "Step 1:"
                }), S.jsxs("p", {
                    children: ["Upload your Image ", S.jsx("br", {}), " ", S.jsx("em", {
                        children: "(for best results, use square images)"
                    })]
                }), S.jsx("strong", {
                    children: "Step 2:"
                }), S.jsx("p", {
                    children: "Scroll to the desired artwork"
                }), S.jsx("strong", {
                    children: "Step 3:"
                }), " ", S.jsx("p", {
                    children: "Take a screenshot"
                }), S.jsx("strong", {
                    children: "Step 4:"
                }), " ", S.jsx("p", {
                    children: "Voila! Edit the screenshot as desired."
                })]
            }), S.jsxs("div", {
                style: {
                    backgroundColor: "whitesmoke",
                    padding: "1em 0",
                    color: "#050a30"
                },
                children: [S.jsx("strong", {
                    children: "Need Help?"
                }), S.jsxs("p", {
                    children: ["Contact the developer by clicking the icon below:", S.jsx("br", {}), S.jsx("a", {
                        href: "https://api.whatsapp.com/send?phone=233558182017",
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center"
                        },
                        children: S.jsx("div", {
                            style: {
                                backgroundImage: `url(${DB})`,
                                backgroundSize: "cover",
                                width: "50px",
                                aspectRatio: "1/1"
                            }
                        })
                    })]
                })]
            }), S.jsx("br", {}), S.jsx("input", {
                type: "file",
                onChange: o
            }), S.jsx("br", {}), S.jsx("br", {}), A && S.jsx(av, {
                onClick: s,
                children: t ? "View by Captions" : "View by Year Group"
            }), t && S.jsxs("div", {
                children: [S.jsx("h2", {
                    children: "Please scroll down the the frame that corresponds with your year of graduation"
                }), S.jsx("div", {
                    children: i
                })]
            }), !t && S.jsxs("div", {
                children: [S.jsx("h3", {
                    children: "Okatakyie"
                }), S.jsx("div", {
                    children: i
                })]
            })]
        }), S.jsxs("div", {
            style: {
                paddingBottom: "10%",
                backgroundColor: "#050a30",
                width: "100%",
                color: "white",
                display: "flex",
                flexDirection: "column",
                justifyContentL: "center",
                alignItems: "center"
            },
            children: [S.jsx("p", {
                children: "Copyright (r) 2024 - E K Brand Consult"
            }), S.jsxs("p", {
                children: [S.jsx("strong", {
                    children: "Need Help?"
                }), S.jsxs("p", {
                    children: ["Contact the developer here:", S.jsx("br", {}), S.jsx("a", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            alignItems: "center"
                        },
                        href: "https://api.whatsapp.com/send?phone=233558182017",
                        children: S.jsx("div", {
                            style: {
                                backgroundImage: `url(${DB})`,
                                backgroundSize: "cover",
                                width: "50px",
                                aspectRatio: "1/1"
                            }
                        })
                    })]
                })]
            })]
        })]
    })
}
Bl.createRoot(document.getElementById("root")).render(S.jsx(Xt.StrictMode, {
    children: S.jsx(fI, {})
}));
