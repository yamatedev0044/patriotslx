var Vh = (e) => {
  throw TypeError(e);
};
var bS = (e, t) => () => (t || e((t = { exports: {} }).exports, t), t.exports);
var eu = (e, t, n) => t.has(e) || Vh("Cannot " + n);
var M = (e, t, n) => (
    eu(e, t, "read from private field"), n ? n.call(e) : t.get(e)
  ),
  se = (e, t, n) =>
    t.has(e)
      ? Vh("Cannot add the same private member more than once")
      : t instanceof WeakSet
      ? t.add(e)
      : t.set(e, n),
  Z = (e, t, n, r) => (
    eu(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n
  ),
  $e = (e, t, n) => (eu(e, t, "access private method"), n);
var Ds = (e, t, n, r) => ({
  set _(i) {
    Z(e, t, i, n);
  },
  get _() {
    return M(e, t, r);
  },
});
var zD = bS((XD, As) => {
  function ES(e, t) {
    for (var n = 0; n < t.length; n++) {
      const r = t[n];
      if (typeof r != "string" && !Array.isArray(r)) {
        for (const i in r)
          if (i !== "default" && !(i in e)) {
            const o = Object.getOwnPropertyDescriptor(r, i);
            o &&
              Object.defineProperty(
                e,
                i,
                o.get ? o : { enumerable: !0, get: () => r[i] }
              );
          }
      }
    }
    return Object.freeze(
      Object.defineProperty(e, Symbol.toStringTag, { value: "Module" })
    );
  }
  (function () {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload")) return;
    for (const i of document.querySelectorAll('link[rel="modulepreload"]'))
      r(i);
    new MutationObserver((i) => {
      for (const o of i)
        if (o.type === "childList")
          for (const s of o.addedNodes)
            s.tagName === "LINK" && s.rel === "modulepreload" && r(s);
    }).observe(document, { childList: !0, subtree: !0 });
    function n(i) {
      const o = {};
      return (
        i.integrity && (o.integrity = i.integrity),
        i.referrerPolicy && (o.referrerPolicy = i.referrerPolicy),
        i.crossOrigin === "use-credentials"
          ? (o.credentials = "include")
          : i.crossOrigin === "anonymous"
          ? (o.credentials = "omit")
          : (o.credentials = "same-origin"),
        o
      );
    }
    function r(i) {
      if (i.ep) return;
      i.ep = !0;
      const o = n(i);
      fetch(i.href, o);
    }
  })();
  function Ty(e) {
    return e &&
      e.__esModule &&
      Object.prototype.hasOwnProperty.call(e, "default")
      ? e.default
      : e;
  }
  var by = { exports: {} },
    yl = {},
    Ey = { exports: {} },
    ne = {};
  /**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */ var ys = Symbol.for("react.element"),
    CS = Symbol.for("react.portal"),
    PS = Symbol.for("react.fragment"),
    kS = Symbol.for("react.strict_mode"),
    RS = Symbol.for("react.profiler"),
    AS = Symbol.for("react.provider"),
    MS = Symbol.for("react.context"),
    NS = Symbol.for("react.forward_ref"),
    OS = Symbol.for("react.suspense"),
    LS = Symbol.for("react.memo"),
    DS = Symbol.for("react.lazy"),
    _h = Symbol.iterator;
  function IS(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (_h && e[_h]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var Cy = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    Py = Object.assign,
    ky = {};
  function qi(e, t, n) {
    (this.props = e),
      (this.context = t),
      (this.refs = ky),
      (this.updater = n || Cy);
  }
  qi.prototype.isReactComponent = {};
  qi.prototype.setState = function (e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null)
      throw Error(
        "setState(...): takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, e, t, "setState");
  };
  qi.prototype.forceUpdate = function (e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate");
  };
  function Ry() {}
  Ry.prototype = qi.prototype;
  function Fd(e, t, n) {
    (this.props = e),
      (this.context = t),
      (this.refs = ky),
      (this.updater = n || Cy);
  }
  var Vd = (Fd.prototype = new Ry());
  Vd.constructor = Fd;
  Py(Vd, qi.prototype);
  Vd.isPureReactComponent = !0;
  var Bh = Array.isArray,
    Ay = Object.prototype.hasOwnProperty,
    _d = { current: null },
    My = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Ny(e, t, n) {
    var r,
      i = {},
      o = null,
      s = null;
    if (t != null)
      for (r in (t.ref !== void 0 && (s = t.ref),
      t.key !== void 0 && (o = "" + t.key),
      t))
        Ay.call(t, r) && !My.hasOwnProperty(r) && (i[r] = t[r]);
    var a = arguments.length - 2;
    if (a === 1) i.children = n;
    else if (1 < a) {
      for (var l = Array(a), u = 0; u < a; u++) l[u] = arguments[u + 2];
      i.children = l;
    }
    if (e && e.defaultProps)
      for (r in ((a = e.defaultProps), a)) i[r] === void 0 && (i[r] = a[r]);
    return {
      $$typeof: ys,
      type: e,
      key: o,
      ref: s,
      props: i,
      _owner: _d.current,
    };
  }
  function jS(e, t) {
    return {
      $$typeof: ys,
      type: e.type,
      key: t,
      ref: e.ref,
      props: e.props,
      _owner: e._owner,
    };
  }
  function Bd(e) {
    return typeof e == "object" && e !== null && e.$$typeof === ys;
  }
  function FS(e) {
    var t = { "=": "=0", ":": "=2" };
    return (
      "$" +
      e.replace(/[=:]/g, function (n) {
        return t[n];
      })
    );
  }
  var zh = /\/+/g;
  function tu(e, t) {
    return typeof e == "object" && e !== null && e.key != null
      ? FS("" + e.key)
      : t.toString(36);
  }
  function la(e, t, n, r, i) {
    var o = typeof e;
    (o === "undefined" || o === "boolean") && (e = null);
    var s = !1;
    if (e === null) s = !0;
    else
      switch (o) {
        case "string":
        case "number":
          s = !0;
          break;
        case "object":
          switch (e.$$typeof) {
            case ys:
            case CS:
              s = !0;
          }
      }
    if (s)
      return (
        (s = e),
        (i = i(s)),
        (e = r === "" ? "." + tu(s, 0) : r),
        Bh(i)
          ? ((n = ""),
            e != null && (n = e.replace(zh, "$&/") + "/"),
            la(i, t, n, "", function (u) {
              return u;
            }))
          : i != null &&
            (Bd(i) &&
              (i = jS(
                i,
                n +
                  (!i.key || (s && s.key === i.key)
                    ? ""
                    : ("" + i.key).replace(zh, "$&/") + "/") +
                  e
              )),
            t.push(i)),
        1
      );
    if (((s = 0), (r = r === "" ? "." : r + ":"), Bh(e)))
      for (var a = 0; a < e.length; a++) {
        o = e[a];
        var l = r + tu(o, a);
        s += la(o, t, n, l, i);
      }
    else if (((l = IS(e)), typeof l == "function"))
      for (e = l.call(e), a = 0; !(o = e.next()).done; )
        (o = o.value), (l = r + tu(o, a++)), (s += la(o, t, n, l, i));
    else if (o === "object")
      throw (
        ((t = String(e)),
        Error(
          "Objects are not valid as a React child (found: " +
            (t === "[object Object]"
              ? "object with keys {" + Object.keys(e).join(", ") + "}"
              : t) +
            "). If you meant to render a collection of children, use an array instead."
        ))
      );
    return s;
  }
  function Is(e, t, n) {
    if (e == null) return e;
    var r = [],
      i = 0;
    return (
      la(e, r, "", "", function (o) {
        return t.call(n, o, i++);
      }),
      r
    );
  }
  function VS(e) {
    if (e._status === -1) {
      var t = e._result;
      (t = t()),
        t.then(
          function (n) {
            (e._status === 0 || e._status === -1) &&
              ((e._status = 1), (e._result = n));
          },
          function (n) {
            (e._status === 0 || e._status === -1) &&
              ((e._status = 2), (e._result = n));
          }
        ),
        e._status === -1 && ((e._status = 0), (e._result = t));
    }
    if (e._status === 1) return e._result.default;
    throw e._result;
  }
  var it = { current: null },
    ua = { transition: null },
    _S = {
      ReactCurrentDispatcher: it,
      ReactCurrentBatchConfig: ua,
      ReactCurrentOwner: _d,
    };
  function Oy() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  ne.Children = {
    map: Is,
    forEach: function (e, t, n) {
      Is(
        e,
        function () {
          t.apply(this, arguments);
        },
        n
      );
    },
    count: function (e) {
      var t = 0;
      return (
        Is(e, function () {
          t++;
        }),
        t
      );
    },
    toArray: function (e) {
      return (
        Is(e, function (t) {
          return t;
        }) || []
      );
    },
    only: function (e) {
      if (!Bd(e))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return e;
    },
  };
  ne.Component = qi;
  ne.Fragment = PS;
  ne.Profiler = RS;
  ne.PureComponent = Fd;
  ne.StrictMode = kS;
  ne.Suspense = OS;
  ne.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = _S;
  ne.act = Oy;
  ne.cloneElement = function (e, t, n) {
    if (e == null)
      throw Error(
        "React.cloneElement(...): The argument must be a React element, but you passed " +
          e +
          "."
      );
    var r = Py({}, e.props),
      i = e.key,
      o = e.ref,
      s = e._owner;
    if (t != null) {
      if (
        (t.ref !== void 0 && ((o = t.ref), (s = _d.current)),
        t.key !== void 0 && (i = "" + t.key),
        e.type && e.type.defaultProps)
      )
        var a = e.type.defaultProps;
      for (l in t)
        Ay.call(t, l) &&
          !My.hasOwnProperty(l) &&
          (r[l] = t[l] === void 0 && a !== void 0 ? a[l] : t[l]);
    }
    var l = arguments.length - 2;
    if (l === 1) r.children = n;
    else if (1 < l) {
      a = Array(l);
      for (var u = 0; u < l; u++) a[u] = arguments[u + 2];
      r.children = a;
    }
    return { $$typeof: ys, type: e.type, key: i, ref: o, props: r, _owner: s };
  };
  ne.createContext = function (e) {
    return (
      (e = {
        $$typeof: MS,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null,
      }),
      (e.Provider = { $$typeof: AS, _context: e }),
      (e.Consumer = e)
    );
  };
  ne.createElement = Ny;
  ne.createFactory = function (e) {
    var t = Ny.bind(null, e);
    return (t.type = e), t;
  };
  ne.createRef = function () {
    return { current: null };
  };
  ne.forwardRef = function (e) {
    return { $$typeof: NS, render: e };
  };
  ne.isValidElement = Bd;
  ne.lazy = function (e) {
    return { $$typeof: DS, _payload: { _status: -1, _result: e }, _init: VS };
  };
  ne.memo = function (e, t) {
    return { $$typeof: LS, type: e, compare: t === void 0 ? null : t };
  };
  ne.startTransition = function (e) {
    var t = ua.transition;
    ua.transition = {};
    try {
      e();
    } finally {
      ua.transition = t;
    }
  };
  ne.unstable_act = Oy;
  ne.useCallback = function (e, t) {
    return it.current.useCallback(e, t);
  };
  ne.useContext = function (e) {
    return it.current.useContext(e);
  };
  ne.useDebugValue = function () {};
  ne.useDeferredValue = function (e) {
    return it.current.useDeferredValue(e);
  };
  ne.useEffect = function (e, t) {
    return it.current.useEffect(e, t);
  };
  ne.useId = function () {
    return it.current.useId();
  };
  ne.useImperativeHandle = function (e, t, n) {
    return it.current.useImperativeHandle(e, t, n);
  };
  ne.useInsertionEffect = function (e, t) {
    return it.current.useInsertionEffect(e, t);
  };
  ne.useLayoutEffect = function (e, t) {
    return it.current.useLayoutEffect(e, t);
  };
  ne.useMemo = function (e, t) {
    return it.current.useMemo(e, t);
  };
  ne.useReducer = function (e, t, n) {
    return it.current.useReducer(e, t, n);
  };
  ne.useRef = function (e) {
    return it.current.useRef(e);
  };
  ne.useState = function (e) {
    return it.current.useState(e);
  };
  ne.useSyncExternalStore = function (e, t, n) {
    return it.current.useSyncExternalStore(e, t, n);
  };
  ne.useTransition = function () {
    return it.current.useTransition();
  };
  ne.version = "18.3.1";
  Ey.exports = ne;
  var x = Ey.exports;
  const j = Ty(x),
    Ly = ES({ __proto__: null, default: j }, [x]);
  /**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */ var BS = x,
    zS = Symbol.for("react.element"),
    $S = Symbol.for("react.fragment"),
    US = Object.prototype.hasOwnProperty,
    WS =
      BS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    HS = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Dy(e, t, n) {
    var r,
      i = {},
      o = null,
      s = null;
    n !== void 0 && (o = "" + n),
      t.key !== void 0 && (o = "" + t.key),
      t.ref !== void 0 && (s = t.ref);
    for (r in t) US.call(t, r) && !HS.hasOwnProperty(r) && (i[r] = t[r]);
    if (e && e.defaultProps)
      for (r in ((t = e.defaultProps), t)) i[r] === void 0 && (i[r] = t[r]);
    return {
      $$typeof: zS,
      type: e,
      key: o,
      ref: s,
      props: i,
      _owner: WS.current,
    };
  }
  yl.Fragment = $S;
  yl.jsx = Dy;
  yl.jsxs = Dy;
  by.exports = yl;
  var b = by.exports,
    Iy = { exports: {} },
    bt = {},
    jy = { exports: {} },
    Fy = {};
  /**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */ (function (e) {
    function t(A, N) {
      var E = A.length;
      A.push(N);
      e: for (; 0 < E; ) {
        var T = (E - 1) >>> 1,
          O = A[T];
        if (0 < i(O, N)) (A[T] = N), (A[E] = O), (E = T);
        else break e;
      }
    }
    function n(A) {
      return A.length === 0 ? null : A[0];
    }
    function r(A) {
      if (A.length === 0) return null;
      var N = A[0],
        E = A.pop();
      if (E !== N) {
        A[0] = E;
        e: for (var T = 0, O = A.length, F = O >>> 1; T < F; ) {
          var B = 2 * (T + 1) - 1,
            H = A[B],
            Y = B + 1,
            _ = A[Y];
          if (0 > i(H, E))
            Y < O && 0 > i(_, H)
              ? ((A[T] = _), (A[Y] = E), (T = Y))
              : ((A[T] = H), (A[B] = E), (T = B));
          else if (Y < O && 0 > i(_, E)) (A[T] = _), (A[Y] = E), (T = Y);
          else break e;
        }
      }
      return N;
    }
    function i(A, N) {
      var E = A.sortIndex - N.sortIndex;
      return E !== 0 ? E : A.id - N.id;
    }
    if (
      typeof performance == "object" &&
      typeof performance.now == "function"
    ) {
      var o = performance;
      e.unstable_now = function () {
        return o.now();
      };
    } else {
      var s = Date,
        a = s.now();
      e.unstable_now = function () {
        return s.now() - a;
      };
    }
    var l = [],
      u = [],
      c = 1,
      d = null,
      f = 3,
      h = !1,
      w = !1,
      g = !1,
      v = typeof setTimeout == "function" ? setTimeout : null,
      p = typeof clearTimeout == "function" ? clearTimeout : null,
      m = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" &&
      navigator.scheduling !== void 0 &&
      navigator.scheduling.isInputPending !== void 0 &&
      navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function y(A) {
      for (var N = n(u); N !== null; ) {
        if (N.callback === null) r(u);
        else if (N.startTime <= A)
          r(u), (N.sortIndex = N.expirationTime), t(l, N);
        else break;
        N = n(u);
      }
    }
    function S(A) {
      if (((g = !1), y(A), !w))
        if (n(l) !== null) (w = !0), Q(C);
        else {
          var N = n(u);
          N !== null && W(S, N.startTime - A);
        }
    }
    function C(A, N) {
      (w = !1), g && ((g = !1), p(R), (R = -1)), (h = !0);
      var E = f;
      try {
        for (
          y(N), d = n(l);
          d !== null && (!(d.expirationTime > N) || (A && !K()));

        ) {
          var T = d.callback;
          if (typeof T == "function") {
            (d.callback = null), (f = d.priorityLevel);
            var O = T(d.expirationTime <= N);
            (N = e.unstable_now()),
              typeof O == "function" ? (d.callback = O) : d === n(l) && r(l),
              y(N);
          } else r(l);
          d = n(l);
        }
        if (d !== null) var F = !0;
        else {
          var B = n(u);
          B !== null && W(S, B.startTime - N), (F = !1);
        }
        return F;
      } finally {
        (d = null), (f = E), (h = !1);
      }
    }
    var P = !1,
      k = null,
      R = -1,
      D = 5,
      L = -1;
    function K() {
      return !(e.unstable_now() - L < D);
    }
    function z() {
      if (k !== null) {
        var A = e.unstable_now();
        L = A;
        var N = !0;
        try {
          N = k(!0, A);
        } finally {
          N ? J() : ((P = !1), (k = null));
        }
      } else P = !1;
    }
    var J;
    if (typeof m == "function")
      J = function () {
        m(z);
      };
    else if (typeof MessageChannel < "u") {
      var V = new MessageChannel(),
        G = V.port2;
      (V.port1.onmessage = z),
        (J = function () {
          G.postMessage(null);
        });
    } else
      J = function () {
        v(z, 0);
      };
    function Q(A) {
      (k = A), P || ((P = !0), J());
    }
    function W(A, N) {
      R = v(function () {
        A(e.unstable_now());
      }, N);
    }
    (e.unstable_IdlePriority = 5),
      (e.unstable_ImmediatePriority = 1),
      (e.unstable_LowPriority = 4),
      (e.unstable_NormalPriority = 3),
      (e.unstable_Profiling = null),
      (e.unstable_UserBlockingPriority = 2),
      (e.unstable_cancelCallback = function (A) {
        A.callback = null;
      }),
      (e.unstable_continueExecution = function () {
        w || h || ((w = !0), Q(C));
      }),
      (e.unstable_forceFrameRate = function (A) {
        0 > A || 125 < A
          ? console.error(
              "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
            )
          : (D = 0 < A ? Math.floor(1e3 / A) : 5);
      }),
      (e.unstable_getCurrentPriorityLevel = function () {
        return f;
      }),
      (e.unstable_getFirstCallbackNode = function () {
        return n(l);
      }),
      (e.unstable_next = function (A) {
        switch (f) {
          case 1:
          case 2:
          case 3:
            var N = 3;
            break;
          default:
            N = f;
        }
        var E = f;
        f = N;
        try {
          return A();
        } finally {
          f = E;
        }
      }),
      (e.unstable_pauseExecution = function () {}),
      (e.unstable_requestPaint = function () {}),
      (e.unstable_runWithPriority = function (A, N) {
        switch (A) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            A = 3;
        }
        var E = f;
        f = A;
        try {
          return N();
        } finally {
          f = E;
        }
      }),
      (e.unstable_scheduleCallback = function (A, N, E) {
        var T = e.unstable_now();
        switch (
          (typeof E == "object" && E !== null
            ? ((E = E.delay), (E = typeof E == "number" && 0 < E ? T + E : T))
            : (E = T),
          A)
        ) {
          case 1:
            var O = -1;
            break;
          case 2:
            O = 250;
            break;
          case 5:
            O = 1073741823;
            break;
          case 4:
            O = 1e4;
            break;
          default:
            O = 5e3;
        }
        return (
          (O = E + O),
          (A = {
            id: c++,
            callback: N,
            priorityLevel: A,
            startTime: E,
            expirationTime: O,
            sortIndex: -1,
          }),
          E > T
            ? ((A.sortIndex = E),
              t(u, A),
              n(l) === null &&
                A === n(u) &&
                (g ? (p(R), (R = -1)) : (g = !0), W(S, E - T)))
            : ((A.sortIndex = O), t(l, A), w || h || ((w = !0), Q(C))),
          A
        );
      }),
      (e.unstable_shouldYield = K),
      (e.unstable_wrapCallback = function (A) {
        var N = f;
        return function () {
          var E = f;
          f = N;
          try {
            return A.apply(this, arguments);
          } finally {
            f = E;
          }
        };
      });
  })(Fy);
  jy.exports = Fy;
  var KS = jy.exports;
  /**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */ var YS = x,
    Tt = KS;
  function I(e) {
    for (
      var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e,
        n = 1;
      n < arguments.length;
      n++
    )
      t += "&args[]=" + encodeURIComponent(arguments[n]);
    return (
      "Minified React error #" +
      e +
      "; visit " +
      t +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  var Vy = new Set(),
    Uo = {};
  function Xr(e, t) {
    _i(e, t), _i(e + "Capture", t);
  }
  function _i(e, t) {
    for (Uo[e] = t, e = 0; e < t.length; e++) Vy.add(t[e]);
  }
  var Pn = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    ec = Object.prototype.hasOwnProperty,
    QS =
      /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    $h = {},
    Uh = {};
  function GS(e) {
    return ec.call(Uh, e)
      ? !0
      : ec.call($h, e)
      ? !1
      : QS.test(e)
      ? (Uh[e] = !0)
      : (($h[e] = !0), !1);
  }
  function XS(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return r
          ? !1
          : n !== null
          ? !n.acceptsBooleans
          : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function qS(e, t, n, r) {
    if (t === null || typeof t > "u" || XS(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null)
      switch (n.type) {
        case 3:
          return !t;
        case 4:
          return t === !1;
        case 5:
          return isNaN(t);
        case 6:
          return isNaN(t) || 1 > t;
      }
    return !1;
  }
  function ot(e, t, n, r, i, o, s) {
    (this.acceptsBooleans = t === 2 || t === 3 || t === 4),
      (this.attributeName = r),
      (this.attributeNamespace = i),
      (this.mustUseProperty = n),
      (this.propertyName = e),
      (this.type = t),
      (this.sanitizeURL = o),
      (this.removeEmptyString = s);
  }
  var Be = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
    .split(" ")
    .forEach(function (e) {
      Be[e] = new ot(e, 0, !1, e, null, !1, !1);
    });
  [
    ["acceptCharset", "accept-charset"],
    ["className", "class"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
  ].forEach(function (e) {
    var t = e[0];
    Be[t] = new ot(t, 1, !1, e[1], null, !1, !1);
  });
  ["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
    Be[e] = new ot(e, 2, !1, e.toLowerCase(), null, !1, !1);
  });
  [
    "autoReverse",
    "externalResourcesRequired",
    "focusable",
    "preserveAlpha",
  ].forEach(function (e) {
    Be[e] = new ot(e, 2, !1, e, null, !1, !1);
  });
  "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
    .split(" ")
    .forEach(function (e) {
      Be[e] = new ot(e, 3, !1, e.toLowerCase(), null, !1, !1);
    });
  ["checked", "multiple", "muted", "selected"].forEach(function (e) {
    Be[e] = new ot(e, 3, !0, e, null, !1, !1);
  });
  ["capture", "download"].forEach(function (e) {
    Be[e] = new ot(e, 4, !1, e, null, !1, !1);
  });
  ["cols", "rows", "size", "span"].forEach(function (e) {
    Be[e] = new ot(e, 6, !1, e, null, !1, !1);
  });
  ["rowSpan", "start"].forEach(function (e) {
    Be[e] = new ot(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var zd = /[\-:]([a-z])/g;
  function $d(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
    .split(" ")
    .forEach(function (e) {
      var t = e.replace(zd, $d);
      Be[t] = new ot(t, 1, !1, e, null, !1, !1);
    });
  "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
    .split(" ")
    .forEach(function (e) {
      var t = e.replace(zd, $d);
      Be[t] = new ot(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
    });
  ["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
    var t = e.replace(zd, $d);
    Be[t] = new ot(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  });
  ["tabIndex", "crossOrigin"].forEach(function (e) {
    Be[e] = new ot(e, 1, !1, e.toLowerCase(), null, !1, !1);
  });
  Be.xlinkHref = new ot(
    "xlinkHref",
    1,
    !1,
    "xlink:href",
    "http://www.w3.org/1999/xlink",
    !0,
    !1
  );
  ["src", "href", "action", "formAction"].forEach(function (e) {
    Be[e] = new ot(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function Ud(e, t, n, r) {
    var i = Be.hasOwnProperty(t) ? Be[t] : null;
    (i !== null
      ? i.type !== 0
      : r ||
        !(2 < t.length) ||
        (t[0] !== "o" && t[0] !== "O") ||
        (t[1] !== "n" && t[1] !== "N")) &&
      (qS(t, n, i, r) && (n = null),
      r || i === null
        ? GS(t) &&
          (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
        : i.mustUseProperty
        ? (e[i.propertyName] = n === null ? (i.type === 3 ? !1 : "") : n)
        : ((t = i.attributeName),
          (r = i.attributeNamespace),
          n === null
            ? e.removeAttribute(t)
            : ((i = i.type),
              (n = i === 3 || (i === 4 && n === !0) ? "" : "" + n),
              r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var Ln = YS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    js = Symbol.for("react.element"),
    ii = Symbol.for("react.portal"),
    oi = Symbol.for("react.fragment"),
    Wd = Symbol.for("react.strict_mode"),
    tc = Symbol.for("react.profiler"),
    _y = Symbol.for("react.provider"),
    By = Symbol.for("react.context"),
    Hd = Symbol.for("react.forward_ref"),
    nc = Symbol.for("react.suspense"),
    rc = Symbol.for("react.suspense_list"),
    Kd = Symbol.for("react.memo"),
    Wn = Symbol.for("react.lazy"),
    zy = Symbol.for("react.offscreen"),
    Wh = Symbol.iterator;
  function lo(e) {
    return e === null || typeof e != "object"
      ? null
      : ((e = (Wh && e[Wh]) || e["@@iterator"]),
        typeof e == "function" ? e : null);
  }
  var Ee = Object.assign,
    nu;
  function To(e) {
    if (nu === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        nu = (t && t[1]) || "";
      }
    return (
      `
` +
      nu +
      e
    );
  }
  var ru = !1;
  function iu(e, t) {
    if (!e || ru) return "";
    ru = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t)
        if (
          ((t = function () {
            throw Error();
          }),
          Object.defineProperty(t.prototype, "props", {
            set: function () {
              throw Error();
            },
          }),
          typeof Reflect == "object" && Reflect.construct)
        ) {
          try {
            Reflect.construct(t, []);
          } catch (u) {
            var r = u;
          }
          Reflect.construct(e, [], t);
        } else {
          try {
            t.call();
          } catch (u) {
            r = u;
          }
          e.call(t.prototype);
        }
      else {
        try {
          throw Error();
        } catch (u) {
          r = u;
        }
        e();
      }
    } catch (u) {
      if (u && r && typeof u.stack == "string") {
        for (
          var i = u.stack.split(`
`),
            o = r.stack.split(`
`),
            s = i.length - 1,
            a = o.length - 1;
          1 <= s && 0 <= a && i[s] !== o[a];

        )
          a--;
        for (; 1 <= s && 0 <= a; s--, a--)
          if (i[s] !== o[a]) {
            if (s !== 1 || a !== 1)
              do
                if ((s--, a--, 0 > a || i[s] !== o[a])) {
                  var l =
                    `
` + i[s].replace(" at new ", " at ");
                  return (
                    e.displayName &&
                      l.includes("<anonymous>") &&
                      (l = l.replace("<anonymous>", e.displayName)),
                    l
                  );
                }
              while (1 <= s && 0 <= a);
            break;
          }
      }
    } finally {
      (ru = !1), (Error.prepareStackTrace = n);
    }
    return (e = e ? e.displayName || e.name : "") ? To(e) : "";
  }
  function ZS(e) {
    switch (e.tag) {
      case 5:
        return To(e.type);
      case 16:
        return To("Lazy");
      case 13:
        return To("Suspense");
      case 19:
        return To("SuspenseList");
      case 0:
      case 2:
      case 15:
        return (e = iu(e.type, !1)), e;
      case 11:
        return (e = iu(e.type.render, !1)), e;
      case 1:
        return (e = iu(e.type, !0)), e;
      default:
        return "";
    }
  }
  function ic(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case oi:
        return "Fragment";
      case ii:
        return "Portal";
      case tc:
        return "Profiler";
      case Wd:
        return "StrictMode";
      case nc:
        return "Suspense";
      case rc:
        return "SuspenseList";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case By:
          return (e.displayName || "Context") + ".Consumer";
        case _y:
          return (e._context.displayName || "Context") + ".Provider";
        case Hd:
          var t = e.render;
          return (
            (e = e.displayName),
            e ||
              ((e = t.displayName || t.name || ""),
              (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
            e
          );
        case Kd:
          return (
            (t = e.displayName || null), t !== null ? t : ic(e.type) || "Memo"
          );
        case Wn:
          (t = e._payload), (e = e._init);
          try {
            return ic(e(t));
          } catch {}
      }
    return null;
  }
  function JS(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return (
          (e = t.render),
          (e = e.displayName || e.name || ""),
          t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
        );
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return ic(t);
      case 8:
        return t === Wd ? "StrictMode" : "Mode";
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
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function dr(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function $y(e) {
    var t = e.type;
    return (
      (e = e.nodeName) &&
      e.toLowerCase() === "input" &&
      (t === "checkbox" || t === "radio")
    );
  }
  function eT(e) {
    var t = $y(e) ? "checked" : "value",
      n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
      r = "" + e[t];
    if (
      !e.hasOwnProperty(t) &&
      typeof n < "u" &&
      typeof n.get == "function" &&
      typeof n.set == "function"
    ) {
      var i = n.get,
        o = n.set;
      return (
        Object.defineProperty(e, t, {
          configurable: !0,
          get: function () {
            return i.call(this);
          },
          set: function (s) {
            (r = "" + s), o.call(this, s);
          },
        }),
        Object.defineProperty(e, t, { enumerable: n.enumerable }),
        {
          getValue: function () {
            return r;
          },
          setValue: function (s) {
            r = "" + s;
          },
          stopTracking: function () {
            (e._valueTracker = null), delete e[t];
          },
        }
      );
    }
  }
  function Fs(e) {
    e._valueTracker || (e._valueTracker = eT(e));
  }
  function Uy(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(),
      r = "";
    return (
      e && (r = $y(e) ? (e.checked ? "true" : "false") : e.value),
      (e = r),
      e !== n ? (t.setValue(e), !0) : !1
    );
  }
  function Oa(e) {
    if (
      ((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")
    )
      return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function oc(e, t) {
    var n = t.checked;
    return Ee({}, t, {
      defaultChecked: void 0,
      defaultValue: void 0,
      value: void 0,
      checked: n ?? e._wrapperState.initialChecked,
    });
  }
  function Hh(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue,
      r = t.checked != null ? t.checked : t.defaultChecked;
    (n = dr(t.value != null ? t.value : n)),
      (e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled:
          t.type === "checkbox" || t.type === "radio"
            ? t.checked != null
            : t.value != null,
      });
  }
  function Wy(e, t) {
    (t = t.checked), t != null && Ud(e, "checked", t, !1);
  }
  function sc(e, t) {
    Wy(e, t);
    var n = dr(t.value),
      r = t.type;
    if (n != null)
      r === "number"
        ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
        : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value")
      ? ac(e, t.type, n)
      : t.hasOwnProperty("defaultValue") && ac(e, t.type, dr(t.defaultValue)),
      t.checked == null &&
        t.defaultChecked != null &&
        (e.defaultChecked = !!t.defaultChecked);
  }
  function Kh(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (
        !(
          (r !== "submit" && r !== "reset") ||
          (t.value !== void 0 && t.value !== null)
        )
      )
        return;
      (t = "" + e._wrapperState.initialValue),
        n || t === e.value || (e.value = t),
        (e.defaultValue = t);
    }
    (n = e.name),
      n !== "" && (e.name = ""),
      (e.defaultChecked = !!e._wrapperState.initialChecked),
      n !== "" && (e.name = n);
  }
  function ac(e, t, n) {
    (t !== "number" || Oa(e.ownerDocument) !== e) &&
      (n == null
        ? (e.defaultValue = "" + e._wrapperState.initialValue)
        : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var bo = Array.isArray;
  function Si(e, t, n, r) {
    if (((e = e.options), t)) {
      t = {};
      for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
      for (n = 0; n < e.length; n++)
        (i = t.hasOwnProperty("$" + e[n].value)),
          e[n].selected !== i && (e[n].selected = i),
          i && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + dr(n), t = null, i = 0; i < e.length; i++) {
        if (e[i].value === n) {
          (e[i].selected = !0), r && (e[i].defaultSelected = !0);
          return;
        }
        t !== null || e[i].disabled || (t = e[i]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function lc(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(I(91));
    return Ee({}, t, {
      value: void 0,
      defaultValue: void 0,
      children: "" + e._wrapperState.initialValue,
    });
  }
  function Yh(e, t) {
    var n = t.value;
    if (n == null) {
      if (((n = t.children), (t = t.defaultValue), n != null)) {
        if (t != null) throw Error(I(92));
        if (bo(n)) {
          if (1 < n.length) throw Error(I(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), (n = t);
    }
    e._wrapperState = { initialValue: dr(n) };
  }
  function Hy(e, t) {
    var n = dr(t.value),
      r = dr(t.defaultValue);
    n != null &&
      ((n = "" + n),
      n !== e.value && (e.value = n),
      t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
      r != null && (e.defaultValue = "" + r);
  }
  function Qh(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue &&
      t !== "" &&
      t !== null &&
      (e.value = t);
  }
  function Ky(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function uc(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml"
      ? Ky(t)
      : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
      ? "http://www.w3.org/1999/xhtml"
      : e;
  }
  var Vs,
    Yy = (function (e) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
        ? function (t, n, r, i) {
            MSApp.execUnsafeLocalFunction(function () {
              return e(t, n, r, i);
            });
          }
        : e;
    })(function (e, t) {
      if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
        e.innerHTML = t;
      else {
        for (
          Vs = Vs || document.createElement("div"),
            Vs.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
            t = Vs.firstChild;
          e.firstChild;

        )
          e.removeChild(e.firstChild);
        for (; t.firstChild; ) e.appendChild(t.firstChild);
      }
    });
  function Wo(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var ko = {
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
      strokeWidth: !0,
    },
    tT = ["Webkit", "ms", "Moz", "O"];
  Object.keys(ko).forEach(function (e) {
    tT.forEach(function (t) {
      (t = t + e.charAt(0).toUpperCase() + e.substring(1)), (ko[t] = ko[e]);
    });
  });
  function Qy(e, t, n) {
    return t == null || typeof t == "boolean" || t === ""
      ? ""
      : n || typeof t != "number" || t === 0 || (ko.hasOwnProperty(e) && ko[e])
      ? ("" + t).trim()
      : t + "px";
  }
  function Gy(e, t) {
    e = e.style;
    for (var n in t)
      if (t.hasOwnProperty(n)) {
        var r = n.indexOf("--") === 0,
          i = Qy(n, t[n], r);
        n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : (e[n] = i);
      }
  }
  var nT = Ee(
    { menuitem: !0 },
    {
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
      wbr: !0,
    }
  );
  function cc(e, t) {
    if (t) {
      if (nT[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
        throw Error(I(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(I(60));
        if (
          typeof t.dangerouslySetInnerHTML != "object" ||
          !("__html" in t.dangerouslySetInnerHTML)
        )
          throw Error(I(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(I(62));
    }
  }
  function dc(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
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
        return !0;
    }
  }
  var fc = null;
  function Yd(e) {
    return (
      (e = e.target || e.srcElement || window),
      e.correspondingUseElement && (e = e.correspondingUseElement),
      e.nodeType === 3 ? e.parentNode : e
    );
  }
  var hc = null,
    Ti = null,
    bi = null;
  function Gh(e) {
    if ((e = xs(e))) {
      if (typeof hc != "function") throw Error(I(280));
      var t = e.stateNode;
      t && ((t = Tl(t)), hc(e.stateNode, e.type, t));
    }
  }
  function Xy(e) {
    Ti ? (bi ? bi.push(e) : (bi = [e])) : (Ti = e);
  }
  function qy() {
    if (Ti) {
      var e = Ti,
        t = bi;
      if (((bi = Ti = null), Gh(e), t)) for (e = 0; e < t.length; e++) Gh(t[e]);
    }
  }
  function Zy(e, t) {
    return e(t);
  }
  function Jy() {}
  var ou = !1;
  function ev(e, t, n) {
    if (ou) return e(t, n);
    ou = !0;
    try {
      return Zy(e, t, n);
    } finally {
      (ou = !1), (Ti !== null || bi !== null) && (Jy(), qy());
    }
  }
  function Ho(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Tl(n);
    if (r === null) return null;
    n = r[t];
    e: switch (t) {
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
        (r = !r.disabled) ||
          ((e = e.type),
          (r = !(
            e === "button" ||
            e === "input" ||
            e === "select" ||
            e === "textarea"
          ))),
          (e = !r);
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(I(231, t, typeof n));
    return n;
  }
  var pc = !1;
  if (Pn)
    try {
      var uo = {};
      Object.defineProperty(uo, "passive", {
        get: function () {
          pc = !0;
        },
      }),
        window.addEventListener("test", uo, uo),
        window.removeEventListener("test", uo, uo);
    } catch {
      pc = !1;
    }
  function rT(e, t, n, r, i, o, s, a, l) {
    var u = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, u);
    } catch (c) {
      this.onError(c);
    }
  }
  var Ro = !1,
    La = null,
    Da = !1,
    mc = null,
    iT = {
      onError: function (e) {
        (Ro = !0), (La = e);
      },
    };
  function oT(e, t, n, r, i, o, s, a, l) {
    (Ro = !1), (La = null), rT.apply(iT, arguments);
  }
  function sT(e, t, n, r, i, o, s, a, l) {
    if ((oT.apply(this, arguments), Ro)) {
      if (Ro) {
        var u = La;
        (Ro = !1), (La = null);
      } else throw Error(I(198));
      Da || ((Da = !0), (mc = u));
    }
  }
  function qr(e) {
    var t = e,
      n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do (t = e), t.flags & 4098 && (n = t.return), (e = t.return);
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function tv(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (
        (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
        t !== null)
      )
        return t.dehydrated;
    }
    return null;
  }
  function Xh(e) {
    if (qr(e) !== e) throw Error(I(188));
  }
  function aT(e) {
    var t = e.alternate;
    if (!t) {
      if (((t = qr(e)), t === null)) throw Error(I(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var i = n.return;
      if (i === null) break;
      var o = i.alternate;
      if (o === null) {
        if (((r = i.return), r !== null)) {
          n = r;
          continue;
        }
        break;
      }
      if (i.child === o.child) {
        for (o = i.child; o; ) {
          if (o === n) return Xh(i), e;
          if (o === r) return Xh(i), t;
          o = o.sibling;
        }
        throw Error(I(188));
      }
      if (n.return !== r.return) (n = i), (r = o);
      else {
        for (var s = !1, a = i.child; a; ) {
          if (a === n) {
            (s = !0), (n = i), (r = o);
            break;
          }
          if (a === r) {
            (s = !0), (r = i), (n = o);
            break;
          }
          a = a.sibling;
        }
        if (!s) {
          for (a = o.child; a; ) {
            if (a === n) {
              (s = !0), (n = o), (r = i);
              break;
            }
            if (a === r) {
              (s = !0), (r = o), (n = i);
              break;
            }
            a = a.sibling;
          }
          if (!s) throw Error(I(189));
        }
      }
      if (n.alternate !== r) throw Error(I(190));
    }
    if (n.tag !== 3) throw Error(I(188));
    return n.stateNode.current === n ? e : t;
  }
  function nv(e) {
    return (e = aT(e)), e !== null ? rv(e) : null;
  }
  function rv(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = rv(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var iv = Tt.unstable_scheduleCallback,
    qh = Tt.unstable_cancelCallback,
    lT = Tt.unstable_shouldYield,
    uT = Tt.unstable_requestPaint,
    ke = Tt.unstable_now,
    cT = Tt.unstable_getCurrentPriorityLevel,
    Qd = Tt.unstable_ImmediatePriority,
    ov = Tt.unstable_UserBlockingPriority,
    Ia = Tt.unstable_NormalPriority,
    dT = Tt.unstable_LowPriority,
    sv = Tt.unstable_IdlePriority,
    vl = null,
    dn = null;
  function fT(e) {
    if (dn && typeof dn.onCommitFiberRoot == "function")
      try {
        dn.onCommitFiberRoot(vl, e, void 0, (e.current.flags & 128) === 128);
      } catch {}
  }
  var Qt = Math.clz32 ? Math.clz32 : mT,
    hT = Math.log,
    pT = Math.LN2;
  function mT(e) {
    return (e >>>= 0), e === 0 ? 32 : (31 - ((hT(e) / pT) | 0)) | 0;
  }
  var _s = 64,
    Bs = 4194304;
  function Eo(e) {
    switch (e & -e) {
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
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function ja(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0,
      i = e.suspendedLanes,
      o = e.pingedLanes,
      s = n & 268435455;
    if (s !== 0) {
      var a = s & ~i;
      a !== 0 ? (r = Eo(a)) : ((o &= s), o !== 0 && (r = Eo(o)));
    } else (s = n & ~i), s !== 0 ? (r = Eo(s)) : o !== 0 && (r = Eo(o));
    if (r === 0) return 0;
    if (
      t !== 0 &&
      t !== r &&
      !(t & i) &&
      ((i = r & -r), (o = t & -t), i >= o || (i === 16 && (o & 4194240) !== 0))
    )
      return t;
    if ((r & 4 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
      for (e = e.entanglements, t &= r; 0 < t; )
        (n = 31 - Qt(t)), (i = 1 << n), (r |= e[n]), (t &= ~i);
    return r;
  }
  function gT(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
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
        return t + 5e3;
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
        return -1;
    }
  }
  function yT(e, t) {
    for (
      var n = e.suspendedLanes,
        r = e.pingedLanes,
        i = e.expirationTimes,
        o = e.pendingLanes;
      0 < o;

    ) {
      var s = 31 - Qt(o),
        a = 1 << s,
        l = i[s];
      l === -1
        ? (!(a & n) || a & r) && (i[s] = gT(a, t))
        : l <= t && (e.expiredLanes |= a),
        (o &= ~a);
    }
  }
  function gc(e) {
    return (
      (e = e.pendingLanes & -1073741825),
      e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
    );
  }
  function av() {
    var e = _s;
    return (_s <<= 1), !(_s & 4194240) && (_s = 64), e;
  }
  function su(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function vs(e, t, n) {
    (e.pendingLanes |= t),
      t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
      (e = e.eventTimes),
      (t = 31 - Qt(t)),
      (e[t] = n);
  }
  function vT(e, t) {
    var n = e.pendingLanes & ~t;
    (e.pendingLanes = t),
      (e.suspendedLanes = 0),
      (e.pingedLanes = 0),
      (e.expiredLanes &= t),
      (e.mutableReadLanes &= t),
      (e.entangledLanes &= t),
      (t = e.entanglements);
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var i = 31 - Qt(n),
        o = 1 << i;
      (t[i] = 0), (r[i] = -1), (e[i] = -1), (n &= ~o);
    }
  }
  function Gd(e, t) {
    var n = (e.entangledLanes |= t);
    for (e = e.entanglements; n; ) {
      var r = 31 - Qt(n),
        i = 1 << r;
      (i & t) | (e[r] & t) && (e[r] |= t), (n &= ~i);
    }
  }
  var ce = 0;
  function lv(e) {
    return (
      (e &= -e), 1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1
    );
  }
  var uv,
    Xd,
    cv,
    dv,
    fv,
    yc = !1,
    zs = [],
    rr = null,
    ir = null,
    or = null,
    Ko = new Map(),
    Yo = new Map(),
    Kn = [],
    wT =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
        " "
      );
  function Zh(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        rr = null;
        break;
      case "dragenter":
      case "dragleave":
        ir = null;
        break;
      case "mouseover":
      case "mouseout":
        or = null;
        break;
      case "pointerover":
      case "pointerout":
        Ko.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Yo.delete(t.pointerId);
    }
  }
  function co(e, t, n, r, i, o) {
    return e === null || e.nativeEvent !== o
      ? ((e = {
          blockedOn: t,
          domEventName: n,
          eventSystemFlags: r,
          nativeEvent: o,
          targetContainers: [i],
        }),
        t !== null && ((t = xs(t)), t !== null && Xd(t)),
        e)
      : ((e.eventSystemFlags |= r),
        (t = e.targetContainers),
        i !== null && t.indexOf(i) === -1 && t.push(i),
        e);
  }
  function xT(e, t, n, r, i) {
    switch (t) {
      case "focusin":
        return (rr = co(rr, e, t, n, r, i)), !0;
      case "dragenter":
        return (ir = co(ir, e, t, n, r, i)), !0;
      case "mouseover":
        return (or = co(or, e, t, n, r, i)), !0;
      case "pointerover":
        var o = i.pointerId;
        return Ko.set(o, co(Ko.get(o) || null, e, t, n, r, i)), !0;
      case "gotpointercapture":
        return (
          (o = i.pointerId), Yo.set(o, co(Yo.get(o) || null, e, t, n, r, i)), !0
        );
    }
    return !1;
  }
  function hv(e) {
    var t = Mr(e.target);
    if (t !== null) {
      var n = qr(t);
      if (n !== null) {
        if (((t = n.tag), t === 13)) {
          if (((t = tv(n)), t !== null)) {
            (e.blockedOn = t),
              fv(e.priority, function () {
                cv(n);
              });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function ca(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = vc(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        (fc = r), n.target.dispatchEvent(r), (fc = null);
      } else return (t = xs(n)), t !== null && Xd(t), (e.blockedOn = n), !1;
      t.shift();
    }
    return !0;
  }
  function Jh(e, t, n) {
    ca(e) && n.delete(t);
  }
  function ST() {
    (yc = !1),
      rr !== null && ca(rr) && (rr = null),
      ir !== null && ca(ir) && (ir = null),
      or !== null && ca(or) && (or = null),
      Ko.forEach(Jh),
      Yo.forEach(Jh);
  }
  function fo(e, t) {
    e.blockedOn === t &&
      ((e.blockedOn = null),
      yc ||
        ((yc = !0),
        Tt.unstable_scheduleCallback(Tt.unstable_NormalPriority, ST)));
  }
  function Qo(e) {
    function t(i) {
      return fo(i, e);
    }
    if (0 < zs.length) {
      fo(zs[0], e);
      for (var n = 1; n < zs.length; n++) {
        var r = zs[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (
      rr !== null && fo(rr, e),
        ir !== null && fo(ir, e),
        or !== null && fo(or, e),
        Ko.forEach(t),
        Yo.forEach(t),
        n = 0;
      n < Kn.length;
      n++
    )
      (r = Kn[n]), r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Kn.length && ((n = Kn[0]), n.blockedOn === null); )
      hv(n), n.blockedOn === null && Kn.shift();
  }
  var Ei = Ln.ReactCurrentBatchConfig,
    Fa = !0;
  function TT(e, t, n, r) {
    var i = ce,
      o = Ei.transition;
    Ei.transition = null;
    try {
      (ce = 1), qd(e, t, n, r);
    } finally {
      (ce = i), (Ei.transition = o);
    }
  }
  function bT(e, t, n, r) {
    var i = ce,
      o = Ei.transition;
    Ei.transition = null;
    try {
      (ce = 4), qd(e, t, n, r);
    } finally {
      (ce = i), (Ei.transition = o);
    }
  }
  function qd(e, t, n, r) {
    if (Fa) {
      var i = vc(e, t, n, r);
      if (i === null) gu(e, t, r, Va, n), Zh(e, r);
      else if (xT(i, e, t, n, r)) r.stopPropagation();
      else if ((Zh(e, r), t & 4 && -1 < wT.indexOf(e))) {
        for (; i !== null; ) {
          var o = xs(i);
          if (
            (o !== null && uv(o),
            (o = vc(e, t, n, r)),
            o === null && gu(e, t, r, Va, n),
            o === i)
          )
            break;
          i = o;
        }
        i !== null && r.stopPropagation();
      } else gu(e, t, r, null, n);
    }
  }
  var Va = null;
  function vc(e, t, n, r) {
    if (((Va = null), (e = Yd(r)), (e = Mr(e)), e !== null))
      if (((t = qr(e)), t === null)) e = null;
      else if (((n = t.tag), n === 13)) {
        if (((e = tv(t)), e !== null)) return e;
        e = null;
      } else if (n === 3) {
        if (t.stateNode.current.memoizedState.isDehydrated)
          return t.tag === 3 ? t.stateNode.containerInfo : null;
        e = null;
      } else t !== e && (e = null);
    return (Va = e), null;
  }
  function pv(e) {
    switch (e) {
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
        switch (cT()) {
          case Qd:
            return 1;
          case ov:
            return 4;
          case Ia:
          case dT:
            return 16;
          case sv:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Jn = null,
    Zd = null,
    da = null;
  function mv() {
    if (da) return da;
    var e,
      t = Zd,
      n = t.length,
      r,
      i = "value" in Jn ? Jn.value : Jn.textContent,
      o = i.length;
    for (e = 0; e < n && t[e] === i[e]; e++);
    var s = n - e;
    for (r = 1; r <= s && t[n - r] === i[o - r]; r++);
    return (da = i.slice(e, 1 < r ? 1 - r : void 0));
  }
  function fa(e) {
    var t = e.keyCode;
    return (
      "charCode" in e
        ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
        : (e = t),
      e === 10 && (e = 13),
      32 <= e || e === 13 ? e : 0
    );
  }
  function $s() {
    return !0;
  }
  function ep() {
    return !1;
  }
  function Et(e) {
    function t(n, r, i, o, s) {
      (this._reactName = n),
        (this._targetInst = i),
        (this.type = r),
        (this.nativeEvent = o),
        (this.target = s),
        (this.currentTarget = null);
      for (var a in e)
        e.hasOwnProperty(a) && ((n = e[a]), (this[a] = n ? n(o) : o[a]));
      return (
        (this.isDefaultPrevented = (
          o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1
        )
          ? $s
          : ep),
        (this.isPropagationStopped = ep),
        this
      );
    }
    return (
      Ee(t.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var n = this.nativeEvent;
          n &&
            (n.preventDefault
              ? n.preventDefault()
              : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            (this.isDefaultPrevented = $s));
        },
        stopPropagation: function () {
          var n = this.nativeEvent;
          n &&
            (n.stopPropagation
              ? n.stopPropagation()
              : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            (this.isPropagationStopped = $s));
        },
        persist: function () {},
        isPersistent: $s,
      }),
      t
    );
  }
  var Zi = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (e) {
        return e.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Jd = Et(Zi),
    ws = Ee({}, Zi, { view: 0, detail: 0 }),
    ET = Et(ws),
    au,
    lu,
    ho,
    wl = Ee({}, ws, {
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
      getModifierState: ef,
      button: 0,
      buttons: 0,
      relatedTarget: function (e) {
        return e.relatedTarget === void 0
          ? e.fromElement === e.srcElement
            ? e.toElement
            : e.fromElement
          : e.relatedTarget;
      },
      movementX: function (e) {
        return "movementX" in e
          ? e.movementX
          : (e !== ho &&
              (ho && e.type === "mousemove"
                ? ((au = e.screenX - ho.screenX), (lu = e.screenY - ho.screenY))
                : (lu = au = 0),
              (ho = e)),
            au);
      },
      movementY: function (e) {
        return "movementY" in e ? e.movementY : lu;
      },
    }),
    tp = Et(wl),
    CT = Ee({}, wl, { dataTransfer: 0 }),
    PT = Et(CT),
    kT = Ee({}, ws, { relatedTarget: 0 }),
    uu = Et(kT),
    RT = Ee({}, Zi, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    AT = Et(RT),
    MT = Ee({}, Zi, {
      clipboardData: function (e) {
        return "clipboardData" in e ? e.clipboardData : window.clipboardData;
      },
    }),
    NT = Et(MT),
    OT = Ee({}, Zi, { data: 0 }),
    np = Et(OT),
    LT = {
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
      MozPrintableKey: "Unidentified",
    },
    DT = {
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
      224: "Meta",
    },
    IT = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function jT(e) {
    var t = this.nativeEvent;
    return t.getModifierState
      ? t.getModifierState(e)
      : (e = IT[e])
      ? !!t[e]
      : !1;
  }
  function ef() {
    return jT;
  }
  var FT = Ee({}, ws, {
      key: function (e) {
        if (e.key) {
          var t = LT[e.key] || e.key;
          if (t !== "Unidentified") return t;
        }
        return e.type === "keypress"
          ? ((e = fa(e)), e === 13 ? "Enter" : String.fromCharCode(e))
          : e.type === "keydown" || e.type === "keyup"
          ? DT[e.keyCode] || "Unidentified"
          : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: ef,
      charCode: function (e) {
        return e.type === "keypress" ? fa(e) : 0;
      },
      keyCode: function (e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
      },
      which: function (e) {
        return e.type === "keypress"
          ? fa(e)
          : e.type === "keydown" || e.type === "keyup"
          ? e.keyCode
          : 0;
      },
    }),
    VT = Et(FT),
    _T = Ee({}, wl, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    rp = Et(_T),
    BT = Ee({}, ws, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: ef,
    }),
    zT = Et(BT),
    $T = Ee({}, Zi, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    UT = Et($T),
    WT = Ee({}, wl, {
      deltaX: function (e) {
        return "deltaX" in e
          ? e.deltaX
          : "wheelDeltaX" in e
          ? -e.wheelDeltaX
          : 0;
      },
      deltaY: function (e) {
        return "deltaY" in e
          ? e.deltaY
          : "wheelDeltaY" in e
          ? -e.wheelDeltaY
          : "wheelDelta" in e
          ? -e.wheelDelta
          : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    HT = Et(WT),
    KT = [9, 13, 27, 32],
    tf = Pn && "CompositionEvent" in window,
    Ao = null;
  Pn && "documentMode" in document && (Ao = document.documentMode);
  var YT = Pn && "TextEvent" in window && !Ao,
    gv = Pn && (!tf || (Ao && 8 < Ao && 11 >= Ao)),
    ip = " ",
    op = !1;
  function yv(e, t) {
    switch (e) {
      case "keyup":
        return KT.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function vv(e) {
    return (e = e.detail), typeof e == "object" && "data" in e ? e.data : null;
  }
  var si = !1;
  function QT(e, t) {
    switch (e) {
      case "compositionend":
        return vv(t);
      case "keypress":
        return t.which !== 32 ? null : ((op = !0), ip);
      case "textInput":
        return (e = t.data), e === ip && op ? null : e;
      default:
        return null;
    }
  }
  function GT(e, t) {
    if (si)
      return e === "compositionend" || (!tf && yv(e, t))
        ? ((e = mv()), (da = Zd = Jn = null), (si = !1), e)
        : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return gv && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var XT = {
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
    week: !0,
  };
  function sp(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!XT[e.type] : t === "textarea";
  }
  function wv(e, t, n, r) {
    Xy(r),
      (t = _a(t, "onChange")),
      0 < t.length &&
        ((n = new Jd("onChange", "change", null, n, r)),
        e.push({ event: n, listeners: t }));
  }
  var Mo = null,
    Go = null;
  function qT(e) {
    Mv(e, 0);
  }
  function xl(e) {
    var t = ui(e);
    if (Uy(t)) return e;
  }
  function ZT(e, t) {
    if (e === "change") return t;
  }
  var xv = !1;
  if (Pn) {
    var cu;
    if (Pn) {
      var du = "oninput" in document;
      if (!du) {
        var ap = document.createElement("div");
        ap.setAttribute("oninput", "return;"),
          (du = typeof ap.oninput == "function");
      }
      cu = du;
    } else cu = !1;
    xv = cu && (!document.documentMode || 9 < document.documentMode);
  }
  function lp() {
    Mo && (Mo.detachEvent("onpropertychange", Sv), (Go = Mo = null));
  }
  function Sv(e) {
    if (e.propertyName === "value" && xl(Go)) {
      var t = [];
      wv(t, Go, e, Yd(e)), ev(qT, t);
    }
  }
  function JT(e, t, n) {
    e === "focusin"
      ? (lp(), (Mo = t), (Go = n), Mo.attachEvent("onpropertychange", Sv))
      : e === "focusout" && lp();
  }
  function eb(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return xl(Go);
  }
  function tb(e, t) {
    if (e === "click") return xl(t);
  }
  function nb(e, t) {
    if (e === "input" || e === "change") return xl(t);
  }
  function rb(e, t) {
    return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
  }
  var qt = typeof Object.is == "function" ? Object.is : rb;
  function Xo(e, t) {
    if (qt(e, t)) return !0;
    if (
      typeof e != "object" ||
      e === null ||
      typeof t != "object" ||
      t === null
    )
      return !1;
    var n = Object.keys(e),
      r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var i = n[r];
      if (!ec.call(t, i) || !qt(e[i], t[i])) return !1;
    }
    return !0;
  }
  function up(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function cp(e, t) {
    var n = up(e);
    e = 0;
    for (var r; n; ) {
      if (n.nodeType === 3) {
        if (((r = e + n.textContent.length), e <= t && r >= t))
          return { node: n, offset: t - e };
        e = r;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = up(n);
    }
  }
  function Tv(e, t) {
    return e && t
      ? e === t
        ? !0
        : e && e.nodeType === 3
        ? !1
        : t && t.nodeType === 3
        ? Tv(e, t.parentNode)
        : "contains" in e
        ? e.contains(t)
        : e.compareDocumentPosition
        ? !!(e.compareDocumentPosition(t) & 16)
        : !1
      : !1;
  }
  function bv() {
    for (var e = window, t = Oa(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Oa(e.document);
    }
    return t;
  }
  function nf(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return (
      t &&
      ((t === "input" &&
        (e.type === "text" ||
          e.type === "search" ||
          e.type === "tel" ||
          e.type === "url" ||
          e.type === "password")) ||
        t === "textarea" ||
        e.contentEditable === "true")
    );
  }
  function ib(e) {
    var t = bv(),
      n = e.focusedElem,
      r = e.selectionRange;
    if (
      t !== n &&
      n &&
      n.ownerDocument &&
      Tv(n.ownerDocument.documentElement, n)
    ) {
      if (r !== null && nf(n)) {
        if (
          ((t = r.start),
          (e = r.end),
          e === void 0 && (e = t),
          "selectionStart" in n)
        )
          (n.selectionStart = t),
            (n.selectionEnd = Math.min(e, n.value.length));
        else if (
          ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
          e.getSelection)
        ) {
          e = e.getSelection();
          var i = n.textContent.length,
            o = Math.min(r.start, i);
          (r = r.end === void 0 ? o : Math.min(r.end, i)),
            !e.extend && o > r && ((i = r), (r = o), (o = i)),
            (i = cp(n, o));
          var s = cp(n, r);
          i &&
            s &&
            (e.rangeCount !== 1 ||
              e.anchorNode !== i.node ||
              e.anchorOffset !== i.offset ||
              e.focusNode !== s.node ||
              e.focusOffset !== s.offset) &&
            ((t = t.createRange()),
            t.setStart(i.node, i.offset),
            e.removeAllRanges(),
            o > r
              ? (e.addRange(t), e.extend(s.node, s.offset))
              : (t.setEnd(s.node, s.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; (e = e.parentNode); )
        e.nodeType === 1 &&
          t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
        (e = t[n]),
          (e.element.scrollLeft = e.left),
          (e.element.scrollTop = e.top);
    }
  }
  var ob = Pn && "documentMode" in document && 11 >= document.documentMode,
    ai = null,
    wc = null,
    No = null,
    xc = !1;
  function dp(e, t, n) {
    var r =
      n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    xc ||
      ai == null ||
      ai !== Oa(r) ||
      ((r = ai),
      "selectionStart" in r && nf(r)
        ? (r = { start: r.selectionStart, end: r.selectionEnd })
        : ((r = (
            (r.ownerDocument && r.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (r = {
            anchorNode: r.anchorNode,
            anchorOffset: r.anchorOffset,
            focusNode: r.focusNode,
            focusOffset: r.focusOffset,
          })),
      (No && Xo(No, r)) ||
        ((No = r),
        (r = _a(wc, "onSelect")),
        0 < r.length &&
          ((t = new Jd("onSelect", "select", null, t, n)),
          e.push({ event: t, listeners: r }),
          (t.target = ai))));
  }
  function Us(e, t) {
    var n = {};
    return (
      (n[e.toLowerCase()] = t.toLowerCase()),
      (n["Webkit" + e] = "webkit" + t),
      (n["Moz" + e] = "moz" + t),
      n
    );
  }
  var li = {
      animationend: Us("Animation", "AnimationEnd"),
      animationiteration: Us("Animation", "AnimationIteration"),
      animationstart: Us("Animation", "AnimationStart"),
      transitionend: Us("Transition", "TransitionEnd"),
    },
    fu = {},
    Ev = {};
  Pn &&
    ((Ev = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete li.animationend.animation,
      delete li.animationiteration.animation,
      delete li.animationstart.animation),
    "TransitionEvent" in window || delete li.transitionend.transition);
  function Sl(e) {
    if (fu[e]) return fu[e];
    if (!li[e]) return e;
    var t = li[e],
      n;
    for (n in t) if (t.hasOwnProperty(n) && n in Ev) return (fu[e] = t[n]);
    return e;
  }
  var Cv = Sl("animationend"),
    Pv = Sl("animationiteration"),
    kv = Sl("animationstart"),
    Rv = Sl("transitionend"),
    Av = new Map(),
    fp =
      "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " "
      );
  function wr(e, t) {
    Av.set(e, t), Xr(t, [e]);
  }
  for (var hu = 0; hu < fp.length; hu++) {
    var pu = fp[hu],
      sb = pu.toLowerCase(),
      ab = pu[0].toUpperCase() + pu.slice(1);
    wr(sb, "on" + ab);
  }
  wr(Cv, "onAnimationEnd");
  wr(Pv, "onAnimationIteration");
  wr(kv, "onAnimationStart");
  wr("dblclick", "onDoubleClick");
  wr("focusin", "onFocus");
  wr("focusout", "onBlur");
  wr(Rv, "onTransitionEnd");
  _i("onMouseEnter", ["mouseout", "mouseover"]);
  _i("onMouseLeave", ["mouseout", "mouseover"]);
  _i("onPointerEnter", ["pointerout", "pointerover"]);
  _i("onPointerLeave", ["pointerout", "pointerover"]);
  Xr(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(
      " "
    )
  );
  Xr(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  );
  Xr("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
  Xr(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  );
  Xr(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  );
  Xr(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Co =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " "
      ),
    lb = new Set(
      "cancel close invalid load scroll toggle".split(" ").concat(Co)
    );
  function hp(e, t, n) {
    var r = e.type || "unknown-event";
    (e.currentTarget = n), sT(r, t, void 0, e), (e.currentTarget = null);
  }
  function Mv(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n],
        i = r.event;
      r = r.listeners;
      e: {
        var o = void 0;
        if (t)
          for (var s = r.length - 1; 0 <= s; s--) {
            var a = r[s],
              l = a.instance,
              u = a.currentTarget;
            if (((a = a.listener), l !== o && i.isPropagationStopped()))
              break e;
            hp(i, a, u), (o = l);
          }
        else
          for (s = 0; s < r.length; s++) {
            if (
              ((a = r[s]),
              (l = a.instance),
              (u = a.currentTarget),
              (a = a.listener),
              l !== o && i.isPropagationStopped())
            )
              break e;
            hp(i, a, u), (o = l);
          }
      }
    }
    if (Da) throw ((e = mc), (Da = !1), (mc = null), e);
  }
  function me(e, t) {
    var n = t[Cc];
    n === void 0 && (n = t[Cc] = new Set());
    var r = e + "__bubble";
    n.has(r) || (Nv(t, e, 2, !1), n.add(r));
  }
  function mu(e, t, n) {
    var r = 0;
    t && (r |= 4), Nv(n, e, r, t);
  }
  var Ws = "_reactListening" + Math.random().toString(36).slice(2);
  function qo(e) {
    if (!e[Ws]) {
      (e[Ws] = !0),
        Vy.forEach(function (n) {
          n !== "selectionchange" && (lb.has(n) || mu(n, !1, e), mu(n, !0, e));
        });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Ws] || ((t[Ws] = !0), mu("selectionchange", !1, t));
    }
  }
  function Nv(e, t, n, r) {
    switch (pv(t)) {
      case 1:
        var i = TT;
        break;
      case 4:
        i = bT;
        break;
      default:
        i = qd;
    }
    (n = i.bind(null, t, n, e)),
      (i = void 0),
      !pc ||
        (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
        (i = !0),
      r
        ? i !== void 0
          ? e.addEventListener(t, n, { capture: !0, passive: i })
          : e.addEventListener(t, n, !0)
        : i !== void 0
        ? e.addEventListener(t, n, { passive: i })
        : e.addEventListener(t, n, !1);
  }
  function gu(e, t, n, r, i) {
    var o = r;
    if (!(t & 1) && !(t & 2) && r !== null)
      e: for (;;) {
        if (r === null) return;
        var s = r.tag;
        if (s === 3 || s === 4) {
          var a = r.stateNode.containerInfo;
          if (a === i || (a.nodeType === 8 && a.parentNode === i)) break;
          if (s === 4)
            for (s = r.return; s !== null; ) {
              var l = s.tag;
              if (
                (l === 3 || l === 4) &&
                ((l = s.stateNode.containerInfo),
                l === i || (l.nodeType === 8 && l.parentNode === i))
              )
                return;
              s = s.return;
            }
          for (; a !== null; ) {
            if (((s = Mr(a)), s === null)) return;
            if (((l = s.tag), l === 5 || l === 6)) {
              r = o = s;
              continue e;
            }
            a = a.parentNode;
          }
        }
        r = r.return;
      }
    ev(function () {
      var u = o,
        c = Yd(n),
        d = [];
      e: {
        var f = Av.get(e);
        if (f !== void 0) {
          var h = Jd,
            w = e;
          switch (e) {
            case "keypress":
              if (fa(n) === 0) break e;
            case "keydown":
            case "keyup":
              h = VT;
              break;
            case "focusin":
              (w = "focus"), (h = uu);
              break;
            case "focusout":
              (w = "blur"), (h = uu);
              break;
            case "beforeblur":
            case "afterblur":
              h = uu;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              h = tp;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              h = PT;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              h = zT;
              break;
            case Cv:
            case Pv:
            case kv:
              h = AT;
              break;
            case Rv:
              h = UT;
              break;
            case "scroll":
              h = ET;
              break;
            case "wheel":
              h = HT;
              break;
            case "copy":
            case "cut":
            case "paste":
              h = NT;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              h = rp;
          }
          var g = (t & 4) !== 0,
            v = !g && e === "scroll",
            p = g ? (f !== null ? f + "Capture" : null) : f;
          g = [];
          for (var m = u, y; m !== null; ) {
            y = m;
            var S = y.stateNode;
            if (
              (y.tag === 5 &&
                S !== null &&
                ((y = S),
                p !== null &&
                  ((S = Ho(m, p)), S != null && g.push(Zo(m, S, y)))),
              v)
            )
              break;
            m = m.return;
          }
          0 < g.length &&
            ((f = new h(f, w, null, n, c)), d.push({ event: f, listeners: g }));
        }
      }
      if (!(t & 7)) {
        e: {
          if (
            ((f = e === "mouseover" || e === "pointerover"),
            (h = e === "mouseout" || e === "pointerout"),
            f &&
              n !== fc &&
              (w = n.relatedTarget || n.fromElement) &&
              (Mr(w) || w[kn]))
          )
            break e;
          if (
            (h || f) &&
            ((f =
              c.window === c
                ? c
                : (f = c.ownerDocument)
                ? f.defaultView || f.parentWindow
                : window),
            h
              ? ((w = n.relatedTarget || n.toElement),
                (h = u),
                (w = w ? Mr(w) : null),
                w !== null &&
                  ((v = qr(w)), w !== v || (w.tag !== 5 && w.tag !== 6)) &&
                  (w = null))
              : ((h = null), (w = u)),
            h !== w)
          ) {
            if (
              ((g = tp),
              (S = "onMouseLeave"),
              (p = "onMouseEnter"),
              (m = "mouse"),
              (e === "pointerout" || e === "pointerover") &&
                ((g = rp),
                (S = "onPointerLeave"),
                (p = "onPointerEnter"),
                (m = "pointer")),
              (v = h == null ? f : ui(h)),
              (y = w == null ? f : ui(w)),
              (f = new g(S, m + "leave", h, n, c)),
              (f.target = v),
              (f.relatedTarget = y),
              (S = null),
              Mr(c) === u &&
                ((g = new g(p, m + "enter", w, n, c)),
                (g.target = y),
                (g.relatedTarget = v),
                (S = g)),
              (v = S),
              h && w)
            )
              t: {
                for (g = h, p = w, m = 0, y = g; y; y = ti(y)) m++;
                for (y = 0, S = p; S; S = ti(S)) y++;
                for (; 0 < m - y; ) (g = ti(g)), m--;
                for (; 0 < y - m; ) (p = ti(p)), y--;
                for (; m--; ) {
                  if (g === p || (p !== null && g === p.alternate)) break t;
                  (g = ti(g)), (p = ti(p));
                }
                g = null;
              }
            else g = null;
            h !== null && pp(d, f, h, g, !1),
              w !== null && v !== null && pp(d, v, w, g, !0);
          }
        }
        e: {
          if (
            ((f = u ? ui(u) : window),
            (h = f.nodeName && f.nodeName.toLowerCase()),
            h === "select" || (h === "input" && f.type === "file"))
          )
            var C = ZT;
          else if (sp(f))
            if (xv) C = nb;
            else {
              C = eb;
              var P = JT;
            }
          else
            (h = f.nodeName) &&
              h.toLowerCase() === "input" &&
              (f.type === "checkbox" || f.type === "radio") &&
              (C = tb);
          if (C && (C = C(e, u))) {
            wv(d, C, n, c);
            break e;
          }
          P && P(e, f, u),
            e === "focusout" &&
              (P = f._wrapperState) &&
              P.controlled &&
              f.type === "number" &&
              ac(f, "number", f.value);
        }
        switch (((P = u ? ui(u) : window), e)) {
          case "focusin":
            (sp(P) || P.contentEditable === "true") &&
              ((ai = P), (wc = u), (No = null));
            break;
          case "focusout":
            No = wc = ai = null;
            break;
          case "mousedown":
            xc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            (xc = !1), dp(d, n, c);
            break;
          case "selectionchange":
            if (ob) break;
          case "keydown":
          case "keyup":
            dp(d, n, c);
        }
        var k;
        if (tf)
          e: {
            switch (e) {
              case "compositionstart":
                var R = "onCompositionStart";
                break e;
              case "compositionend":
                R = "onCompositionEnd";
                break e;
              case "compositionupdate":
                R = "onCompositionUpdate";
                break e;
            }
            R = void 0;
          }
        else
          si
            ? yv(e, n) && (R = "onCompositionEnd")
            : e === "keydown" &&
              n.keyCode === 229 &&
              (R = "onCompositionStart");
        R &&
          (gv &&
            n.locale !== "ko" &&
            (si || R !== "onCompositionStart"
              ? R === "onCompositionEnd" && si && (k = mv())
              : ((Jn = c),
                (Zd = "value" in Jn ? Jn.value : Jn.textContent),
                (si = !0))),
          (P = _a(u, R)),
          0 < P.length &&
            ((R = new np(R, e, null, n, c)),
            d.push({ event: R, listeners: P }),
            k ? (R.data = k) : ((k = vv(n)), k !== null && (R.data = k)))),
          (k = YT ? QT(e, n) : GT(e, n)) &&
            ((u = _a(u, "onBeforeInput")),
            0 < u.length &&
              ((c = new np("onBeforeInput", "beforeinput", null, n, c)),
              d.push({ event: c, listeners: u }),
              (c.data = k)));
      }
      Mv(d, t);
    });
  }
  function Zo(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function _a(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var i = e,
        o = i.stateNode;
      i.tag === 5 &&
        o !== null &&
        ((i = o),
        (o = Ho(e, n)),
        o != null && r.unshift(Zo(e, o, i)),
        (o = Ho(e, t)),
        o != null && r.push(Zo(e, o, i))),
        (e = e.return);
    }
    return r;
  }
  function ti(e) {
    if (e === null) return null;
    do e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function pp(e, t, n, r, i) {
    for (var o = t._reactName, s = []; n !== null && n !== r; ) {
      var a = n,
        l = a.alternate,
        u = a.stateNode;
      if (l !== null && l === r) break;
      a.tag === 5 &&
        u !== null &&
        ((a = u),
        i
          ? ((l = Ho(n, o)), l != null && s.unshift(Zo(n, l, a)))
          : i || ((l = Ho(n, o)), l != null && s.push(Zo(n, l, a)))),
        (n = n.return);
    }
    s.length !== 0 && e.push({ event: t, listeners: s });
  }
  var ub = /\r\n?/g,
    cb = /\u0000|\uFFFD/g;
  function mp(e) {
    return (typeof e == "string" ? e : "" + e)
      .replace(
        ub,
        `
`
      )
      .replace(cb, "");
  }
  function Hs(e, t, n) {
    if (((t = mp(t)), mp(e) !== t && n)) throw Error(I(425));
  }
  function Ba() {}
  var Sc = null,
    Tc = null;
  function bc(e, t) {
    return (
      e === "textarea" ||
      e === "noscript" ||
      typeof t.children == "string" ||
      typeof t.children == "number" ||
      (typeof t.dangerouslySetInnerHTML == "object" &&
        t.dangerouslySetInnerHTML !== null &&
        t.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Ec = typeof setTimeout == "function" ? setTimeout : void 0,
    db = typeof clearTimeout == "function" ? clearTimeout : void 0,
    gp = typeof Promise == "function" ? Promise : void 0,
    fb =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof gp < "u"
        ? function (e) {
            return gp.resolve(null).then(e).catch(hb);
          }
        : Ec;
  function hb(e) {
    setTimeout(function () {
      throw e;
    });
  }
  function yu(e, t) {
    var n = t,
      r = 0;
    do {
      var i = n.nextSibling;
      if ((e.removeChild(n), i && i.nodeType === 8))
        if (((n = i.data), n === "/$")) {
          if (r === 0) {
            e.removeChild(i), Qo(t);
            return;
          }
          r--;
        } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
      n = i;
    } while (n);
    Qo(t);
  }
  function sr(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function yp(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var Ji = Math.random().toString(36).slice(2),
    un = "__reactFiber$" + Ji,
    Jo = "__reactProps$" + Ji,
    kn = "__reactContainer$" + Ji,
    Cc = "__reactEvents$" + Ji,
    pb = "__reactListeners$" + Ji,
    mb = "__reactHandles$" + Ji;
  function Mr(e) {
    var t = e[un];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if ((t = n[kn] || n[un])) {
        if (
          ((n = t.alternate),
          t.child !== null || (n !== null && n.child !== null))
        )
          for (e = yp(e); e !== null; ) {
            if ((n = e[un])) return n;
            e = yp(e);
          }
        return t;
      }
      (e = n), (n = e.parentNode);
    }
    return null;
  }
  function xs(e) {
    return (
      (e = e[un] || e[kn]),
      !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3)
        ? null
        : e
    );
  }
  function ui(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(I(33));
  }
  function Tl(e) {
    return e[Jo] || null;
  }
  var Pc = [],
    ci = -1;
  function xr(e) {
    return { current: e };
  }
  function ge(e) {
    0 > ci || ((e.current = Pc[ci]), (Pc[ci] = null), ci--);
  }
  function he(e, t) {
    ci++, (Pc[ci] = e.current), (e.current = t);
  }
  var fr = {},
    Qe = xr(fr),
    ct = xr(!1),
    Wr = fr;
  function Bi(e, t) {
    var n = e.type.contextTypes;
    if (!n) return fr;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
      return r.__reactInternalMemoizedMaskedChildContext;
    var i = {},
      o;
    for (o in n) i[o] = t[o];
    return (
      r &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = t),
        (e.__reactInternalMemoizedMaskedChildContext = i)),
      i
    );
  }
  function dt(e) {
    return (e = e.childContextTypes), e != null;
  }
  function za() {
    ge(ct), ge(Qe);
  }
  function vp(e, t, n) {
    if (Qe.current !== fr) throw Error(I(168));
    he(Qe, t), he(ct, n);
  }
  function Ov(e, t, n) {
    var r = e.stateNode;
    if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
      return n;
    r = r.getChildContext();
    for (var i in r) if (!(i in t)) throw Error(I(108, JS(e) || "Unknown", i));
    return Ee({}, n, r);
  }
  function $a(e) {
    return (
      (e =
        ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) ||
        fr),
      (Wr = Qe.current),
      he(Qe, e),
      he(ct, ct.current),
      !0
    );
  }
  function wp(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(I(169));
    n
      ? ((e = Ov(e, t, Wr)),
        (r.__reactInternalMemoizedMergedChildContext = e),
        ge(ct),
        ge(Qe),
        he(Qe, e))
      : ge(ct),
      he(ct, n);
  }
  var Sn = null,
    bl = !1,
    vu = !1;
  function Lv(e) {
    Sn === null ? (Sn = [e]) : Sn.push(e);
  }
  function gb(e) {
    (bl = !0), Lv(e);
  }
  function Sr() {
    if (!vu && Sn !== null) {
      vu = !0;
      var e = 0,
        t = ce;
      try {
        var n = Sn;
        for (ce = 1; e < n.length; e++) {
          var r = n[e];
          do r = r(!0);
          while (r !== null);
        }
        (Sn = null), (bl = !1);
      } catch (i) {
        throw (Sn !== null && (Sn = Sn.slice(e + 1)), iv(Qd, Sr), i);
      } finally {
        (ce = t), (vu = !1);
      }
    }
    return null;
  }
  var di = [],
    fi = 0,
    Ua = null,
    Wa = 0,
    Pt = [],
    kt = 0,
    Hr = null,
    bn = 1,
    En = "";
  function kr(e, t) {
    (di[fi++] = Wa), (di[fi++] = Ua), (Ua = e), (Wa = t);
  }
  function Dv(e, t, n) {
    (Pt[kt++] = bn), (Pt[kt++] = En), (Pt[kt++] = Hr), (Hr = e);
    var r = bn;
    e = En;
    var i = 32 - Qt(r) - 1;
    (r &= ~(1 << i)), (n += 1);
    var o = 32 - Qt(t) + i;
    if (30 < o) {
      var s = i - (i % 5);
      (o = (r & ((1 << s) - 1)).toString(32)),
        (r >>= s),
        (i -= s),
        (bn = (1 << (32 - Qt(t) + i)) | (n << i) | r),
        (En = o + e);
    } else (bn = (1 << o) | (n << i) | r), (En = e);
  }
  function rf(e) {
    e.return !== null && (kr(e, 1), Dv(e, 1, 0));
  }
  function of(e) {
    for (; e === Ua; )
      (Ua = di[--fi]), (di[fi] = null), (Wa = di[--fi]), (di[fi] = null);
    for (; e === Hr; )
      (Hr = Pt[--kt]),
        (Pt[kt] = null),
        (En = Pt[--kt]),
        (Pt[kt] = null),
        (bn = Pt[--kt]),
        (Pt[kt] = null);
  }
  var xt = null,
    wt = null,
    ve = !1,
    Kt = null;
  function Iv(e, t) {
    var n = Rt(5, null, null, 0);
    (n.elementType = "DELETED"),
      (n.stateNode = t),
      (n.return = e),
      (t = e.deletions),
      t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n);
  }
  function xp(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return (
          (t =
            t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
              ? null
              : t),
          t !== null
            ? ((e.stateNode = t), (xt = e), (wt = sr(t.firstChild)), !0)
            : !1
        );
      case 6:
        return (
          (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
          t !== null ? ((e.stateNode = t), (xt = e), (wt = null), !0) : !1
        );
      case 13:
        return (
          (t = t.nodeType !== 8 ? null : t),
          t !== null
            ? ((n = Hr !== null ? { id: bn, overflow: En } : null),
              (e.memoizedState = {
                dehydrated: t,
                treeContext: n,
                retryLane: 1073741824,
              }),
              (n = Rt(18, null, null, 0)),
              (n.stateNode = t),
              (n.return = e),
              (e.child = n),
              (xt = e),
              (wt = null),
              !0)
            : !1
        );
      default:
        return !1;
    }
  }
  function kc(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Rc(e) {
    if (ve) {
      var t = wt;
      if (t) {
        var n = t;
        if (!xp(e, t)) {
          if (kc(e)) throw Error(I(418));
          t = sr(n.nextSibling);
          var r = xt;
          t && xp(e, t)
            ? Iv(r, n)
            : ((e.flags = (e.flags & -4097) | 2), (ve = !1), (xt = e));
        }
      } else {
        if (kc(e)) throw Error(I(418));
        (e.flags = (e.flags & -4097) | 2), (ve = !1), (xt = e);
      }
    }
  }
  function Sp(e) {
    for (
      e = e.return;
      e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;

    )
      e = e.return;
    xt = e;
  }
  function Ks(e) {
    if (e !== xt) return !1;
    if (!ve) return Sp(e), (ve = !0), !1;
    var t;
    if (
      ((t = e.tag !== 3) &&
        !(t = e.tag !== 5) &&
        ((t = e.type),
        (t = t !== "head" && t !== "body" && !bc(e.type, e.memoizedProps))),
      t && (t = wt))
    ) {
      if (kc(e)) throw (jv(), Error(I(418)));
      for (; t; ) Iv(e, t), (t = sr(t.nextSibling));
    }
    if ((Sp(e), e.tag === 13)) {
      if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
        throw Error(I(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                wt = sr(e.nextSibling);
                break e;
              }
              t--;
            } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
          }
          e = e.nextSibling;
        }
        wt = null;
      }
    } else wt = xt ? sr(e.stateNode.nextSibling) : null;
    return !0;
  }
  function jv() {
    for (var e = wt; e; ) e = sr(e.nextSibling);
  }
  function zi() {
    (wt = xt = null), (ve = !1);
  }
  function sf(e) {
    Kt === null ? (Kt = [e]) : Kt.push(e);
  }
  var yb = Ln.ReactCurrentBatchConfig;
  function po(e, t, n) {
    if (
      ((e = n.ref),
      e !== null && typeof e != "function" && typeof e != "object")
    ) {
      if (n._owner) {
        if (((n = n._owner), n)) {
          if (n.tag !== 1) throw Error(I(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(I(147, e));
        var i = r,
          o = "" + e;
        return t !== null &&
          t.ref !== null &&
          typeof t.ref == "function" &&
          t.ref._stringRef === o
          ? t.ref
          : ((t = function (s) {
              var a = i.refs;
              s === null ? delete a[o] : (a[o] = s);
            }),
            (t._stringRef = o),
            t);
      }
      if (typeof e != "string") throw Error(I(284));
      if (!n._owner) throw Error(I(290, e));
    }
    return e;
  }
  function Ys(e, t) {
    throw (
      ((e = Object.prototype.toString.call(t)),
      Error(
        I(
          31,
          e === "[object Object]"
            ? "object with keys {" + Object.keys(t).join(", ") + "}"
            : e
        )
      ))
    );
  }
  function Tp(e) {
    var t = e._init;
    return t(e._payload);
  }
  function Fv(e) {
    function t(p, m) {
      if (e) {
        var y = p.deletions;
        y === null ? ((p.deletions = [m]), (p.flags |= 16)) : y.push(m);
      }
    }
    function n(p, m) {
      if (!e) return null;
      for (; m !== null; ) t(p, m), (m = m.sibling);
      return null;
    }
    function r(p, m) {
      for (p = new Map(); m !== null; )
        m.key !== null ? p.set(m.key, m) : p.set(m.index, m), (m = m.sibling);
      return p;
    }
    function i(p, m) {
      return (p = cr(p, m)), (p.index = 0), (p.sibling = null), p;
    }
    function o(p, m, y) {
      return (
        (p.index = y),
        e
          ? ((y = p.alternate),
            y !== null
              ? ((y = y.index), y < m ? ((p.flags |= 2), m) : y)
              : ((p.flags |= 2), m))
          : ((p.flags |= 1048576), m)
      );
    }
    function s(p) {
      return e && p.alternate === null && (p.flags |= 2), p;
    }
    function a(p, m, y, S) {
      return m === null || m.tag !== 6
        ? ((m = Cu(y, p.mode, S)), (m.return = p), m)
        : ((m = i(m, y)), (m.return = p), m);
    }
    function l(p, m, y, S) {
      var C = y.type;
      return C === oi
        ? c(p, m, y.props.children, S, y.key)
        : m !== null &&
          (m.elementType === C ||
            (typeof C == "object" &&
              C !== null &&
              C.$$typeof === Wn &&
              Tp(C) === m.type))
        ? ((S = i(m, y.props)), (S.ref = po(p, m, y)), (S.return = p), S)
        : ((S = wa(y.type, y.key, y.props, null, p.mode, S)),
          (S.ref = po(p, m, y)),
          (S.return = p),
          S);
    }
    function u(p, m, y, S) {
      return m === null ||
        m.tag !== 4 ||
        m.stateNode.containerInfo !== y.containerInfo ||
        m.stateNode.implementation !== y.implementation
        ? ((m = Pu(y, p.mode, S)), (m.return = p), m)
        : ((m = i(m, y.children || [])), (m.return = p), m);
    }
    function c(p, m, y, S, C) {
      return m === null || m.tag !== 7
        ? ((m = $r(y, p.mode, S, C)), (m.return = p), m)
        : ((m = i(m, y)), (m.return = p), m);
    }
    function d(p, m, y) {
      if ((typeof m == "string" && m !== "") || typeof m == "number")
        return (m = Cu("" + m, p.mode, y)), (m.return = p), m;
      if (typeof m == "object" && m !== null) {
        switch (m.$$typeof) {
          case js:
            return (
              (y = wa(m.type, m.key, m.props, null, p.mode, y)),
              (y.ref = po(p, null, m)),
              (y.return = p),
              y
            );
          case ii:
            return (m = Pu(m, p.mode, y)), (m.return = p), m;
          case Wn:
            var S = m._init;
            return d(p, S(m._payload), y);
        }
        if (bo(m) || lo(m))
          return (m = $r(m, p.mode, y, null)), (m.return = p), m;
        Ys(p, m);
      }
      return null;
    }
    function f(p, m, y, S) {
      var C = m !== null ? m.key : null;
      if ((typeof y == "string" && y !== "") || typeof y == "number")
        return C !== null ? null : a(p, m, "" + y, S);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case js:
            return y.key === C ? l(p, m, y, S) : null;
          case ii:
            return y.key === C ? u(p, m, y, S) : null;
          case Wn:
            return (C = y._init), f(p, m, C(y._payload), S);
        }
        if (bo(y) || lo(y)) return C !== null ? null : c(p, m, y, S, null);
        Ys(p, y);
      }
      return null;
    }
    function h(p, m, y, S, C) {
      if ((typeof S == "string" && S !== "") || typeof S == "number")
        return (p = p.get(y) || null), a(m, p, "" + S, C);
      if (typeof S == "object" && S !== null) {
        switch (S.$$typeof) {
          case js:
            return (
              (p = p.get(S.key === null ? y : S.key) || null), l(m, p, S, C)
            );
          case ii:
            return (
              (p = p.get(S.key === null ? y : S.key) || null), u(m, p, S, C)
            );
          case Wn:
            var P = S._init;
            return h(p, m, y, P(S._payload), C);
        }
        if (bo(S) || lo(S)) return (p = p.get(y) || null), c(m, p, S, C, null);
        Ys(m, S);
      }
      return null;
    }
    function w(p, m, y, S) {
      for (
        var C = null, P = null, k = m, R = (m = 0), D = null;
        k !== null && R < y.length;
        R++
      ) {
        k.index > R ? ((D = k), (k = null)) : (D = k.sibling);
        var L = f(p, k, y[R], S);
        if (L === null) {
          k === null && (k = D);
          break;
        }
        e && k && L.alternate === null && t(p, k),
          (m = o(L, m, R)),
          P === null ? (C = L) : (P.sibling = L),
          (P = L),
          (k = D);
      }
      if (R === y.length) return n(p, k), ve && kr(p, R), C;
      if (k === null) {
        for (; R < y.length; R++)
          (k = d(p, y[R], S)),
            k !== null &&
              ((m = o(k, m, R)),
              P === null ? (C = k) : (P.sibling = k),
              (P = k));
        return ve && kr(p, R), C;
      }
      for (k = r(p, k); R < y.length; R++)
        (D = h(k, p, R, y[R], S)),
          D !== null &&
            (e && D.alternate !== null && k.delete(D.key === null ? R : D.key),
            (m = o(D, m, R)),
            P === null ? (C = D) : (P.sibling = D),
            (P = D));
      return (
        e &&
          k.forEach(function (K) {
            return t(p, K);
          }),
        ve && kr(p, R),
        C
      );
    }
    function g(p, m, y, S) {
      var C = lo(y);
      if (typeof C != "function") throw Error(I(150));
      if (((y = C.call(y)), y == null)) throw Error(I(151));
      for (
        var P = (C = null), k = m, R = (m = 0), D = null, L = y.next();
        k !== null && !L.done;
        R++, L = y.next()
      ) {
        k.index > R ? ((D = k), (k = null)) : (D = k.sibling);
        var K = f(p, k, L.value, S);
        if (K === null) {
          k === null && (k = D);
          break;
        }
        e && k && K.alternate === null && t(p, k),
          (m = o(K, m, R)),
          P === null ? (C = K) : (P.sibling = K),
          (P = K),
          (k = D);
      }
      if (L.done) return n(p, k), ve && kr(p, R), C;
      if (k === null) {
        for (; !L.done; R++, L = y.next())
          (L = d(p, L.value, S)),
            L !== null &&
              ((m = o(L, m, R)),
              P === null ? (C = L) : (P.sibling = L),
              (P = L));
        return ve && kr(p, R), C;
      }
      for (k = r(p, k); !L.done; R++, L = y.next())
        (L = h(k, p, R, L.value, S)),
          L !== null &&
            (e && L.alternate !== null && k.delete(L.key === null ? R : L.key),
            (m = o(L, m, R)),
            P === null ? (C = L) : (P.sibling = L),
            (P = L));
      return (
        e &&
          k.forEach(function (z) {
            return t(p, z);
          }),
        ve && kr(p, R),
        C
      );
    }
    function v(p, m, y, S) {
      if (
        (typeof y == "object" &&
          y !== null &&
          y.type === oi &&
          y.key === null &&
          (y = y.props.children),
        typeof y == "object" && y !== null)
      ) {
        switch (y.$$typeof) {
          case js:
            e: {
              for (var C = y.key, P = m; P !== null; ) {
                if (P.key === C) {
                  if (((C = y.type), C === oi)) {
                    if (P.tag === 7) {
                      n(p, P.sibling),
                        (m = i(P, y.props.children)),
                        (m.return = p),
                        (p = m);
                      break e;
                    }
                  } else if (
                    P.elementType === C ||
                    (typeof C == "object" &&
                      C !== null &&
                      C.$$typeof === Wn &&
                      Tp(C) === P.type)
                  ) {
                    n(p, P.sibling),
                      (m = i(P, y.props)),
                      (m.ref = po(p, P, y)),
                      (m.return = p),
                      (p = m);
                    break e;
                  }
                  n(p, P);
                  break;
                } else t(p, P);
                P = P.sibling;
              }
              y.type === oi
                ? ((m = $r(y.props.children, p.mode, S, y.key)),
                  (m.return = p),
                  (p = m))
                : ((S = wa(y.type, y.key, y.props, null, p.mode, S)),
                  (S.ref = po(p, m, y)),
                  (S.return = p),
                  (p = S));
            }
            return s(p);
          case ii:
            e: {
              for (P = y.key; m !== null; ) {
                if (m.key === P)
                  if (
                    m.tag === 4 &&
                    m.stateNode.containerInfo === y.containerInfo &&
                    m.stateNode.implementation === y.implementation
                  ) {
                    n(p, m.sibling),
                      (m = i(m, y.children || [])),
                      (m.return = p),
                      (p = m);
                    break e;
                  } else {
                    n(p, m);
                    break;
                  }
                else t(p, m);
                m = m.sibling;
              }
              (m = Pu(y, p.mode, S)), (m.return = p), (p = m);
            }
            return s(p);
          case Wn:
            return (P = y._init), v(p, m, P(y._payload), S);
        }
        if (bo(y)) return w(p, m, y, S);
        if (lo(y)) return g(p, m, y, S);
        Ys(p, y);
      }
      return (typeof y == "string" && y !== "") || typeof y == "number"
        ? ((y = "" + y),
          m !== null && m.tag === 6
            ? (n(p, m.sibling), (m = i(m, y)), (m.return = p), (p = m))
            : (n(p, m), (m = Cu(y, p.mode, S)), (m.return = p), (p = m)),
          s(p))
        : n(p, m);
    }
    return v;
  }
  var $i = Fv(!0),
    Vv = Fv(!1),
    Ha = xr(null),
    Ka = null,
    hi = null,
    af = null;
  function lf() {
    af = hi = Ka = null;
  }
  function uf(e) {
    var t = Ha.current;
    ge(Ha), (e._currentValue = t);
  }
  function Ac(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if (
        ((e.childLanes & t) !== t
          ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
          : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
        e === n)
      )
        break;
      e = e.return;
    }
  }
  function Ci(e, t) {
    (Ka = e),
      (af = hi = null),
      (e = e.dependencies),
      e !== null &&
        e.firstContext !== null &&
        (e.lanes & t && (ut = !0), (e.firstContext = null));
  }
  function Nt(e) {
    var t = e._currentValue;
    if (af !== e)
      if (((e = { context: e, memoizedValue: t, next: null }), hi === null)) {
        if (Ka === null) throw Error(I(308));
        (hi = e), (Ka.dependencies = { lanes: 0, firstContext: e });
      } else hi = hi.next = e;
    return t;
  }
  var Nr = null;
  function cf(e) {
    Nr === null ? (Nr = [e]) : Nr.push(e);
  }
  function _v(e, t, n, r) {
    var i = t.interleaved;
    return (
      i === null ? ((n.next = n), cf(t)) : ((n.next = i.next), (i.next = n)),
      (t.interleaved = n),
      Rn(e, r)
    );
  }
  function Rn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
      (e.childLanes |= t),
        (n = e.alternate),
        n !== null && (n.childLanes |= t),
        (n = e),
        (e = e.return);
    return n.tag === 3 ? n.stateNode : null;
  }
  var Hn = !1;
  function df(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, interleaved: null, lanes: 0 },
      effects: null,
    };
  }
  function Bv(e, t) {
    (e = e.updateQueue),
      t.updateQueue === e &&
        (t.updateQueue = {
          baseState: e.baseState,
          firstBaseUpdate: e.firstBaseUpdate,
          lastBaseUpdate: e.lastBaseUpdate,
          shared: e.shared,
          effects: e.effects,
        });
  }
  function Cn(e, t) {
    return {
      eventTime: e,
      lane: t,
      tag: 0,
      payload: null,
      callback: null,
      next: null,
    };
  }
  function ar(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (((r = r.shared), oe & 2)) {
      var i = r.pending;
      return (
        i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
        (r.pending = t),
        Rn(e, n)
      );
    }
    return (
      (i = r.interleaved),
      i === null ? ((t.next = t), cf(r)) : ((t.next = i.next), (i.next = t)),
      (r.interleaved = t),
      Rn(e, n)
    );
  }
  function ha(e, t, n) {
    if (
      ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
    ) {
      var r = t.lanes;
      (r &= e.pendingLanes), (n |= r), (t.lanes = n), Gd(e, n);
    }
  }
  function bp(e, t) {
    var n = e.updateQueue,
      r = e.alternate;
    if (r !== null && ((r = r.updateQueue), n === r)) {
      var i = null,
        o = null;
      if (((n = n.firstBaseUpdate), n !== null)) {
        do {
          var s = {
            eventTime: n.eventTime,
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: n.callback,
            next: null,
          };
          o === null ? (i = o = s) : (o = o.next = s), (n = n.next);
        } while (n !== null);
        o === null ? (i = o = t) : (o = o.next = t);
      } else i = o = t;
      (n = {
        baseState: r.baseState,
        firstBaseUpdate: i,
        lastBaseUpdate: o,
        shared: r.shared,
        effects: r.effects,
      }),
        (e.updateQueue = n);
      return;
    }
    (e = n.lastBaseUpdate),
      e === null ? (n.firstBaseUpdate = t) : (e.next = t),
      (n.lastBaseUpdate = t);
  }
  function Ya(e, t, n, r) {
    var i = e.updateQueue;
    Hn = !1;
    var o = i.firstBaseUpdate,
      s = i.lastBaseUpdate,
      a = i.shared.pending;
    if (a !== null) {
      i.shared.pending = null;
      var l = a,
        u = l.next;
      (l.next = null), s === null ? (o = u) : (s.next = u), (s = l);
      var c = e.alternate;
      c !== null &&
        ((c = c.updateQueue),
        (a = c.lastBaseUpdate),
        a !== s &&
          (a === null ? (c.firstBaseUpdate = u) : (a.next = u),
          (c.lastBaseUpdate = l)));
    }
    if (o !== null) {
      var d = i.baseState;
      (s = 0), (c = u = l = null), (a = o);
      do {
        var f = a.lane,
          h = a.eventTime;
        if ((r & f) === f) {
          c !== null &&
            (c = c.next =
              {
                eventTime: h,
                lane: 0,
                tag: a.tag,
                payload: a.payload,
                callback: a.callback,
                next: null,
              });
          e: {
            var w = e,
              g = a;
            switch (((f = t), (h = n), g.tag)) {
              case 1:
                if (((w = g.payload), typeof w == "function")) {
                  d = w.call(h, d, f);
                  break e;
                }
                d = w;
                break e;
              case 3:
                w.flags = (w.flags & -65537) | 128;
              case 0:
                if (
                  ((w = g.payload),
                  (f = typeof w == "function" ? w.call(h, d, f) : w),
                  f == null)
                )
                  break e;
                d = Ee({}, d, f);
                break e;
              case 2:
                Hn = !0;
            }
          }
          a.callback !== null &&
            a.lane !== 0 &&
            ((e.flags |= 64),
            (f = i.effects),
            f === null ? (i.effects = [a]) : f.push(a));
        } else
          (h = {
            eventTime: h,
            lane: f,
            tag: a.tag,
            payload: a.payload,
            callback: a.callback,
            next: null,
          }),
            c === null ? ((u = c = h), (l = d)) : (c = c.next = h),
            (s |= f);
        if (((a = a.next), a === null)) {
          if (((a = i.shared.pending), a === null)) break;
          (f = a),
            (a = f.next),
            (f.next = null),
            (i.lastBaseUpdate = f),
            (i.shared.pending = null);
        }
      } while (!0);
      if (
        (c === null && (l = d),
        (i.baseState = l),
        (i.firstBaseUpdate = u),
        (i.lastBaseUpdate = c),
        (t = i.shared.interleaved),
        t !== null)
      ) {
        i = t;
        do (s |= i.lane), (i = i.next);
        while (i !== t);
      } else o === null && (i.shared.lanes = 0);
      (Yr |= s), (e.lanes = s), (e.memoizedState = d);
    }
  }
  function Ep(e, t, n) {
    if (((e = t.effects), (t.effects = null), e !== null))
      for (t = 0; t < e.length; t++) {
        var r = e[t],
          i = r.callback;
        if (i !== null) {
          if (((r.callback = null), (r = n), typeof i != "function"))
            throw Error(I(191, i));
          i.call(r);
        }
      }
  }
  var Ss = {},
    fn = xr(Ss),
    es = xr(Ss),
    ts = xr(Ss);
  function Or(e) {
    if (e === Ss) throw Error(I(174));
    return e;
  }
  function ff(e, t) {
    switch ((he(ts, t), he(es, e), he(fn, Ss), (e = t.nodeType), e)) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : uc(null, "");
        break;
      default:
        (e = e === 8 ? t.parentNode : t),
          (t = e.namespaceURI || null),
          (e = e.tagName),
          (t = uc(t, e));
    }
    ge(fn), he(fn, t);
  }
  function Ui() {
    ge(fn), ge(es), ge(ts);
  }
  function zv(e) {
    Or(ts.current);
    var t = Or(fn.current),
      n = uc(t, e.type);
    t !== n && (he(es, e), he(fn, n));
  }
  function hf(e) {
    es.current === e && (ge(fn), ge(es));
  }
  var xe = xr(0);
  function Qa(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (
          n !== null &&
          ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
        )
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if (t.flags & 128) return t;
      } else if (t.child !== null) {
        (t.child.return = t), (t = t.child);
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      (t.sibling.return = t.return), (t = t.sibling);
    }
    return null;
  }
  var wu = [];
  function pf() {
    for (var e = 0; e < wu.length; e++)
      wu[e]._workInProgressVersionPrimary = null;
    wu.length = 0;
  }
  var pa = Ln.ReactCurrentDispatcher,
    xu = Ln.ReactCurrentBatchConfig,
    Kr = 0,
    be = null,
    Ne = null,
    je = null,
    Ga = !1,
    Oo = !1,
    ns = 0,
    vb = 0;
  function Ue() {
    throw Error(I(321));
  }
  function mf(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!qt(e[n], t[n])) return !1;
    return !0;
  }
  function gf(e, t, n, r, i, o) {
    if (
      ((Kr = o),
      (be = t),
      (t.memoizedState = null),
      (t.updateQueue = null),
      (t.lanes = 0),
      (pa.current = e === null || e.memoizedState === null ? Tb : bb),
      (e = n(r, i)),
      Oo)
    ) {
      o = 0;
      do {
        if (((Oo = !1), (ns = 0), 25 <= o)) throw Error(I(301));
        (o += 1),
          (je = Ne = null),
          (t.updateQueue = null),
          (pa.current = Eb),
          (e = n(r, i));
      } while (Oo);
    }
    if (
      ((pa.current = Xa),
      (t = Ne !== null && Ne.next !== null),
      (Kr = 0),
      (je = Ne = be = null),
      (Ga = !1),
      t)
    )
      throw Error(I(300));
    return e;
  }
  function yf() {
    var e = ns !== 0;
    return (ns = 0), e;
  }
  function rn() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return je === null ? (be.memoizedState = je = e) : (je = je.next = e), je;
  }
  function Ot() {
    if (Ne === null) {
      var e = be.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ne.next;
    var t = je === null ? be.memoizedState : je.next;
    if (t !== null) (je = t), (Ne = e);
    else {
      if (e === null) throw Error(I(310));
      (Ne = e),
        (e = {
          memoizedState: Ne.memoizedState,
          baseState: Ne.baseState,
          baseQueue: Ne.baseQueue,
          queue: Ne.queue,
          next: null,
        }),
        je === null ? (be.memoizedState = je = e) : (je = je.next = e);
    }
    return je;
  }
  function rs(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Su(e) {
    var t = Ot(),
      n = t.queue;
    if (n === null) throw Error(I(311));
    n.lastRenderedReducer = e;
    var r = Ne,
      i = r.baseQueue,
      o = n.pending;
    if (o !== null) {
      if (i !== null) {
        var s = i.next;
        (i.next = o.next), (o.next = s);
      }
      (r.baseQueue = i = o), (n.pending = null);
    }
    if (i !== null) {
      (o = i.next), (r = r.baseState);
      var a = (s = null),
        l = null,
        u = o;
      do {
        var c = u.lane;
        if ((Kr & c) === c)
          l !== null &&
            (l = l.next =
              {
                lane: 0,
                action: u.action,
                hasEagerState: u.hasEagerState,
                eagerState: u.eagerState,
                next: null,
              }),
            (r = u.hasEagerState ? u.eagerState : e(r, u.action));
        else {
          var d = {
            lane: c,
            action: u.action,
            hasEagerState: u.hasEagerState,
            eagerState: u.eagerState,
            next: null,
          };
          l === null ? ((a = l = d), (s = r)) : (l = l.next = d),
            (be.lanes |= c),
            (Yr |= c);
        }
        u = u.next;
      } while (u !== null && u !== o);
      l === null ? (s = r) : (l.next = a),
        qt(r, t.memoizedState) || (ut = !0),
        (t.memoizedState = r),
        (t.baseState = s),
        (t.baseQueue = l),
        (n.lastRenderedState = r);
    }
    if (((e = n.interleaved), e !== null)) {
      i = e;
      do (o = i.lane), (be.lanes |= o), (Yr |= o), (i = i.next);
      while (i !== e);
    } else i === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Tu(e) {
    var t = Ot(),
      n = t.queue;
    if (n === null) throw Error(I(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch,
      i = n.pending,
      o = t.memoizedState;
    if (i !== null) {
      n.pending = null;
      var s = (i = i.next);
      do (o = e(o, s.action)), (s = s.next);
      while (s !== i);
      qt(o, t.memoizedState) || (ut = !0),
        (t.memoizedState = o),
        t.baseQueue === null && (t.baseState = o),
        (n.lastRenderedState = o);
    }
    return [o, r];
  }
  function $v() {}
  function Uv(e, t) {
    var n = be,
      r = Ot(),
      i = t(),
      o = !qt(r.memoizedState, i);
    if (
      (o && ((r.memoizedState = i), (ut = !0)),
      (r = r.queue),
      vf(Kv.bind(null, n, r, e), [e]),
      r.getSnapshot !== t || o || (je !== null && je.memoizedState.tag & 1))
    ) {
      if (
        ((n.flags |= 2048),
        is(9, Hv.bind(null, n, r, i, t), void 0, null),
        Fe === null)
      )
        throw Error(I(349));
      Kr & 30 || Wv(n, t, i);
    }
    return i;
  }
  function Wv(e, t, n) {
    (e.flags |= 16384),
      (e = { getSnapshot: t, value: n }),
      (t = be.updateQueue),
      t === null
        ? ((t = { lastEffect: null, stores: null }),
          (be.updateQueue = t),
          (t.stores = [e]))
        : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e));
  }
  function Hv(e, t, n, r) {
    (t.value = n), (t.getSnapshot = r), Yv(t) && Qv(e);
  }
  function Kv(e, t, n) {
    return n(function () {
      Yv(t) && Qv(e);
    });
  }
  function Yv(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !qt(e, n);
    } catch {
      return !0;
    }
  }
  function Qv(e) {
    var t = Rn(e, 1);
    t !== null && Gt(t, e, 1, -1);
  }
  function Cp(e) {
    var t = rn();
    return (
      typeof e == "function" && (e = e()),
      (t.memoizedState = t.baseState = e),
      (e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: rs,
        lastRenderedState: e,
      }),
      (t.queue = e),
      (e = e.dispatch = Sb.bind(null, be, e)),
      [t.memoizedState, e]
    );
  }
  function is(e, t, n, r) {
    return (
      (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
      (t = be.updateQueue),
      t === null
        ? ((t = { lastEffect: null, stores: null }),
          (be.updateQueue = t),
          (t.lastEffect = e.next = e))
        : ((n = t.lastEffect),
          n === null
            ? (t.lastEffect = e.next = e)
            : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
      e
    );
  }
  function Gv() {
    return Ot().memoizedState;
  }
  function ma(e, t, n, r) {
    var i = rn();
    (be.flags |= e),
      (i.memoizedState = is(1 | t, n, void 0, r === void 0 ? null : r));
  }
  function El(e, t, n, r) {
    var i = Ot();
    r = r === void 0 ? null : r;
    var o = void 0;
    if (Ne !== null) {
      var s = Ne.memoizedState;
      if (((o = s.destroy), r !== null && mf(r, s.deps))) {
        i.memoizedState = is(t, n, o, r);
        return;
      }
    }
    (be.flags |= e), (i.memoizedState = is(1 | t, n, o, r));
  }
  function Pp(e, t) {
    return ma(8390656, 8, e, t);
  }
  function vf(e, t) {
    return El(2048, 8, e, t);
  }
  function Xv(e, t) {
    return El(4, 2, e, t);
  }
  function qv(e, t) {
    return El(4, 4, e, t);
  }
  function Zv(e, t) {
    if (typeof t == "function")
      return (
        (e = e()),
        t(e),
        function () {
          t(null);
        }
      );
    if (t != null)
      return (
        (e = e()),
        (t.current = e),
        function () {
          t.current = null;
        }
      );
  }
  function Jv(e, t, n) {
    return (
      (n = n != null ? n.concat([e]) : null), El(4, 4, Zv.bind(null, t, e), n)
    );
  }
  function wf() {}
  function e0(e, t) {
    var n = Ot();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && mf(t, r[1])
      ? r[0]
      : ((n.memoizedState = [e, t]), e);
  }
  function t0(e, t) {
    var n = Ot();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && mf(t, r[1])
      ? r[0]
      : ((e = e()), (n.memoizedState = [e, t]), e);
  }
  function n0(e, t, n) {
    return Kr & 21
      ? (qt(n, t) ||
          ((n = av()), (be.lanes |= n), (Yr |= n), (e.baseState = !0)),
        t)
      : (e.baseState && ((e.baseState = !1), (ut = !0)), (e.memoizedState = n));
  }
  function wb(e, t) {
    var n = ce;
    (ce = n !== 0 && 4 > n ? n : 4), e(!0);
    var r = xu.transition;
    xu.transition = {};
    try {
      e(!1), t();
    } finally {
      (ce = n), (xu.transition = r);
    }
  }
  function r0() {
    return Ot().memoizedState;
  }
  function xb(e, t, n) {
    var r = ur(e);
    if (
      ((n = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      i0(e))
    )
      o0(t, n);
    else if (((n = _v(e, t, n, r)), n !== null)) {
      var i = rt();
      Gt(n, e, r, i), s0(n, t, r);
    }
  }
  function Sb(e, t, n) {
    var r = ur(e),
      i = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
    if (i0(e)) o0(t, i);
    else {
      var o = e.alternate;
      if (
        e.lanes === 0 &&
        (o === null || o.lanes === 0) &&
        ((o = t.lastRenderedReducer), o !== null)
      )
        try {
          var s = t.lastRenderedState,
            a = o(s, n);
          if (((i.hasEagerState = !0), (i.eagerState = a), qt(a, s))) {
            var l = t.interleaved;
            l === null
              ? ((i.next = i), cf(t))
              : ((i.next = l.next), (l.next = i)),
              (t.interleaved = i);
            return;
          }
        } catch {
        } finally {
        }
      (n = _v(e, t, i, r)),
        n !== null && ((i = rt()), Gt(n, e, r, i), s0(n, t, r));
    }
  }
  function i0(e) {
    var t = e.alternate;
    return e === be || (t !== null && t === be);
  }
  function o0(e, t) {
    Oo = Ga = !0;
    var n = e.pending;
    n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
      (e.pending = t);
  }
  function s0(e, t, n) {
    if (n & 4194240) {
      var r = t.lanes;
      (r &= e.pendingLanes), (n |= r), (t.lanes = n), Gd(e, n);
    }
  }
  var Xa = {
      readContext: Nt,
      useCallback: Ue,
      useContext: Ue,
      useEffect: Ue,
      useImperativeHandle: Ue,
      useInsertionEffect: Ue,
      useLayoutEffect: Ue,
      useMemo: Ue,
      useReducer: Ue,
      useRef: Ue,
      useState: Ue,
      useDebugValue: Ue,
      useDeferredValue: Ue,
      useTransition: Ue,
      useMutableSource: Ue,
      useSyncExternalStore: Ue,
      useId: Ue,
      unstable_isNewReconciler: !1,
    },
    Tb = {
      readContext: Nt,
      useCallback: function (e, t) {
        return (rn().memoizedState = [e, t === void 0 ? null : t]), e;
      },
      useContext: Nt,
      useEffect: Pp,
      useImperativeHandle: function (e, t, n) {
        return (
          (n = n != null ? n.concat([e]) : null),
          ma(4194308, 4, Zv.bind(null, t, e), n)
        );
      },
      useLayoutEffect: function (e, t) {
        return ma(4194308, 4, e, t);
      },
      useInsertionEffect: function (e, t) {
        return ma(4, 2, e, t);
      },
      useMemo: function (e, t) {
        var n = rn();
        return (
          (t = t === void 0 ? null : t),
          (e = e()),
          (n.memoizedState = [e, t]),
          e
        );
      },
      useReducer: function (e, t, n) {
        var r = rn();
        return (
          (t = n !== void 0 ? n(t) : t),
          (r.memoizedState = r.baseState = t),
          (e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t,
          }),
          (r.queue = e),
          (e = e.dispatch = xb.bind(null, be, e)),
          [r.memoizedState, e]
        );
      },
      useRef: function (e) {
        var t = rn();
        return (e = { current: e }), (t.memoizedState = e);
      },
      useState: Cp,
      useDebugValue: wf,
      useDeferredValue: function (e) {
        return (rn().memoizedState = e);
      },
      useTransition: function () {
        var e = Cp(!1),
          t = e[0];
        return (e = wb.bind(null, e[1])), (rn().memoizedState = e), [t, e];
      },
      useMutableSource: function () {},
      useSyncExternalStore: function (e, t, n) {
        var r = be,
          i = rn();
        if (ve) {
          if (n === void 0) throw Error(I(407));
          n = n();
        } else {
          if (((n = t()), Fe === null)) throw Error(I(349));
          Kr & 30 || Wv(r, t, n);
        }
        i.memoizedState = n;
        var o = { value: n, getSnapshot: t };
        return (
          (i.queue = o),
          Pp(Kv.bind(null, r, o, e), [e]),
          (r.flags |= 2048),
          is(9, Hv.bind(null, r, o, n, t), void 0, null),
          n
        );
      },
      useId: function () {
        var e = rn(),
          t = Fe.identifierPrefix;
        if (ve) {
          var n = En,
            r = bn;
          (n = (r & ~(1 << (32 - Qt(r) - 1))).toString(32) + n),
            (t = ":" + t + "R" + n),
            (n = ns++),
            0 < n && (t += "H" + n.toString(32)),
            (t += ":");
        } else (n = vb++), (t = ":" + t + "r" + n.toString(32) + ":");
        return (e.memoizedState = t);
      },
      unstable_isNewReconciler: !1,
    },
    bb = {
      readContext: Nt,
      useCallback: e0,
      useContext: Nt,
      useEffect: vf,
      useImperativeHandle: Jv,
      useInsertionEffect: Xv,
      useLayoutEffect: qv,
      useMemo: t0,
      useReducer: Su,
      useRef: Gv,
      useState: function () {
        return Su(rs);
      },
      useDebugValue: wf,
      useDeferredValue: function (e) {
        var t = Ot();
        return n0(t, Ne.memoizedState, e);
      },
      useTransition: function () {
        var e = Su(rs)[0],
          t = Ot().memoizedState;
        return [e, t];
      },
      useMutableSource: $v,
      useSyncExternalStore: Uv,
      useId: r0,
      unstable_isNewReconciler: !1,
    },
    Eb = {
      readContext: Nt,
      useCallback: e0,
      useContext: Nt,
      useEffect: vf,
      useImperativeHandle: Jv,
      useInsertionEffect: Xv,
      useLayoutEffect: qv,
      useMemo: t0,
      useReducer: Tu,
      useRef: Gv,
      useState: function () {
        return Tu(rs);
      },
      useDebugValue: wf,
      useDeferredValue: function (e) {
        var t = Ot();
        return Ne === null ? (t.memoizedState = e) : n0(t, Ne.memoizedState, e);
      },
      useTransition: function () {
        var e = Tu(rs)[0],
          t = Ot().memoizedState;
        return [e, t];
      },
      useMutableSource: $v,
      useSyncExternalStore: Uv,
      useId: r0,
      unstable_isNewReconciler: !1,
    };
  function zt(e, t) {
    if (e && e.defaultProps) {
      (t = Ee({}, t)), (e = e.defaultProps);
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Mc(e, t, n, r) {
    (t = e.memoizedState),
      (n = n(r, t)),
      (n = n == null ? t : Ee({}, t, n)),
      (e.memoizedState = n),
      e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Cl = {
    isMounted: function (e) {
      return (e = e._reactInternals) ? qr(e) === e : !1;
    },
    enqueueSetState: function (e, t, n) {
      e = e._reactInternals;
      var r = rt(),
        i = ur(e),
        o = Cn(r, i);
      (o.payload = t),
        n != null && (o.callback = n),
        (t = ar(e, o, i)),
        t !== null && (Gt(t, e, i, r), ha(t, e, i));
    },
    enqueueReplaceState: function (e, t, n) {
      e = e._reactInternals;
      var r = rt(),
        i = ur(e),
        o = Cn(r, i);
      (o.tag = 1),
        (o.payload = t),
        n != null && (o.callback = n),
        (t = ar(e, o, i)),
        t !== null && (Gt(t, e, i, r), ha(t, e, i));
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var n = rt(),
        r = ur(e),
        i = Cn(n, r);
      (i.tag = 2),
        t != null && (i.callback = t),
        (t = ar(e, i, r)),
        t !== null && (Gt(t, e, r, n), ha(t, e, r));
    },
  };
  function kp(e, t, n, r, i, o, s) {
    return (
      (e = e.stateNode),
      typeof e.shouldComponentUpdate == "function"
        ? e.shouldComponentUpdate(r, o, s)
        : t.prototype && t.prototype.isPureReactComponent
        ? !Xo(n, r) || !Xo(i, o)
        : !0
    );
  }
  function a0(e, t, n) {
    var r = !1,
      i = fr,
      o = t.contextType;
    return (
      typeof o == "object" && o !== null
        ? (o = Nt(o))
        : ((i = dt(t) ? Wr : Qe.current),
          (r = t.contextTypes),
          (o = (r = r != null) ? Bi(e, i) : fr)),
      (t = new t(n, o)),
      (e.memoizedState =
        t.state !== null && t.state !== void 0 ? t.state : null),
      (t.updater = Cl),
      (e.stateNode = t),
      (t._reactInternals = e),
      r &&
        ((e = e.stateNode),
        (e.__reactInternalMemoizedUnmaskedChildContext = i),
        (e.__reactInternalMemoizedMaskedChildContext = o)),
      t
    );
  }
  function Rp(e, t, n, r) {
    (e = t.state),
      typeof t.componentWillReceiveProps == "function" &&
        t.componentWillReceiveProps(n, r),
      typeof t.UNSAFE_componentWillReceiveProps == "function" &&
        t.UNSAFE_componentWillReceiveProps(n, r),
      t.state !== e && Cl.enqueueReplaceState(t, t.state, null);
  }
  function Nc(e, t, n, r) {
    var i = e.stateNode;
    (i.props = n), (i.state = e.memoizedState), (i.refs = {}), df(e);
    var o = t.contextType;
    typeof o == "object" && o !== null
      ? (i.context = Nt(o))
      : ((o = dt(t) ? Wr : Qe.current), (i.context = Bi(e, o))),
      (i.state = e.memoizedState),
      (o = t.getDerivedStateFromProps),
      typeof o == "function" && (Mc(e, t, o, n), (i.state = e.memoizedState)),
      typeof t.getDerivedStateFromProps == "function" ||
        typeof i.getSnapshotBeforeUpdate == "function" ||
        (typeof i.UNSAFE_componentWillMount != "function" &&
          typeof i.componentWillMount != "function") ||
        ((t = i.state),
        typeof i.componentWillMount == "function" && i.componentWillMount(),
        typeof i.UNSAFE_componentWillMount == "function" &&
          i.UNSAFE_componentWillMount(),
        t !== i.state && Cl.enqueueReplaceState(i, i.state, null),
        Ya(e, n, i, r),
        (i.state = e.memoizedState)),
      typeof i.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function Wi(e, t) {
    try {
      var n = "",
        r = t;
      do (n += ZS(r)), (r = r.return);
      while (r);
      var i = n;
    } catch (o) {
      i =
        `
Error generating stack: ` +
        o.message +
        `
` +
        o.stack;
    }
    return { value: e, source: t, stack: i, digest: null };
  }
  function bu(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function Oc(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function () {
        throw n;
      });
    }
  }
  var Cb = typeof WeakMap == "function" ? WeakMap : Map;
  function l0(e, t, n) {
    (n = Cn(-1, n)), (n.tag = 3), (n.payload = { element: null });
    var r = t.value;
    return (
      (n.callback = function () {
        Za || ((Za = !0), ($c = r)), Oc(e, t);
      }),
      n
    );
  }
  function u0(e, t, n) {
    (n = Cn(-1, n)), (n.tag = 3);
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var i = t.value;
      (n.payload = function () {
        return r(i);
      }),
        (n.callback = function () {
          Oc(e, t);
        });
    }
    var o = e.stateNode;
    return (
      o !== null &&
        typeof o.componentDidCatch == "function" &&
        (n.callback = function () {
          Oc(e, t),
            typeof r != "function" &&
              (lr === null ? (lr = new Set([this])) : lr.add(this));
          var s = t.stack;
          this.componentDidCatch(t.value, {
            componentStack: s !== null ? s : "",
          });
        }),
      n
    );
  }
  function Ap(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new Cb();
      var i = new Set();
      r.set(t, i);
    } else (i = r.get(t)), i === void 0 && ((i = new Set()), r.set(t, i));
    i.has(n) || (i.add(n), (e = _b.bind(null, e, t, n)), t.then(e, e));
  }
  function Mp(e) {
    do {
      var t;
      if (
        ((t = e.tag === 13) &&
          ((t = e.memoizedState),
          (t = t !== null ? t.dehydrated !== null : !0)),
        t)
      )
        return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Np(e, t, n, r, i) {
    return e.mode & 1
      ? ((e.flags |= 65536), (e.lanes = i), e)
      : (e === t
          ? (e.flags |= 65536)
          : ((e.flags |= 128),
            (n.flags |= 131072),
            (n.flags &= -52805),
            n.tag === 1 &&
              (n.alternate === null
                ? (n.tag = 17)
                : ((t = Cn(-1, 1)), (t.tag = 2), ar(n, t, 1))),
            (n.lanes |= 1)),
        e);
  }
  var Pb = Ln.ReactCurrentOwner,
    ut = !1;
  function Je(e, t, n, r) {
    t.child = e === null ? Vv(t, null, n, r) : $i(t, e.child, n, r);
  }
  function Op(e, t, n, r, i) {
    n = n.render;
    var o = t.ref;
    return (
      Ci(t, i),
      (r = gf(e, t, n, r, o, i)),
      (n = yf()),
      e !== null && !ut
        ? ((t.updateQueue = e.updateQueue),
          (t.flags &= -2053),
          (e.lanes &= ~i),
          An(e, t, i))
        : (ve && n && rf(t), (t.flags |= 1), Je(e, t, r, i), t.child)
    );
  }
  function Lp(e, t, n, r, i) {
    if (e === null) {
      var o = n.type;
      return typeof o == "function" &&
        !kf(o) &&
        o.defaultProps === void 0 &&
        n.compare === null &&
        n.defaultProps === void 0
        ? ((t.tag = 15), (t.type = o), c0(e, t, o, r, i))
        : ((e = wa(n.type, null, r, t, t.mode, i)),
          (e.ref = t.ref),
          (e.return = t),
          (t.child = e));
    }
    if (((o = e.child), !(e.lanes & i))) {
      var s = o.memoizedProps;
      if (
        ((n = n.compare), (n = n !== null ? n : Xo), n(s, r) && e.ref === t.ref)
      )
        return An(e, t, i);
    }
    return (
      (t.flags |= 1),
      (e = cr(o, r)),
      (e.ref = t.ref),
      (e.return = t),
      (t.child = e)
    );
  }
  function c0(e, t, n, r, i) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (Xo(o, r) && e.ref === t.ref)
        if (((ut = !1), (t.pendingProps = r = o), (e.lanes & i) !== 0))
          e.flags & 131072 && (ut = !0);
        else return (t.lanes = e.lanes), An(e, t, i);
    }
    return Lc(e, t, n, r, i);
  }
  function d0(e, t, n) {
    var r = t.pendingProps,
      i = r.children,
      o = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
      if (!(t.mode & 1))
        (t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          he(mi, yt),
          (yt |= n);
      else {
        if (!(n & 1073741824))
          return (
            (e = o !== null ? o.baseLanes | n : n),
            (t.lanes = t.childLanes = 1073741824),
            (t.memoizedState = {
              baseLanes: e,
              cachePool: null,
              transitions: null,
            }),
            (t.updateQueue = null),
            he(mi, yt),
            (yt |= e),
            null
          );
        (t.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          (r = o !== null ? o.baseLanes : n),
          he(mi, yt),
          (yt |= r);
      }
    else
      o !== null ? ((r = o.baseLanes | n), (t.memoizedState = null)) : (r = n),
        he(mi, yt),
        (yt |= r);
    return Je(e, t, i, n), t.child;
  }
  function f0(e, t) {
    var n = t.ref;
    ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
      ((t.flags |= 512), (t.flags |= 2097152));
  }
  function Lc(e, t, n, r, i) {
    var o = dt(n) ? Wr : Qe.current;
    return (
      (o = Bi(t, o)),
      Ci(t, i),
      (n = gf(e, t, n, r, o, i)),
      (r = yf()),
      e !== null && !ut
        ? ((t.updateQueue = e.updateQueue),
          (t.flags &= -2053),
          (e.lanes &= ~i),
          An(e, t, i))
        : (ve && r && rf(t), (t.flags |= 1), Je(e, t, n, i), t.child)
    );
  }
  function Dp(e, t, n, r, i) {
    if (dt(n)) {
      var o = !0;
      $a(t);
    } else o = !1;
    if ((Ci(t, i), t.stateNode === null))
      ga(e, t), a0(t, n, r), Nc(t, n, r, i), (r = !0);
    else if (e === null) {
      var s = t.stateNode,
        a = t.memoizedProps;
      s.props = a;
      var l = s.context,
        u = n.contextType;
      typeof u == "object" && u !== null
        ? (u = Nt(u))
        : ((u = dt(n) ? Wr : Qe.current), (u = Bi(t, u)));
      var c = n.getDerivedStateFromProps,
        d =
          typeof c == "function" ||
          typeof s.getSnapshotBeforeUpdate == "function";
      d ||
        (typeof s.UNSAFE_componentWillReceiveProps != "function" &&
          typeof s.componentWillReceiveProps != "function") ||
        ((a !== r || l !== u) && Rp(t, s, r, u)),
        (Hn = !1);
      var f = t.memoizedState;
      (s.state = f),
        Ya(t, r, s, i),
        (l = t.memoizedState),
        a !== r || f !== l || ct.current || Hn
          ? (typeof c == "function" && (Mc(t, n, c, r), (l = t.memoizedState)),
            (a = Hn || kp(t, n, a, r, f, l, u))
              ? (d ||
                  (typeof s.UNSAFE_componentWillMount != "function" &&
                    typeof s.componentWillMount != "function") ||
                  (typeof s.componentWillMount == "function" &&
                    s.componentWillMount(),
                  typeof s.UNSAFE_componentWillMount == "function" &&
                    s.UNSAFE_componentWillMount()),
                typeof s.componentDidMount == "function" &&
                  (t.flags |= 4194308))
              : (typeof s.componentDidMount == "function" &&
                  (t.flags |= 4194308),
                (t.memoizedProps = r),
                (t.memoizedState = l)),
            (s.props = r),
            (s.state = l),
            (s.context = u),
            (r = a))
          : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
            (r = !1));
    } else {
      (s = t.stateNode),
        Bv(e, t),
        (a = t.memoizedProps),
        (u = t.type === t.elementType ? a : zt(t.type, a)),
        (s.props = u),
        (d = t.pendingProps),
        (f = s.context),
        (l = n.contextType),
        typeof l == "object" && l !== null
          ? (l = Nt(l))
          : ((l = dt(n) ? Wr : Qe.current), (l = Bi(t, l)));
      var h = n.getDerivedStateFromProps;
      (c =
        typeof h == "function" ||
        typeof s.getSnapshotBeforeUpdate == "function") ||
        (typeof s.UNSAFE_componentWillReceiveProps != "function" &&
          typeof s.componentWillReceiveProps != "function") ||
        ((a !== d || f !== l) && Rp(t, s, r, l)),
        (Hn = !1),
        (f = t.memoizedState),
        (s.state = f),
        Ya(t, r, s, i);
      var w = t.memoizedState;
      a !== d || f !== w || ct.current || Hn
        ? (typeof h == "function" && (Mc(t, n, h, r), (w = t.memoizedState)),
          (u = Hn || kp(t, n, u, r, f, w, l) || !1)
            ? (c ||
                (typeof s.UNSAFE_componentWillUpdate != "function" &&
                  typeof s.componentWillUpdate != "function") ||
                (typeof s.componentWillUpdate == "function" &&
                  s.componentWillUpdate(r, w, l),
                typeof s.UNSAFE_componentWillUpdate == "function" &&
                  s.UNSAFE_componentWillUpdate(r, w, l)),
              typeof s.componentDidUpdate == "function" && (t.flags |= 4),
              typeof s.getSnapshotBeforeUpdate == "function" &&
                (t.flags |= 1024))
            : (typeof s.componentDidUpdate != "function" ||
                (a === e.memoizedProps && f === e.memoizedState) ||
                (t.flags |= 4),
              typeof s.getSnapshotBeforeUpdate != "function" ||
                (a === e.memoizedProps && f === e.memoizedState) ||
                (t.flags |= 1024),
              (t.memoizedProps = r),
              (t.memoizedState = w)),
          (s.props = r),
          (s.state = w),
          (s.context = l),
          (r = u))
        : (typeof s.componentDidUpdate != "function" ||
            (a === e.memoizedProps && f === e.memoizedState) ||
            (t.flags |= 4),
          typeof s.getSnapshotBeforeUpdate != "function" ||
            (a === e.memoizedProps && f === e.memoizedState) ||
            (t.flags |= 1024),
          (r = !1));
    }
    return Dc(e, t, n, r, o, i);
  }
  function Dc(e, t, n, r, i, o) {
    f0(e, t);
    var s = (t.flags & 128) !== 0;
    if (!r && !s) return i && wp(t, n, !1), An(e, t, o);
    (r = t.stateNode), (Pb.current = t);
    var a =
      s && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return (
      (t.flags |= 1),
      e !== null && s
        ? ((t.child = $i(t, e.child, null, o)), (t.child = $i(t, null, a, o)))
        : Je(e, t, a, o),
      (t.memoizedState = r.state),
      i && wp(t, n, !0),
      t.child
    );
  }
  function h0(e) {
    var t = e.stateNode;
    t.pendingContext
      ? vp(e, t.pendingContext, t.pendingContext !== t.context)
      : t.context && vp(e, t.context, !1),
      ff(e, t.containerInfo);
  }
  function Ip(e, t, n, r, i) {
    return zi(), sf(i), (t.flags |= 256), Je(e, t, n, r), t.child;
  }
  var Ic = { dehydrated: null, treeContext: null, retryLane: 0 };
  function jc(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function p0(e, t, n) {
    var r = t.pendingProps,
      i = xe.current,
      o = !1,
      s = (t.flags & 128) !== 0,
      a;
    if (
      ((a = s) ||
        (a = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0),
      a
        ? ((o = !0), (t.flags &= -129))
        : (e === null || e.memoizedState !== null) && (i |= 1),
      he(xe, i & 1),
      e === null)
    )
      return (
        Rc(t),
        (e = t.memoizedState),
        e !== null && ((e = e.dehydrated), e !== null)
          ? (t.mode & 1
              ? e.data === "$!"
                ? (t.lanes = 8)
                : (t.lanes = 1073741824)
              : (t.lanes = 1),
            null)
          : ((s = r.children),
            (e = r.fallback),
            o
              ? ((r = t.mode),
                (o = t.child),
                (s = { mode: "hidden", children: s }),
                !(r & 1) && o !== null
                  ? ((o.childLanes = 0), (o.pendingProps = s))
                  : (o = Rl(s, r, 0, null)),
                (e = $r(e, r, n, null)),
                (o.return = t),
                (e.return = t),
                (o.sibling = e),
                (t.child = o),
                (t.child.memoizedState = jc(n)),
                (t.memoizedState = Ic),
                e)
              : xf(t, s))
      );
    if (((i = e.memoizedState), i !== null && ((a = i.dehydrated), a !== null)))
      return kb(e, t, s, r, a, i, n);
    if (o) {
      (o = r.fallback), (s = t.mode), (i = e.child), (a = i.sibling);
      var l = { mode: "hidden", children: r.children };
      return (
        !(s & 1) && t.child !== i
          ? ((r = t.child),
            (r.childLanes = 0),
            (r.pendingProps = l),
            (t.deletions = null))
          : ((r = cr(i, l)), (r.subtreeFlags = i.subtreeFlags & 14680064)),
        a !== null ? (o = cr(a, o)) : ((o = $r(o, s, n, null)), (o.flags |= 2)),
        (o.return = t),
        (r.return = t),
        (r.sibling = o),
        (t.child = r),
        (r = o),
        (o = t.child),
        (s = e.child.memoizedState),
        (s =
          s === null
            ? jc(n)
            : {
                baseLanes: s.baseLanes | n,
                cachePool: null,
                transitions: s.transitions,
              }),
        (o.memoizedState = s),
        (o.childLanes = e.childLanes & ~n),
        (t.memoizedState = Ic),
        r
      );
    }
    return (
      (o = e.child),
      (e = o.sibling),
      (r = cr(o, { mode: "visible", children: r.children })),
      !(t.mode & 1) && (r.lanes = n),
      (r.return = t),
      (r.sibling = null),
      e !== null &&
        ((n = t.deletions),
        n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
      (t.child = r),
      (t.memoizedState = null),
      r
    );
  }
  function xf(e, t) {
    return (
      (t = Rl({ mode: "visible", children: t }, e.mode, 0, null)),
      (t.return = e),
      (e.child = t)
    );
  }
  function Qs(e, t, n, r) {
    return (
      r !== null && sf(r),
      $i(t, e.child, null, n),
      (e = xf(t, t.pendingProps.children)),
      (e.flags |= 2),
      (t.memoizedState = null),
      e
    );
  }
  function kb(e, t, n, r, i, o, s) {
    if (n)
      return t.flags & 256
        ? ((t.flags &= -257), (r = bu(Error(I(422)))), Qs(e, t, s, r))
        : t.memoizedState !== null
        ? ((t.child = e.child), (t.flags |= 128), null)
        : ((o = r.fallback),
          (i = t.mode),
          (r = Rl({ mode: "visible", children: r.children }, i, 0, null)),
          (o = $r(o, i, s, null)),
          (o.flags |= 2),
          (r.return = t),
          (o.return = t),
          (r.sibling = o),
          (t.child = r),
          t.mode & 1 && $i(t, e.child, null, s),
          (t.child.memoizedState = jc(s)),
          (t.memoizedState = Ic),
          o);
    if (!(t.mode & 1)) return Qs(e, t, s, null);
    if (i.data === "$!") {
      if (((r = i.nextSibling && i.nextSibling.dataset), r)) var a = r.dgst;
      return (
        (r = a), (o = Error(I(419))), (r = bu(o, r, void 0)), Qs(e, t, s, r)
      );
    }
    if (((a = (s & e.childLanes) !== 0), ut || a)) {
      if (((r = Fe), r !== null)) {
        switch (s & -s) {
          case 4:
            i = 2;
            break;
          case 16:
            i = 8;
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
            i = 32;
            break;
          case 536870912:
            i = 268435456;
            break;
          default:
            i = 0;
        }
        (i = i & (r.suspendedLanes | s) ? 0 : i),
          i !== 0 &&
            i !== o.retryLane &&
            ((o.retryLane = i), Rn(e, i), Gt(r, e, i, -1));
      }
      return Pf(), (r = bu(Error(I(421)))), Qs(e, t, s, r);
    }
    return i.data === "$?"
      ? ((t.flags |= 128),
        (t.child = e.child),
        (t = Bb.bind(null, e)),
        (i._reactRetry = t),
        null)
      : ((e = o.treeContext),
        (wt = sr(i.nextSibling)),
        (xt = t),
        (ve = !0),
        (Kt = null),
        e !== null &&
          ((Pt[kt++] = bn),
          (Pt[kt++] = En),
          (Pt[kt++] = Hr),
          (bn = e.id),
          (En = e.overflow),
          (Hr = t)),
        (t = xf(t, r.children)),
        (t.flags |= 4096),
        t);
  }
  function jp(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Ac(e.return, t, n);
  }
  function Eu(e, t, n, r, i) {
    var o = e.memoizedState;
    o === null
      ? (e.memoizedState = {
          isBackwards: t,
          rendering: null,
          renderingStartTime: 0,
          last: r,
          tail: n,
          tailMode: i,
        })
      : ((o.isBackwards = t),
        (o.rendering = null),
        (o.renderingStartTime = 0),
        (o.last = r),
        (o.tail = n),
        (o.tailMode = i));
  }
  function m0(e, t, n) {
    var r = t.pendingProps,
      i = r.revealOrder,
      o = r.tail;
    if ((Je(e, t, r.children, n), (r = xe.current), r & 2))
      (r = (r & 1) | 2), (t.flags |= 128);
    else {
      if (e !== null && e.flags & 128)
        e: for (e = t.child; e !== null; ) {
          if (e.tag === 13) e.memoizedState !== null && jp(e, n, t);
          else if (e.tag === 19) jp(e, n, t);
          else if (e.child !== null) {
            (e.child.return = e), (e = e.child);
            continue;
          }
          if (e === t) break e;
          for (; e.sibling === null; ) {
            if (e.return === null || e.return === t) break e;
            e = e.return;
          }
          (e.sibling.return = e.return), (e = e.sibling);
        }
      r &= 1;
    }
    if ((he(xe, r), !(t.mode & 1))) t.memoizedState = null;
    else
      switch (i) {
        case "forwards":
          for (n = t.child, i = null; n !== null; )
            (e = n.alternate),
              e !== null && Qa(e) === null && (i = n),
              (n = n.sibling);
          (n = i),
            n === null
              ? ((i = t.child), (t.child = null))
              : ((i = n.sibling), (n.sibling = null)),
            Eu(t, !1, i, n, o);
          break;
        case "backwards":
          for (n = null, i = t.child, t.child = null; i !== null; ) {
            if (((e = i.alternate), e !== null && Qa(e) === null)) {
              t.child = i;
              break;
            }
            (e = i.sibling), (i.sibling = n), (n = i), (i = e);
          }
          Eu(t, !0, n, null, o);
          break;
        case "together":
          Eu(t, !1, null, null, void 0);
          break;
        default:
          t.memoizedState = null;
      }
    return t.child;
  }
  function ga(e, t) {
    !(t.mode & 1) &&
      e !== null &&
      ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
  }
  function An(e, t, n) {
    if (
      (e !== null && (t.dependencies = e.dependencies),
      (Yr |= t.lanes),
      !(n & t.childLanes))
    )
      return null;
    if (e !== null && t.child !== e.child) throw Error(I(153));
    if (t.child !== null) {
      for (
        e = t.child, n = cr(e, e.pendingProps), t.child = n, n.return = t;
        e.sibling !== null;

      )
        (e = e.sibling),
          (n = n.sibling = cr(e, e.pendingProps)),
          (n.return = t);
      n.sibling = null;
    }
    return t.child;
  }
  function Rb(e, t, n) {
    switch (t.tag) {
      case 3:
        h0(t), zi();
        break;
      case 5:
        zv(t);
        break;
      case 1:
        dt(t.type) && $a(t);
        break;
      case 4:
        ff(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context,
          i = t.memoizedProps.value;
        he(Ha, r._currentValue), (r._currentValue = i);
        break;
      case 13:
        if (((r = t.memoizedState), r !== null))
          return r.dehydrated !== null
            ? (he(xe, xe.current & 1), (t.flags |= 128), null)
            : n & t.child.childLanes
            ? p0(e, t, n)
            : (he(xe, xe.current & 1),
              (e = An(e, t, n)),
              e !== null ? e.sibling : null);
        he(xe, xe.current & 1);
        break;
      case 19:
        if (((r = (n & t.childLanes) !== 0), e.flags & 128)) {
          if (r) return m0(e, t, n);
          t.flags |= 128;
        }
        if (
          ((i = t.memoizedState),
          i !== null &&
            ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
          he(xe, xe.current),
          r)
        )
          break;
        return null;
      case 22:
      case 23:
        return (t.lanes = 0), d0(e, t, n);
    }
    return An(e, t, n);
  }
  var g0, Fc, y0, v0;
  g0 = function (e, t) {
    for (var n = t.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        (n.child.return = n), (n = n.child);
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      (n.sibling.return = n.return), (n = n.sibling);
    }
  };
  Fc = function () {};
  y0 = function (e, t, n, r) {
    var i = e.memoizedProps;
    if (i !== r) {
      (e = t.stateNode), Or(fn.current);
      var o = null;
      switch (n) {
        case "input":
          (i = oc(e, i)), (r = oc(e, r)), (o = []);
          break;
        case "select":
          (i = Ee({}, i, { value: void 0 })),
            (r = Ee({}, r, { value: void 0 })),
            (o = []);
          break;
        case "textarea":
          (i = lc(e, i)), (r = lc(e, r)), (o = []);
          break;
        default:
          typeof i.onClick != "function" &&
            typeof r.onClick == "function" &&
            (e.onclick = Ba);
      }
      cc(n, r);
      var s;
      n = null;
      for (u in i)
        if (!r.hasOwnProperty(u) && i.hasOwnProperty(u) && i[u] != null)
          if (u === "style") {
            var a = i[u];
            for (s in a) a.hasOwnProperty(s) && (n || (n = {}), (n[s] = ""));
          } else
            u !== "dangerouslySetInnerHTML" &&
              u !== "children" &&
              u !== "suppressContentEditableWarning" &&
              u !== "suppressHydrationWarning" &&
              u !== "autoFocus" &&
              (Uo.hasOwnProperty(u)
                ? o || (o = [])
                : (o = o || []).push(u, null));
      for (u in r) {
        var l = r[u];
        if (
          ((a = i != null ? i[u] : void 0),
          r.hasOwnProperty(u) && l !== a && (l != null || a != null))
        )
          if (u === "style")
            if (a) {
              for (s in a)
                !a.hasOwnProperty(s) ||
                  (l && l.hasOwnProperty(s)) ||
                  (n || (n = {}), (n[s] = ""));
              for (s in l)
                l.hasOwnProperty(s) &&
                  a[s] !== l[s] &&
                  (n || (n = {}), (n[s] = l[s]));
            } else n || (o || (o = []), o.push(u, n)), (n = l);
          else
            u === "dangerouslySetInnerHTML"
              ? ((l = l ? l.__html : void 0),
                (a = a ? a.__html : void 0),
                l != null && a !== l && (o = o || []).push(u, l))
              : u === "children"
              ? (typeof l != "string" && typeof l != "number") ||
                (o = o || []).push(u, "" + l)
              : u !== "suppressContentEditableWarning" &&
                u !== "suppressHydrationWarning" &&
                (Uo.hasOwnProperty(u)
                  ? (l != null && u === "onScroll" && me("scroll", e),
                    o || a === l || (o = []))
                  : (o = o || []).push(u, l));
      }
      n && (o = o || []).push("style", n);
      var u = o;
      (t.updateQueue = u) && (t.flags |= 4);
    }
  };
  v0 = function (e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function mo(e, t) {
    if (!ve)
      switch (e.tailMode) {
        case "hidden":
          t = e.tail;
          for (var n = null; t !== null; )
            t.alternate !== null && (n = t), (t = t.sibling);
          n === null ? (e.tail = null) : (n.sibling = null);
          break;
        case "collapsed":
          n = e.tail;
          for (var r = null; n !== null; )
            n.alternate !== null && (r = n), (n = n.sibling);
          r === null
            ? t || e.tail === null
              ? (e.tail = null)
              : (e.tail.sibling = null)
            : (r.sibling = null);
      }
  }
  function We(e) {
    var t = e.alternate !== null && e.alternate.child === e.child,
      n = 0,
      r = 0;
    if (t)
      for (var i = e.child; i !== null; )
        (n |= i.lanes | i.childLanes),
          (r |= i.subtreeFlags & 14680064),
          (r |= i.flags & 14680064),
          (i.return = e),
          (i = i.sibling);
    else
      for (i = e.child; i !== null; )
        (n |= i.lanes | i.childLanes),
          (r |= i.subtreeFlags),
          (r |= i.flags),
          (i.return = e),
          (i = i.sibling);
    return (e.subtreeFlags |= r), (e.childLanes = n), t;
  }
  function Ab(e, t, n) {
    var r = t.pendingProps;
    switch ((of(t), t.tag)) {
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
        return We(t), null;
      case 1:
        return dt(t.type) && za(), We(t), null;
      case 3:
        return (
          (r = t.stateNode),
          Ui(),
          ge(ct),
          ge(Qe),
          pf(),
          r.pendingContext &&
            ((r.context = r.pendingContext), (r.pendingContext = null)),
          (e === null || e.child === null) &&
            (Ks(t)
              ? (t.flags |= 4)
              : e === null ||
                (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
                ((t.flags |= 1024), Kt !== null && (Hc(Kt), (Kt = null)))),
          Fc(e, t),
          We(t),
          null
        );
      case 5:
        hf(t);
        var i = Or(ts.current);
        if (((n = t.type), e !== null && t.stateNode != null))
          y0(e, t, n, r, i),
            e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152));
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(I(166));
            return We(t), null;
          }
          if (((e = Or(fn.current)), Ks(t))) {
            (r = t.stateNode), (n = t.type);
            var o = t.memoizedProps;
            switch (((r[un] = t), (r[Jo] = o), (e = (t.mode & 1) !== 0), n)) {
              case "dialog":
                me("cancel", r), me("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                me("load", r);
                break;
              case "video":
              case "audio":
                for (i = 0; i < Co.length; i++) me(Co[i], r);
                break;
              case "source":
                me("error", r);
                break;
              case "img":
              case "image":
              case "link":
                me("error", r), me("load", r);
                break;
              case "details":
                me("toggle", r);
                break;
              case "input":
                Hh(r, o), me("invalid", r);
                break;
              case "select":
                (r._wrapperState = { wasMultiple: !!o.multiple }),
                  me("invalid", r);
                break;
              case "textarea":
                Yh(r, o), me("invalid", r);
            }
            cc(n, o), (i = null);
            for (var s in o)
              if (o.hasOwnProperty(s)) {
                var a = o[s];
                s === "children"
                  ? typeof a == "string"
                    ? r.textContent !== a &&
                      (o.suppressHydrationWarning !== !0 &&
                        Hs(r.textContent, a, e),
                      (i = ["children", a]))
                    : typeof a == "number" &&
                      r.textContent !== "" + a &&
                      (o.suppressHydrationWarning !== !0 &&
                        Hs(r.textContent, a, e),
                      (i = ["children", "" + a]))
                  : Uo.hasOwnProperty(s) &&
                    a != null &&
                    s === "onScroll" &&
                    me("scroll", r);
              }
            switch (n) {
              case "input":
                Fs(r), Kh(r, o, !0);
                break;
              case "textarea":
                Fs(r), Qh(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof o.onClick == "function" && (r.onclick = Ba);
            }
            (r = i), (t.updateQueue = r), r !== null && (t.flags |= 4);
          } else {
            (s = i.nodeType === 9 ? i : i.ownerDocument),
              e === "http://www.w3.org/1999/xhtml" && (e = Ky(n)),
              e === "http://www.w3.org/1999/xhtml"
                ? n === "script"
                  ? ((e = s.createElement("div")),
                    (e.innerHTML = "<script></script>"),
                    (e = e.removeChild(e.firstChild)))
                  : typeof r.is == "string"
                  ? (e = s.createElement(n, { is: r.is }))
                  : ((e = s.createElement(n)),
                    n === "select" &&
                      ((s = e),
                      r.multiple
                        ? (s.multiple = !0)
                        : r.size && (s.size = r.size)))
                : (e = s.createElementNS(e, n)),
              (e[un] = t),
              (e[Jo] = r),
              g0(e, t, !1, !1),
              (t.stateNode = e);
            e: {
              switch (((s = dc(n, r)), n)) {
                case "dialog":
                  me("cancel", e), me("close", e), (i = r);
                  break;
                case "iframe":
                case "object":
                case "embed":
                  me("load", e), (i = r);
                  break;
                case "video":
                case "audio":
                  for (i = 0; i < Co.length; i++) me(Co[i], e);
                  i = r;
                  break;
                case "source":
                  me("error", e), (i = r);
                  break;
                case "img":
                case "image":
                case "link":
                  me("error", e), me("load", e), (i = r);
                  break;
                case "details":
                  me("toggle", e), (i = r);
                  break;
                case "input":
                  Hh(e, r), (i = oc(e, r)), me("invalid", e);
                  break;
                case "option":
                  i = r;
                  break;
                case "select":
                  (e._wrapperState = { wasMultiple: !!r.multiple }),
                    (i = Ee({}, r, { value: void 0 })),
                    me("invalid", e);
                  break;
                case "textarea":
                  Yh(e, r), (i = lc(e, r)), me("invalid", e);
                  break;
                default:
                  i = r;
              }
              cc(n, i), (a = i);
              for (o in a)
                if (a.hasOwnProperty(o)) {
                  var l = a[o];
                  o === "style"
                    ? Gy(e, l)
                    : o === "dangerouslySetInnerHTML"
                    ? ((l = l ? l.__html : void 0), l != null && Yy(e, l))
                    : o === "children"
                    ? typeof l == "string"
                      ? (n !== "textarea" || l !== "") && Wo(e, l)
                      : typeof l == "number" && Wo(e, "" + l)
                    : o !== "suppressContentEditableWarning" &&
                      o !== "suppressHydrationWarning" &&
                      o !== "autoFocus" &&
                      (Uo.hasOwnProperty(o)
                        ? l != null && o === "onScroll" && me("scroll", e)
                        : l != null && Ud(e, o, l, s));
                }
              switch (n) {
                case "input":
                  Fs(e), Kh(e, r, !1);
                  break;
                case "textarea":
                  Fs(e), Qh(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + dr(r.value));
                  break;
                case "select":
                  (e.multiple = !!r.multiple),
                    (o = r.value),
                    o != null
                      ? Si(e, !!r.multiple, o, !1)
                      : r.defaultValue != null &&
                        Si(e, !!r.multiple, r.defaultValue, !0);
                  break;
                default:
                  typeof i.onClick == "function" && (e.onclick = Ba);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = !0;
                  break e;
                default:
                  r = !1;
              }
            }
            r && (t.flags |= 4);
          }
          t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
        }
        return We(t), null;
      case 6:
        if (e && t.stateNode != null) v0(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(I(166));
          if (((n = Or(ts.current)), Or(fn.current), Ks(t))) {
            if (
              ((r = t.stateNode),
              (n = t.memoizedProps),
              (r[un] = t),
              (o = r.nodeValue !== n) && ((e = xt), e !== null))
            )
              switch (e.tag) {
                case 3:
                  Hs(r.nodeValue, n, (e.mode & 1) !== 0);
                  break;
                case 5:
                  e.memoizedProps.suppressHydrationWarning !== !0 &&
                    Hs(r.nodeValue, n, (e.mode & 1) !== 0);
              }
            o && (t.flags |= 4);
          } else
            (r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
              (r[un] = t),
              (t.stateNode = r);
        }
        return We(t), null;
      case 13:
        if (
          (ge(xe),
          (r = t.memoizedState),
          e === null ||
            (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
        ) {
          if (ve && wt !== null && t.mode & 1 && !(t.flags & 128))
            jv(), zi(), (t.flags |= 98560), (o = !1);
          else if (((o = Ks(t)), r !== null && r.dehydrated !== null)) {
            if (e === null) {
              if (!o) throw Error(I(318));
              if (
                ((o = t.memoizedState),
                (o = o !== null ? o.dehydrated : null),
                !o)
              )
                throw Error(I(317));
              o[un] = t;
            } else
              zi(),
                !(t.flags & 128) && (t.memoizedState = null),
                (t.flags |= 4);
            We(t), (o = !1);
          } else Kt !== null && (Hc(Kt), (Kt = null)), (o = !0);
          if (!o) return t.flags & 65536 ? t : null;
        }
        return t.flags & 128
          ? ((t.lanes = n), t)
          : ((r = r !== null),
            r !== (e !== null && e.memoizedState !== null) &&
              r &&
              ((t.child.flags |= 8192),
              t.mode & 1 &&
                (e === null || xe.current & 1 ? Le === 0 && (Le = 3) : Pf())),
            t.updateQueue !== null && (t.flags |= 4),
            We(t),
            null);
      case 4:
        return (
          Ui(),
          Fc(e, t),
          e === null && qo(t.stateNode.containerInfo),
          We(t),
          null
        );
      case 10:
        return uf(t.type._context), We(t), null;
      case 17:
        return dt(t.type) && za(), We(t), null;
      case 19:
        if ((ge(xe), (o = t.memoizedState), o === null)) return We(t), null;
        if (((r = (t.flags & 128) !== 0), (s = o.rendering), s === null))
          if (r) mo(o, !1);
          else {
            if (Le !== 0 || (e !== null && e.flags & 128))
              for (e = t.child; e !== null; ) {
                if (((s = Qa(e)), s !== null)) {
                  for (
                    t.flags |= 128,
                      mo(o, !1),
                      r = s.updateQueue,
                      r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                      t.subtreeFlags = 0,
                      r = n,
                      n = t.child;
                    n !== null;

                  )
                    (o = n),
                      (e = r),
                      (o.flags &= 14680066),
                      (s = o.alternate),
                      s === null
                        ? ((o.childLanes = 0),
                          (o.lanes = e),
                          (o.child = null),
                          (o.subtreeFlags = 0),
                          (o.memoizedProps = null),
                          (o.memoizedState = null),
                          (o.updateQueue = null),
                          (o.dependencies = null),
                          (o.stateNode = null))
                        : ((o.childLanes = s.childLanes),
                          (o.lanes = s.lanes),
                          (o.child = s.child),
                          (o.subtreeFlags = 0),
                          (o.deletions = null),
                          (o.memoizedProps = s.memoizedProps),
                          (o.memoizedState = s.memoizedState),
                          (o.updateQueue = s.updateQueue),
                          (o.type = s.type),
                          (e = s.dependencies),
                          (o.dependencies =
                            e === null
                              ? null
                              : {
                                  lanes: e.lanes,
                                  firstContext: e.firstContext,
                                })),
                      (n = n.sibling);
                  return he(xe, (xe.current & 1) | 2), t.child;
                }
                e = e.sibling;
              }
            o.tail !== null &&
              ke() > Hi &&
              ((t.flags |= 128), (r = !0), mo(o, !1), (t.lanes = 4194304));
          }
        else {
          if (!r)
            if (((e = Qa(s)), e !== null)) {
              if (
                ((t.flags |= 128),
                (r = !0),
                (n = e.updateQueue),
                n !== null && ((t.updateQueue = n), (t.flags |= 4)),
                mo(o, !0),
                o.tail === null &&
                  o.tailMode === "hidden" &&
                  !s.alternate &&
                  !ve)
              )
                return We(t), null;
            } else
              2 * ke() - o.renderingStartTime > Hi &&
                n !== 1073741824 &&
                ((t.flags |= 128), (r = !0), mo(o, !1), (t.lanes = 4194304));
          o.isBackwards
            ? ((s.sibling = t.child), (t.child = s))
            : ((n = o.last),
              n !== null ? (n.sibling = s) : (t.child = s),
              (o.last = s));
        }
        return o.tail !== null
          ? ((t = o.tail),
            (o.rendering = t),
            (o.tail = t.sibling),
            (o.renderingStartTime = ke()),
            (t.sibling = null),
            (n = xe.current),
            he(xe, r ? (n & 1) | 2 : n & 1),
            t)
          : (We(t), null);
      case 22:
      case 23:
        return (
          Cf(),
          (r = t.memoizedState !== null),
          e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
          r && t.mode & 1
            ? yt & 1073741824 &&
              (We(t), t.subtreeFlags & 6 && (t.flags |= 8192))
            : We(t),
          null
        );
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(I(156, t.tag));
  }
  function Mb(e, t) {
    switch ((of(t), t.tag)) {
      case 1:
        return (
          dt(t.type) && za(),
          (e = t.flags),
          e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 3:
        return (
          Ui(),
          ge(ct),
          ge(Qe),
          pf(),
          (e = t.flags),
          e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 5:
        return hf(t), null;
      case 13:
        if (
          (ge(xe), (e = t.memoizedState), e !== null && e.dehydrated !== null)
        ) {
          if (t.alternate === null) throw Error(I(340));
          zi();
        }
        return (
          (e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
        );
      case 19:
        return ge(xe), null;
      case 4:
        return Ui(), null;
      case 10:
        return uf(t.type._context), null;
      case 22:
      case 23:
        return Cf(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Gs = !1,
    Ke = !1,
    Nb = typeof WeakSet == "function" ? WeakSet : Set,
    $ = null;
  function pi(e, t) {
    var n = e.ref;
    if (n !== null)
      if (typeof n == "function")
        try {
          n(null);
        } catch (r) {
          Pe(e, t, r);
        }
      else n.current = null;
  }
  function Vc(e, t, n) {
    try {
      n();
    } catch (r) {
      Pe(e, t, r);
    }
  }
  var Fp = !1;
  function Ob(e, t) {
    if (((Sc = Fa), (e = bv()), nf(e))) {
      if ("selectionStart" in e)
        var n = { start: e.selectionStart, end: e.selectionEnd };
      else
        e: {
          n = ((n = e.ownerDocument) && n.defaultView) || window;
          var r = n.getSelection && n.getSelection();
          if (r && r.rangeCount !== 0) {
            n = r.anchorNode;
            var i = r.anchorOffset,
              o = r.focusNode;
            r = r.focusOffset;
            try {
              n.nodeType, o.nodeType;
            } catch {
              n = null;
              break e;
            }
            var s = 0,
              a = -1,
              l = -1,
              u = 0,
              c = 0,
              d = e,
              f = null;
            t: for (;;) {
              for (
                var h;
                d !== n || (i !== 0 && d.nodeType !== 3) || (a = s + i),
                  d !== o || (r !== 0 && d.nodeType !== 3) || (l = s + r),
                  d.nodeType === 3 && (s += d.nodeValue.length),
                  (h = d.firstChild) !== null;

              )
                (f = d), (d = h);
              for (;;) {
                if (d === e) break t;
                if (
                  (f === n && ++u === i && (a = s),
                  f === o && ++c === r && (l = s),
                  (h = d.nextSibling) !== null)
                )
                  break;
                (d = f), (f = d.parentNode);
              }
              d = h;
            }
            n = a === -1 || l === -1 ? null : { start: a, end: l };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (
      Tc = { focusedElem: e, selectionRange: n }, Fa = !1, $ = t;
      $ !== null;

    )
      if (((t = $), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
        (e.return = t), ($ = e);
      else
        for (; $ !== null; ) {
          t = $;
          try {
            var w = t.alternate;
            if (t.flags & 1024)
              switch (t.tag) {
                case 0:
                case 11:
                case 15:
                  break;
                case 1:
                  if (w !== null) {
                    var g = w.memoizedProps,
                      v = w.memoizedState,
                      p = t.stateNode,
                      m = p.getSnapshotBeforeUpdate(
                        t.elementType === t.type ? g : zt(t.type, g),
                        v
                      );
                    p.__reactInternalSnapshotBeforeUpdate = m;
                  }
                  break;
                case 3:
                  var y = t.stateNode.containerInfo;
                  y.nodeType === 1
                    ? (y.textContent = "")
                    : y.nodeType === 9 &&
                      y.documentElement &&
                      y.removeChild(y.documentElement);
                  break;
                case 5:
                case 6:
                case 4:
                case 17:
                  break;
                default:
                  throw Error(I(163));
              }
          } catch (S) {
            Pe(t, t.return, S);
          }
          if (((e = t.sibling), e !== null)) {
            (e.return = t.return), ($ = e);
            break;
          }
          $ = t.return;
        }
    return (w = Fp), (Fp = !1), w;
  }
  function Lo(e, t, n) {
    var r = t.updateQueue;
    if (((r = r !== null ? r.lastEffect : null), r !== null)) {
      var i = (r = r.next);
      do {
        if ((i.tag & e) === e) {
          var o = i.destroy;
          (i.destroy = void 0), o !== void 0 && Vc(t, n, o);
        }
        i = i.next;
      } while (i !== r);
    }
  }
  function Pl(e, t) {
    if (
      ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
    ) {
      var n = (t = t.next);
      do {
        if ((n.tag & e) === e) {
          var r = n.create;
          n.destroy = r();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function _c(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      switch (e.tag) {
        case 5:
          e = n;
          break;
        default:
          e = n;
      }
      typeof t == "function" ? t(e) : (t.current = e);
    }
  }
  function w0(e) {
    var t = e.alternate;
    t !== null && ((e.alternate = null), w0(t)),
      (e.child = null),
      (e.deletions = null),
      (e.sibling = null),
      e.tag === 5 &&
        ((t = e.stateNode),
        t !== null &&
          (delete t[un],
          delete t[Jo],
          delete t[Cc],
          delete t[pb],
          delete t[mb])),
      (e.stateNode = null),
      (e.return = null),
      (e.dependencies = null),
      (e.memoizedProps = null),
      (e.memoizedState = null),
      (e.pendingProps = null),
      (e.stateNode = null),
      (e.updateQueue = null);
  }
  function x0(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function Vp(e) {
    e: for (;;) {
      for (; e.sibling === null; ) {
        if (e.return === null || x0(e.return)) return null;
        e = e.return;
      }
      for (
        e.sibling.return = e.return, e = e.sibling;
        e.tag !== 5 && e.tag !== 6 && e.tag !== 18;

      ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        (e.child.return = e), (e = e.child);
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Bc(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
      (e = e.stateNode),
        t
          ? n.nodeType === 8
            ? n.parentNode.insertBefore(e, t)
            : n.insertBefore(e, t)
          : (n.nodeType === 8
              ? ((t = n.parentNode), t.insertBefore(e, n))
              : ((t = n), t.appendChild(e)),
            (n = n._reactRootContainer),
            n != null || t.onclick !== null || (t.onclick = Ba));
    else if (r !== 4 && ((e = e.child), e !== null))
      for (Bc(e, t, n), e = e.sibling; e !== null; )
        Bc(e, t, n), (e = e.sibling);
  }
  function zc(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
      (e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && ((e = e.child), e !== null))
      for (zc(e, t, n), e = e.sibling; e !== null; )
        zc(e, t, n), (e = e.sibling);
  }
  var Ve = null,
    Ht = !1;
  function Vn(e, t, n) {
    for (n = n.child; n !== null; ) S0(e, t, n), (n = n.sibling);
  }
  function S0(e, t, n) {
    if (dn && typeof dn.onCommitFiberUnmount == "function")
      try {
        dn.onCommitFiberUnmount(vl, n);
      } catch {}
    switch (n.tag) {
      case 5:
        Ke || pi(n, t);
      case 6:
        var r = Ve,
          i = Ht;
        (Ve = null),
          Vn(e, t, n),
          (Ve = r),
          (Ht = i),
          Ve !== null &&
            (Ht
              ? ((e = Ve),
                (n = n.stateNode),
                e.nodeType === 8
                  ? e.parentNode.removeChild(n)
                  : e.removeChild(n))
              : Ve.removeChild(n.stateNode));
        break;
      case 18:
        Ve !== null &&
          (Ht
            ? ((e = Ve),
              (n = n.stateNode),
              e.nodeType === 8
                ? yu(e.parentNode, n)
                : e.nodeType === 1 && yu(e, n),
              Qo(e))
            : yu(Ve, n.stateNode));
        break;
      case 4:
        (r = Ve),
          (i = Ht),
          (Ve = n.stateNode.containerInfo),
          (Ht = !0),
          Vn(e, t, n),
          (Ve = r),
          (Ht = i);
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          !Ke &&
          ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
        ) {
          i = r = r.next;
          do {
            var o = i,
              s = o.destroy;
            (o = o.tag),
              s !== void 0 && (o & 2 || o & 4) && Vc(n, t, s),
              (i = i.next);
          } while (i !== r);
        }
        Vn(e, t, n);
        break;
      case 1:
        if (
          !Ke &&
          (pi(n, t),
          (r = n.stateNode),
          typeof r.componentWillUnmount == "function")
        )
          try {
            (r.props = n.memoizedProps),
              (r.state = n.memoizedState),
              r.componentWillUnmount();
          } catch (a) {
            Pe(n, t, a);
          }
        Vn(e, t, n);
        break;
      case 21:
        Vn(e, t, n);
        break;
      case 22:
        n.mode & 1
          ? ((Ke = (r = Ke) || n.memoizedState !== null), Vn(e, t, n), (Ke = r))
          : Vn(e, t, n);
        break;
      default:
        Vn(e, t, n);
    }
  }
  function _p(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new Nb()),
        t.forEach(function (r) {
          var i = zb.bind(null, e, r);
          n.has(r) || (n.add(r), r.then(i, i));
        });
    }
  }
  function Ft(e, t) {
    var n = t.deletions;
    if (n !== null)
      for (var r = 0; r < n.length; r++) {
        var i = n[r];
        try {
          var o = e,
            s = t,
            a = s;
          e: for (; a !== null; ) {
            switch (a.tag) {
              case 5:
                (Ve = a.stateNode), (Ht = !1);
                break e;
              case 3:
                (Ve = a.stateNode.containerInfo), (Ht = !0);
                break e;
              case 4:
                (Ve = a.stateNode.containerInfo), (Ht = !0);
                break e;
            }
            a = a.return;
          }
          if (Ve === null) throw Error(I(160));
          S0(o, s, i), (Ve = null), (Ht = !1);
          var l = i.alternate;
          l !== null && (l.return = null), (i.return = null);
        } catch (u) {
          Pe(i, t, u);
        }
      }
    if (t.subtreeFlags & 12854)
      for (t = t.child; t !== null; ) T0(t, e), (t = t.sibling);
  }
  function T0(e, t) {
    var n = e.alternate,
      r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if ((Ft(t, e), nn(e), r & 4)) {
          try {
            Lo(3, e, e.return), Pl(3, e);
          } catch (g) {
            Pe(e, e.return, g);
          }
          try {
            Lo(5, e, e.return);
          } catch (g) {
            Pe(e, e.return, g);
          }
        }
        break;
      case 1:
        Ft(t, e), nn(e), r & 512 && n !== null && pi(n, n.return);
        break;
      case 5:
        if (
          (Ft(t, e),
          nn(e),
          r & 512 && n !== null && pi(n, n.return),
          e.flags & 32)
        ) {
          var i = e.stateNode;
          try {
            Wo(i, "");
          } catch (g) {
            Pe(e, e.return, g);
          }
        }
        if (r & 4 && ((i = e.stateNode), i != null)) {
          var o = e.memoizedProps,
            s = n !== null ? n.memoizedProps : o,
            a = e.type,
            l = e.updateQueue;
          if (((e.updateQueue = null), l !== null))
            try {
              a === "input" && o.type === "radio" && o.name != null && Wy(i, o),
                dc(a, s);
              var u = dc(a, o);
              for (s = 0; s < l.length; s += 2) {
                var c = l[s],
                  d = l[s + 1];
                c === "style"
                  ? Gy(i, d)
                  : c === "dangerouslySetInnerHTML"
                  ? Yy(i, d)
                  : c === "children"
                  ? Wo(i, d)
                  : Ud(i, c, d, u);
              }
              switch (a) {
                case "input":
                  sc(i, o);
                  break;
                case "textarea":
                  Hy(i, o);
                  break;
                case "select":
                  var f = i._wrapperState.wasMultiple;
                  i._wrapperState.wasMultiple = !!o.multiple;
                  var h = o.value;
                  h != null
                    ? Si(i, !!o.multiple, h, !1)
                    : f !== !!o.multiple &&
                      (o.defaultValue != null
                        ? Si(i, !!o.multiple, o.defaultValue, !0)
                        : Si(i, !!o.multiple, o.multiple ? [] : "", !1));
              }
              i[Jo] = o;
            } catch (g) {
              Pe(e, e.return, g);
            }
        }
        break;
      case 6:
        if ((Ft(t, e), nn(e), r & 4)) {
          if (e.stateNode === null) throw Error(I(162));
          (i = e.stateNode), (o = e.memoizedProps);
          try {
            i.nodeValue = o;
          } catch (g) {
            Pe(e, e.return, g);
          }
        }
        break;
      case 3:
        if (
          (Ft(t, e), nn(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
        )
          try {
            Qo(t.containerInfo);
          } catch (g) {
            Pe(e, e.return, g);
          }
        break;
      case 4:
        Ft(t, e), nn(e);
        break;
      case 13:
        Ft(t, e),
          nn(e),
          (i = e.child),
          i.flags & 8192 &&
            ((o = i.memoizedState !== null),
            (i.stateNode.isHidden = o),
            !o ||
              (i.alternate !== null && i.alternate.memoizedState !== null) ||
              (bf = ke())),
          r & 4 && _p(e);
        break;
      case 22:
        if (
          ((c = n !== null && n.memoizedState !== null),
          e.mode & 1 ? ((Ke = (u = Ke) || c), Ft(t, e), (Ke = u)) : Ft(t, e),
          nn(e),
          r & 8192)
        ) {
          if (
            ((u = e.memoizedState !== null),
            (e.stateNode.isHidden = u) && !c && e.mode & 1)
          )
            for ($ = e, c = e.child; c !== null; ) {
              for (d = $ = c; $ !== null; ) {
                switch (((f = $), (h = f.child), f.tag)) {
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    Lo(4, f, f.return);
                    break;
                  case 1:
                    pi(f, f.return);
                    var w = f.stateNode;
                    if (typeof w.componentWillUnmount == "function") {
                      (r = f), (n = f.return);
                      try {
                        (t = r),
                          (w.props = t.memoizedProps),
                          (w.state = t.memoizedState),
                          w.componentWillUnmount();
                      } catch (g) {
                        Pe(r, n, g);
                      }
                    }
                    break;
                  case 5:
                    pi(f, f.return);
                    break;
                  case 22:
                    if (f.memoizedState !== null) {
                      zp(d);
                      continue;
                    }
                }
                h !== null ? ((h.return = f), ($ = h)) : zp(d);
              }
              c = c.sibling;
            }
          e: for (c = null, d = e; ; ) {
            if (d.tag === 5) {
              if (c === null) {
                c = d;
                try {
                  (i = d.stateNode),
                    u
                      ? ((o = i.style),
                        typeof o.setProperty == "function"
                          ? o.setProperty("display", "none", "important")
                          : (o.display = "none"))
                      : ((a = d.stateNode),
                        (l = d.memoizedProps.style),
                        (s =
                          l != null && l.hasOwnProperty("display")
                            ? l.display
                            : null),
                        (a.style.display = Qy("display", s)));
                } catch (g) {
                  Pe(e, e.return, g);
                }
              }
            } else if (d.tag === 6) {
              if (c === null)
                try {
                  d.stateNode.nodeValue = u ? "" : d.memoizedProps;
                } catch (g) {
                  Pe(e, e.return, g);
                }
            } else if (
              ((d.tag !== 22 && d.tag !== 23) ||
                d.memoizedState === null ||
                d === e) &&
              d.child !== null
            ) {
              (d.child.return = d), (d = d.child);
              continue;
            }
            if (d === e) break e;
            for (; d.sibling === null; ) {
              if (d.return === null || d.return === e) break e;
              c === d && (c = null), (d = d.return);
            }
            c === d && (c = null),
              (d.sibling.return = d.return),
              (d = d.sibling);
          }
        }
        break;
      case 19:
        Ft(t, e), nn(e), r & 4 && _p(e);
        break;
      case 21:
        break;
      default:
        Ft(t, e), nn(e);
    }
  }
  function nn(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (x0(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(I(160));
        }
        switch (r.tag) {
          case 5:
            var i = r.stateNode;
            r.flags & 32 && (Wo(i, ""), (r.flags &= -33));
            var o = Vp(e);
            zc(e, o, i);
            break;
          case 3:
          case 4:
            var s = r.stateNode.containerInfo,
              a = Vp(e);
            Bc(e, a, s);
            break;
          default:
            throw Error(I(161));
        }
      } catch (l) {
        Pe(e, e.return, l);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Lb(e, t, n) {
    ($ = e), b0(e);
  }
  function b0(e, t, n) {
    for (var r = (e.mode & 1) !== 0; $ !== null; ) {
      var i = $,
        o = i.child;
      if (i.tag === 22 && r) {
        var s = i.memoizedState !== null || Gs;
        if (!s) {
          var a = i.alternate,
            l = (a !== null && a.memoizedState !== null) || Ke;
          a = Gs;
          var u = Ke;
          if (((Gs = s), (Ke = l) && !u))
            for ($ = i; $ !== null; )
              (s = $),
                (l = s.child),
                s.tag === 22 && s.memoizedState !== null
                  ? $p(i)
                  : l !== null
                  ? ((l.return = s), ($ = l))
                  : $p(i);
          for (; o !== null; ) ($ = o), b0(o), (o = o.sibling);
          ($ = i), (Gs = a), (Ke = u);
        }
        Bp(e);
      } else
        i.subtreeFlags & 8772 && o !== null ? ((o.return = i), ($ = o)) : Bp(e);
    }
  }
  function Bp(e) {
    for (; $ !== null; ) {
      var t = $;
      if (t.flags & 8772) {
        var n = t.alternate;
        try {
          if (t.flags & 8772)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                Ke || Pl(5, t);
                break;
              case 1:
                var r = t.stateNode;
                if (t.flags & 4 && !Ke)
                  if (n === null) r.componentDidMount();
                  else {
                    var i =
                      t.elementType === t.type
                        ? n.memoizedProps
                        : zt(t.type, n.memoizedProps);
                    r.componentDidUpdate(
                      i,
                      n.memoizedState,
                      r.__reactInternalSnapshotBeforeUpdate
                    );
                  }
                var o = t.updateQueue;
                o !== null && Ep(t, o, r);
                break;
              case 3:
                var s = t.updateQueue;
                if (s !== null) {
                  if (((n = null), t.child !== null))
                    switch (t.child.tag) {
                      case 5:
                        n = t.child.stateNode;
                        break;
                      case 1:
                        n = t.child.stateNode;
                    }
                  Ep(t, s, n);
                }
                break;
              case 5:
                var a = t.stateNode;
                if (n === null && t.flags & 4) {
                  n = a;
                  var l = t.memoizedProps;
                  switch (t.type) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      l.autoFocus && n.focus();
                      break;
                    case "img":
                      l.src && (n.src = l.src);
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
                if (t.memoizedState === null) {
                  var u = t.alternate;
                  if (u !== null) {
                    var c = u.memoizedState;
                    if (c !== null) {
                      var d = c.dehydrated;
                      d !== null && Qo(d);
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
                throw Error(I(163));
            }
          Ke || (t.flags & 512 && _c(t));
        } catch (f) {
          Pe(t, t.return, f);
        }
      }
      if (t === e) {
        $ = null;
        break;
      }
      if (((n = t.sibling), n !== null)) {
        (n.return = t.return), ($ = n);
        break;
      }
      $ = t.return;
    }
  }
  function zp(e) {
    for (; $ !== null; ) {
      var t = $;
      if (t === e) {
        $ = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        (n.return = t.return), ($ = n);
        break;
      }
      $ = t.return;
    }
  }
  function $p(e) {
    for (; $ !== null; ) {
      var t = $;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              Pl(4, t);
            } catch (l) {
              Pe(t, n, l);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var i = t.return;
              try {
                r.componentDidMount();
              } catch (l) {
                Pe(t, i, l);
              }
            }
            var o = t.return;
            try {
              _c(t);
            } catch (l) {
              Pe(t, o, l);
            }
            break;
          case 5:
            var s = t.return;
            try {
              _c(t);
            } catch (l) {
              Pe(t, s, l);
            }
        }
      } catch (l) {
        Pe(t, t.return, l);
      }
      if (t === e) {
        $ = null;
        break;
      }
      var a = t.sibling;
      if (a !== null) {
        (a.return = t.return), ($ = a);
        break;
      }
      $ = t.return;
    }
  }
  var Db = Math.ceil,
    qa = Ln.ReactCurrentDispatcher,
    Sf = Ln.ReactCurrentOwner,
    Mt = Ln.ReactCurrentBatchConfig,
    oe = 0,
    Fe = null,
    Ae = null,
    _e = 0,
    yt = 0,
    mi = xr(0),
    Le = 0,
    os = null,
    Yr = 0,
    kl = 0,
    Tf = 0,
    Do = null,
    lt = null,
    bf = 0,
    Hi = 1 / 0,
    xn = null,
    Za = !1,
    $c = null,
    lr = null,
    Xs = !1,
    er = null,
    Ja = 0,
    Io = 0,
    Uc = null,
    ya = -1,
    va = 0;
  function rt() {
    return oe & 6 ? ke() : ya !== -1 ? ya : (ya = ke());
  }
  function ur(e) {
    return e.mode & 1
      ? oe & 2 && _e !== 0
        ? _e & -_e
        : yb.transition !== null
        ? (va === 0 && (va = av()), va)
        : ((e = ce),
          e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : pv(e.type))),
          e)
      : 1;
  }
  function Gt(e, t, n, r) {
    if (50 < Io) throw ((Io = 0), (Uc = null), Error(I(185)));
    vs(e, n, r),
      (!(oe & 2) || e !== Fe) &&
        (e === Fe && (!(oe & 2) && (kl |= n), Le === 4 && Yn(e, _e)),
        ft(e, r),
        n === 1 &&
          oe === 0 &&
          !(t.mode & 1) &&
          ((Hi = ke() + 500), bl && Sr()));
  }
  function ft(e, t) {
    var n = e.callbackNode;
    yT(e, t);
    var r = ja(e, e === Fe ? _e : 0);
    if (r === 0)
      n !== null && qh(n), (e.callbackNode = null), (e.callbackPriority = 0);
    else if (((t = r & -r), e.callbackPriority !== t)) {
      if ((n != null && qh(n), t === 1))
        e.tag === 0 ? gb(Up.bind(null, e)) : Lv(Up.bind(null, e)),
          fb(function () {
            !(oe & 6) && Sr();
          }),
          (n = null);
      else {
        switch (lv(r)) {
          case 1:
            n = Qd;
            break;
          case 4:
            n = ov;
            break;
          case 16:
            n = Ia;
            break;
          case 536870912:
            n = sv;
            break;
          default:
            n = Ia;
        }
        n = N0(n, E0.bind(null, e));
      }
      (e.callbackPriority = t), (e.callbackNode = n);
    }
  }
  function E0(e, t) {
    if (((ya = -1), (va = 0), oe & 6)) throw Error(I(327));
    var n = e.callbackNode;
    if (Pi() && e.callbackNode !== n) return null;
    var r = ja(e, e === Fe ? _e : 0);
    if (r === 0) return null;
    if (r & 30 || r & e.expiredLanes || t) t = el(e, r);
    else {
      t = r;
      var i = oe;
      oe |= 2;
      var o = P0();
      (Fe !== e || _e !== t) && ((xn = null), (Hi = ke() + 500), zr(e, t));
      do
        try {
          Fb();
          break;
        } catch (a) {
          C0(e, a);
        }
      while (!0);
      lf(),
        (qa.current = o),
        (oe = i),
        Ae !== null ? (t = 0) : ((Fe = null), (_e = 0), (t = Le));
    }
    if (t !== 0) {
      if (
        (t === 2 && ((i = gc(e)), i !== 0 && ((r = i), (t = Wc(e, i)))),
        t === 1)
      )
        throw ((n = os), zr(e, 0), Yn(e, r), ft(e, ke()), n);
      if (t === 6) Yn(e, r);
      else {
        if (
          ((i = e.current.alternate),
          !(r & 30) &&
            !Ib(i) &&
            ((t = el(e, r)),
            t === 2 && ((o = gc(e)), o !== 0 && ((r = o), (t = Wc(e, o)))),
            t === 1))
        )
          throw ((n = os), zr(e, 0), Yn(e, r), ft(e, ke()), n);
        switch (((e.finishedWork = i), (e.finishedLanes = r), t)) {
          case 0:
          case 1:
            throw Error(I(345));
          case 2:
            Rr(e, lt, xn);
            break;
          case 3:
            if (
              (Yn(e, r),
              (r & 130023424) === r && ((t = bf + 500 - ke()), 10 < t))
            ) {
              if (ja(e, 0) !== 0) break;
              if (((i = e.suspendedLanes), (i & r) !== r)) {
                rt(), (e.pingedLanes |= e.suspendedLanes & i);
                break;
              }
              e.timeoutHandle = Ec(Rr.bind(null, e, lt, xn), t);
              break;
            }
            Rr(e, lt, xn);
            break;
          case 4:
            if ((Yn(e, r), (r & 4194240) === r)) break;
            for (t = e.eventTimes, i = -1; 0 < r; ) {
              var s = 31 - Qt(r);
              (o = 1 << s), (s = t[s]), s > i && (i = s), (r &= ~o);
            }
            if (
              ((r = i),
              (r = ke() - r),
              (r =
                (120 > r
                  ? 120
                  : 480 > r
                  ? 480
                  : 1080 > r
                  ? 1080
                  : 1920 > r
                  ? 1920
                  : 3e3 > r
                  ? 3e3
                  : 4320 > r
                  ? 4320
                  : 1960 * Db(r / 1960)) - r),
              10 < r)
            ) {
              e.timeoutHandle = Ec(Rr.bind(null, e, lt, xn), r);
              break;
            }
            Rr(e, lt, xn);
            break;
          case 5:
            Rr(e, lt, xn);
            break;
          default:
            throw Error(I(329));
        }
      }
    }
    return ft(e, ke()), e.callbackNode === n ? E0.bind(null, e) : null;
  }
  function Wc(e, t) {
    var n = Do;
    return (
      e.current.memoizedState.isDehydrated && (zr(e, t).flags |= 256),
      (e = el(e, t)),
      e !== 2 && ((t = lt), (lt = n), t !== null && Hc(t)),
      e
    );
  }
  function Hc(e) {
    lt === null ? (lt = e) : lt.push.apply(lt, e);
  }
  function Ib(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && ((n = n.stores), n !== null))
          for (var r = 0; r < n.length; r++) {
            var i = n[r],
              o = i.getSnapshot;
            i = i.value;
            try {
              if (!qt(o(), i)) return !1;
            } catch {
              return !1;
            }
          }
      }
      if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
        (n.return = t), (t = n);
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        (t.sibling.return = t.return), (t = t.sibling);
      }
    }
    return !0;
  }
  function Yn(e, t) {
    for (
      t &= ~Tf,
        t &= ~kl,
        e.suspendedLanes |= t,
        e.pingedLanes &= ~t,
        e = e.expirationTimes;
      0 < t;

    ) {
      var n = 31 - Qt(t),
        r = 1 << n;
      (e[n] = -1), (t &= ~r);
    }
  }
  function Up(e) {
    if (oe & 6) throw Error(I(327));
    Pi();
    var t = ja(e, 0);
    if (!(t & 1)) return ft(e, ke()), null;
    var n = el(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = gc(e);
      r !== 0 && ((t = r), (n = Wc(e, r)));
    }
    if (n === 1) throw ((n = os), zr(e, 0), Yn(e, t), ft(e, ke()), n);
    if (n === 6) throw Error(I(345));
    return (
      (e.finishedWork = e.current.alternate),
      (e.finishedLanes = t),
      Rr(e, lt, xn),
      ft(e, ke()),
      null
    );
  }
  function Ef(e, t) {
    var n = oe;
    oe |= 1;
    try {
      return e(t);
    } finally {
      (oe = n), oe === 0 && ((Hi = ke() + 500), bl && Sr());
    }
  }
  function Qr(e) {
    er !== null && er.tag === 0 && !(oe & 6) && Pi();
    var t = oe;
    oe |= 1;
    var n = Mt.transition,
      r = ce;
    try {
      if (((Mt.transition = null), (ce = 1), e)) return e();
    } finally {
      (ce = r), (Mt.transition = n), (oe = t), !(oe & 6) && Sr();
    }
  }
  function Cf() {
    (yt = mi.current), ge(mi);
  }
  function zr(e, t) {
    (e.finishedWork = null), (e.finishedLanes = 0);
    var n = e.timeoutHandle;
    if ((n !== -1 && ((e.timeoutHandle = -1), db(n)), Ae !== null))
      for (n = Ae.return; n !== null; ) {
        var r = n;
        switch ((of(r), r.tag)) {
          case 1:
            (r = r.type.childContextTypes), r != null && za();
            break;
          case 3:
            Ui(), ge(ct), ge(Qe), pf();
            break;
          case 5:
            hf(r);
            break;
          case 4:
            Ui();
            break;
          case 13:
            ge(xe);
            break;
          case 19:
            ge(xe);
            break;
          case 10:
            uf(r.type._context);
            break;
          case 22:
          case 23:
            Cf();
        }
        n = n.return;
      }
    if (
      ((Fe = e),
      (Ae = e = cr(e.current, null)),
      (_e = yt = t),
      (Le = 0),
      (os = null),
      (Tf = kl = Yr = 0),
      (lt = Do = null),
      Nr !== null)
    ) {
      for (t = 0; t < Nr.length; t++)
        if (((n = Nr[t]), (r = n.interleaved), r !== null)) {
          n.interleaved = null;
          var i = r.next,
            o = n.pending;
          if (o !== null) {
            var s = o.next;
            (o.next = i), (r.next = s);
          }
          n.pending = r;
        }
      Nr = null;
    }
    return e;
  }
  function C0(e, t) {
    do {
      var n = Ae;
      try {
        if ((lf(), (pa.current = Xa), Ga)) {
          for (var r = be.memoizedState; r !== null; ) {
            var i = r.queue;
            i !== null && (i.pending = null), (r = r.next);
          }
          Ga = !1;
        }
        if (
          ((Kr = 0),
          (je = Ne = be = null),
          (Oo = !1),
          (ns = 0),
          (Sf.current = null),
          n === null || n.return === null)
        ) {
          (Le = 1), (os = t), (Ae = null);
          break;
        }
        e: {
          var o = e,
            s = n.return,
            a = n,
            l = t;
          if (
            ((t = _e),
            (a.flags |= 32768),
            l !== null && typeof l == "object" && typeof l.then == "function")
          ) {
            var u = l,
              c = a,
              d = c.tag;
            if (!(c.mode & 1) && (d === 0 || d === 11 || d === 15)) {
              var f = c.alternate;
              f
                ? ((c.updateQueue = f.updateQueue),
                  (c.memoizedState = f.memoizedState),
                  (c.lanes = f.lanes))
                : ((c.updateQueue = null), (c.memoizedState = null));
            }
            var h = Mp(s);
            if (h !== null) {
              (h.flags &= -257),
                Np(h, s, a, o, t),
                h.mode & 1 && Ap(o, u, t),
                (t = h),
                (l = u);
              var w = t.updateQueue;
              if (w === null) {
                var g = new Set();
                g.add(l), (t.updateQueue = g);
              } else w.add(l);
              break e;
            } else {
              if (!(t & 1)) {
                Ap(o, u, t), Pf();
                break e;
              }
              l = Error(I(426));
            }
          } else if (ve && a.mode & 1) {
            var v = Mp(s);
            if (v !== null) {
              !(v.flags & 65536) && (v.flags |= 256),
                Np(v, s, a, o, t),
                sf(Wi(l, a));
              break e;
            }
          }
          (o = l = Wi(l, a)),
            Le !== 4 && (Le = 2),
            Do === null ? (Do = [o]) : Do.push(o),
            (o = s);
          do {
            switch (o.tag) {
              case 3:
                (o.flags |= 65536), (t &= -t), (o.lanes |= t);
                var p = l0(o, l, t);
                bp(o, p);
                break e;
              case 1:
                a = l;
                var m = o.type,
                  y = o.stateNode;
                if (
                  !(o.flags & 128) &&
                  (typeof m.getDerivedStateFromError == "function" ||
                    (y !== null &&
                      typeof y.componentDidCatch == "function" &&
                      (lr === null || !lr.has(y))))
                ) {
                  (o.flags |= 65536), (t &= -t), (o.lanes |= t);
                  var S = u0(o, a, t);
                  bp(o, S);
                  break e;
                }
            }
            o = o.return;
          } while (o !== null);
        }
        R0(n);
      } catch (C) {
        (t = C), Ae === n && n !== null && (Ae = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function P0() {
    var e = qa.current;
    return (qa.current = Xa), e === null ? Xa : e;
  }
  function Pf() {
    (Le === 0 || Le === 3 || Le === 2) && (Le = 4),
      Fe === null || (!(Yr & 268435455) && !(kl & 268435455)) || Yn(Fe, _e);
  }
  function el(e, t) {
    var n = oe;
    oe |= 2;
    var r = P0();
    (Fe !== e || _e !== t) && ((xn = null), zr(e, t));
    do
      try {
        jb();
        break;
      } catch (i) {
        C0(e, i);
      }
    while (!0);
    if ((lf(), (oe = n), (qa.current = r), Ae !== null)) throw Error(I(261));
    return (Fe = null), (_e = 0), Le;
  }
  function jb() {
    for (; Ae !== null; ) k0(Ae);
  }
  function Fb() {
    for (; Ae !== null && !lT(); ) k0(Ae);
  }
  function k0(e) {
    var t = M0(e.alternate, e, yt);
    (e.memoizedProps = e.pendingProps),
      t === null ? R0(e) : (Ae = t),
      (Sf.current = null);
  }
  function R0(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (((e = t.return), t.flags & 32768)) {
        if (((n = Mb(n, t)), n !== null)) {
          (n.flags &= 32767), (Ae = n);
          return;
        }
        if (e !== null)
          (e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null);
        else {
          (Le = 6), (Ae = null);
          return;
        }
      } else if (((n = Ab(n, t, yt)), n !== null)) {
        Ae = n;
        return;
      }
      if (((t = t.sibling), t !== null)) {
        Ae = t;
        return;
      }
      Ae = t = e;
    } while (t !== null);
    Le === 0 && (Le = 5);
  }
  function Rr(e, t, n) {
    var r = ce,
      i = Mt.transition;
    try {
      (Mt.transition = null), (ce = 1), Vb(e, t, n, r);
    } finally {
      (Mt.transition = i), (ce = r);
    }
    return null;
  }
  function Vb(e, t, n, r) {
    do Pi();
    while (er !== null);
    if (oe & 6) throw Error(I(327));
    n = e.finishedWork;
    var i = e.finishedLanes;
    if (n === null) return null;
    if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
      throw Error(I(177));
    (e.callbackNode = null), (e.callbackPriority = 0);
    var o = n.lanes | n.childLanes;
    if (
      (vT(e, o),
      e === Fe && ((Ae = Fe = null), (_e = 0)),
      (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
        Xs ||
        ((Xs = !0),
        N0(Ia, function () {
          return Pi(), null;
        })),
      (o = (n.flags & 15990) !== 0),
      n.subtreeFlags & 15990 || o)
    ) {
      (o = Mt.transition), (Mt.transition = null);
      var s = ce;
      ce = 1;
      var a = oe;
      (oe |= 4),
        (Sf.current = null),
        Ob(e, n),
        T0(n, e),
        ib(Tc),
        (Fa = !!Sc),
        (Tc = Sc = null),
        (e.current = n),
        Lb(n),
        uT(),
        (oe = a),
        (ce = s),
        (Mt.transition = o);
    } else e.current = n;
    if (
      (Xs && ((Xs = !1), (er = e), (Ja = i)),
      (o = e.pendingLanes),
      o === 0 && (lr = null),
      fT(n.stateNode),
      ft(e, ke()),
      t !== null)
    )
      for (r = e.onRecoverableError, n = 0; n < t.length; n++)
        (i = t[n]), r(i.value, { componentStack: i.stack, digest: i.digest });
    if (Za) throw ((Za = !1), (e = $c), ($c = null), e);
    return (
      Ja & 1 && e.tag !== 0 && Pi(),
      (o = e.pendingLanes),
      o & 1 ? (e === Uc ? Io++ : ((Io = 0), (Uc = e))) : (Io = 0),
      Sr(),
      null
    );
  }
  function Pi() {
    if (er !== null) {
      var e = lv(Ja),
        t = Mt.transition,
        n = ce;
      try {
        if (((Mt.transition = null), (ce = 16 > e ? 16 : e), er === null))
          var r = !1;
        else {
          if (((e = er), (er = null), (Ja = 0), oe & 6)) throw Error(I(331));
          var i = oe;
          for (oe |= 4, $ = e.current; $ !== null; ) {
            var o = $,
              s = o.child;
            if ($.flags & 16) {
              var a = o.deletions;
              if (a !== null) {
                for (var l = 0; l < a.length; l++) {
                  var u = a[l];
                  for ($ = u; $ !== null; ) {
                    var c = $;
                    switch (c.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Lo(8, c, o);
                    }
                    var d = c.child;
                    if (d !== null) (d.return = c), ($ = d);
                    else
                      for (; $ !== null; ) {
                        c = $;
                        var f = c.sibling,
                          h = c.return;
                        if ((w0(c), c === u)) {
                          $ = null;
                          break;
                        }
                        if (f !== null) {
                          (f.return = h), ($ = f);
                          break;
                        }
                        $ = h;
                      }
                  }
                }
                var w = o.alternate;
                if (w !== null) {
                  var g = w.child;
                  if (g !== null) {
                    w.child = null;
                    do {
                      var v = g.sibling;
                      (g.sibling = null), (g = v);
                    } while (g !== null);
                  }
                }
                $ = o;
              }
            }
            if (o.subtreeFlags & 2064 && s !== null) (s.return = o), ($ = s);
            else
              e: for (; $ !== null; ) {
                if (((o = $), o.flags & 2048))
                  switch (o.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Lo(9, o, o.return);
                  }
                var p = o.sibling;
                if (p !== null) {
                  (p.return = o.return), ($ = p);
                  break e;
                }
                $ = o.return;
              }
          }
          var m = e.current;
          for ($ = m; $ !== null; ) {
            s = $;
            var y = s.child;
            if (s.subtreeFlags & 2064 && y !== null) (y.return = s), ($ = y);
            else
              e: for (s = m; $ !== null; ) {
                if (((a = $), a.flags & 2048))
                  try {
                    switch (a.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Pl(9, a);
                    }
                  } catch (C) {
                    Pe(a, a.return, C);
                  }
                if (a === s) {
                  $ = null;
                  break e;
                }
                var S = a.sibling;
                if (S !== null) {
                  (S.return = a.return), ($ = S);
                  break e;
                }
                $ = a.return;
              }
          }
          if (
            ((oe = i),
            Sr(),
            dn && typeof dn.onPostCommitFiberRoot == "function")
          )
            try {
              dn.onPostCommitFiberRoot(vl, e);
            } catch {}
          r = !0;
        }
        return r;
      } finally {
        (ce = n), (Mt.transition = t);
      }
    }
    return !1;
  }
  function Wp(e, t, n) {
    (t = Wi(n, t)),
      (t = l0(e, t, 1)),
      (e = ar(e, t, 1)),
      (t = rt()),
      e !== null && (vs(e, 1, t), ft(e, t));
  }
  function Pe(e, t, n) {
    if (e.tag === 3) Wp(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Wp(t, e, n);
          break;
        } else if (t.tag === 1) {
          var r = t.stateNode;
          if (
            typeof t.type.getDerivedStateFromError == "function" ||
            (typeof r.componentDidCatch == "function" &&
              (lr === null || !lr.has(r)))
          ) {
            (e = Wi(n, e)),
              (e = u0(t, e, 1)),
              (t = ar(t, e, 1)),
              (e = rt()),
              t !== null && (vs(t, 1, e), ft(t, e));
            break;
          }
        }
        t = t.return;
      }
  }
  function _b(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t),
      (t = rt()),
      (e.pingedLanes |= e.suspendedLanes & n),
      Fe === e &&
        (_e & n) === n &&
        (Le === 4 || (Le === 3 && (_e & 130023424) === _e && 500 > ke() - bf)
          ? zr(e, 0)
          : (Tf |= n)),
      ft(e, t);
  }
  function A0(e, t) {
    t === 0 &&
      (e.mode & 1
        ? ((t = Bs), (Bs <<= 1), !(Bs & 130023424) && (Bs = 4194304))
        : (t = 1));
    var n = rt();
    (e = Rn(e, t)), e !== null && (vs(e, t, n), ft(e, n));
  }
  function Bb(e) {
    var t = e.memoizedState,
      n = 0;
    t !== null && (n = t.retryLane), A0(e, n);
  }
  function zb(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode,
          i = e.memoizedState;
        i !== null && (n = i.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(I(314));
    }
    r !== null && r.delete(t), A0(e, n);
  }
  var M0;
  M0 = function (e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps || ct.current) ut = !0;
      else {
        if (!(e.lanes & n) && !(t.flags & 128)) return (ut = !1), Rb(e, t, n);
        ut = !!(e.flags & 131072);
      }
    else (ut = !1), ve && t.flags & 1048576 && Dv(t, Wa, t.index);
    switch (((t.lanes = 0), t.tag)) {
      case 2:
        var r = t.type;
        ga(e, t), (e = t.pendingProps);
        var i = Bi(t, Qe.current);
        Ci(t, n), (i = gf(null, t, r, e, i, n));
        var o = yf();
        return (
          (t.flags |= 1),
          typeof i == "object" &&
          i !== null &&
          typeof i.render == "function" &&
          i.$$typeof === void 0
            ? ((t.tag = 1),
              (t.memoizedState = null),
              (t.updateQueue = null),
              dt(r) ? ((o = !0), $a(t)) : (o = !1),
              (t.memoizedState =
                i.state !== null && i.state !== void 0 ? i.state : null),
              df(t),
              (i.updater = Cl),
              (t.stateNode = i),
              (i._reactInternals = t),
              Nc(t, r, e, n),
              (t = Dc(null, t, r, !0, o, n)))
            : ((t.tag = 0), ve && o && rf(t), Je(null, t, i, n), (t = t.child)),
          t
        );
      case 16:
        r = t.elementType;
        e: {
          switch (
            (ga(e, t),
            (e = t.pendingProps),
            (i = r._init),
            (r = i(r._payload)),
            (t.type = r),
            (i = t.tag = Ub(r)),
            (e = zt(r, e)),
            i)
          ) {
            case 0:
              t = Lc(null, t, r, e, n);
              break e;
            case 1:
              t = Dp(null, t, r, e, n);
              break e;
            case 11:
              t = Op(null, t, r, e, n);
              break e;
            case 14:
              t = Lp(null, t, r, zt(r.type, e), n);
              break e;
          }
          throw Error(I(306, r, ""));
        }
        return t;
      case 0:
        return (
          (r = t.type),
          (i = t.pendingProps),
          (i = t.elementType === r ? i : zt(r, i)),
          Lc(e, t, r, i, n)
        );
      case 1:
        return (
          (r = t.type),
          (i = t.pendingProps),
          (i = t.elementType === r ? i : zt(r, i)),
          Dp(e, t, r, i, n)
        );
      case 3:
        e: {
          if ((h0(t), e === null)) throw Error(I(387));
          (r = t.pendingProps),
            (o = t.memoizedState),
            (i = o.element),
            Bv(e, t),
            Ya(t, r, null, n);
          var s = t.memoizedState;
          if (((r = s.element), o.isDehydrated))
            if (
              ((o = {
                element: r,
                isDehydrated: !1,
                cache: s.cache,
                pendingSuspenseBoundaries: s.pendingSuspenseBoundaries,
                transitions: s.transitions,
              }),
              (t.updateQueue.baseState = o),
              (t.memoizedState = o),
              t.flags & 256)
            ) {
              (i = Wi(Error(I(423)), t)), (t = Ip(e, t, r, n, i));
              break e;
            } else if (r !== i) {
              (i = Wi(Error(I(424)), t)), (t = Ip(e, t, r, n, i));
              break e;
            } else
              for (
                wt = sr(t.stateNode.containerInfo.firstChild),
                  xt = t,
                  ve = !0,
                  Kt = null,
                  n = Vv(t, null, r, n),
                  t.child = n;
                n;

              )
                (n.flags = (n.flags & -3) | 4096), (n = n.sibling);
          else {
            if ((zi(), r === i)) {
              t = An(e, t, n);
              break e;
            }
            Je(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return (
          zv(t),
          e === null && Rc(t),
          (r = t.type),
          (i = t.pendingProps),
          (o = e !== null ? e.memoizedProps : null),
          (s = i.children),
          bc(r, i) ? (s = null) : o !== null && bc(r, o) && (t.flags |= 32),
          f0(e, t),
          Je(e, t, s, n),
          t.child
        );
      case 6:
        return e === null && Rc(t), null;
      case 13:
        return p0(e, t, n);
      case 4:
        return (
          ff(t, t.stateNode.containerInfo),
          (r = t.pendingProps),
          e === null ? (t.child = $i(t, null, r, n)) : Je(e, t, r, n),
          t.child
        );
      case 11:
        return (
          (r = t.type),
          (i = t.pendingProps),
          (i = t.elementType === r ? i : zt(r, i)),
          Op(e, t, r, i, n)
        );
      case 7:
        return Je(e, t, t.pendingProps, n), t.child;
      case 8:
        return Je(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return Je(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (
            ((r = t.type._context),
            (i = t.pendingProps),
            (o = t.memoizedProps),
            (s = i.value),
            he(Ha, r._currentValue),
            (r._currentValue = s),
            o !== null)
          )
            if (qt(o.value, s)) {
              if (o.children === i.children && !ct.current) {
                t = An(e, t, n);
                break e;
              }
            } else
              for (o = t.child, o !== null && (o.return = t); o !== null; ) {
                var a = o.dependencies;
                if (a !== null) {
                  s = o.child;
                  for (var l = a.firstContext; l !== null; ) {
                    if (l.context === r) {
                      if (o.tag === 1) {
                        (l = Cn(-1, n & -n)), (l.tag = 2);
                        var u = o.updateQueue;
                        if (u !== null) {
                          u = u.shared;
                          var c = u.pending;
                          c === null
                            ? (l.next = l)
                            : ((l.next = c.next), (c.next = l)),
                            (u.pending = l);
                        }
                      }
                      (o.lanes |= n),
                        (l = o.alternate),
                        l !== null && (l.lanes |= n),
                        Ac(o.return, n, t),
                        (a.lanes |= n);
                      break;
                    }
                    l = l.next;
                  }
                } else if (o.tag === 10) s = o.type === t.type ? null : o.child;
                else if (o.tag === 18) {
                  if (((s = o.return), s === null)) throw Error(I(341));
                  (s.lanes |= n),
                    (a = s.alternate),
                    a !== null && (a.lanes |= n),
                    Ac(s, n, t),
                    (s = o.sibling);
                } else s = o.child;
                if (s !== null) s.return = o;
                else
                  for (s = o; s !== null; ) {
                    if (s === t) {
                      s = null;
                      break;
                    }
                    if (((o = s.sibling), o !== null)) {
                      (o.return = s.return), (s = o);
                      break;
                    }
                    s = s.return;
                  }
                o = s;
              }
          Je(e, t, i.children, n), (t = t.child);
        }
        return t;
      case 9:
        return (
          (i = t.type),
          (r = t.pendingProps.children),
          Ci(t, n),
          (i = Nt(i)),
          (r = r(i)),
          (t.flags |= 1),
          Je(e, t, r, n),
          t.child
        );
      case 14:
        return (
          (r = t.type),
          (i = zt(r, t.pendingProps)),
          (i = zt(r.type, i)),
          Lp(e, t, r, i, n)
        );
      case 15:
        return c0(e, t, t.type, t.pendingProps, n);
      case 17:
        return (
          (r = t.type),
          (i = t.pendingProps),
          (i = t.elementType === r ? i : zt(r, i)),
          ga(e, t),
          (t.tag = 1),
          dt(r) ? ((e = !0), $a(t)) : (e = !1),
          Ci(t, n),
          a0(t, r, i),
          Nc(t, r, i, n),
          Dc(null, t, r, !0, e, n)
        );
      case 19:
        return m0(e, t, n);
      case 22:
        return d0(e, t, n);
    }
    throw Error(I(156, t.tag));
  };
  function N0(e, t) {
    return iv(e, t);
  }
  function $b(e, t, n, r) {
    (this.tag = e),
      (this.key = n),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.ref = null),
      (this.pendingProps = t),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = r),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null);
  }
  function Rt(e, t, n, r) {
    return new $b(e, t, n, r);
  }
  function kf(e) {
    return (e = e.prototype), !(!e || !e.isReactComponent);
  }
  function Ub(e) {
    if (typeof e == "function") return kf(e) ? 1 : 0;
    if (e != null) {
      if (((e = e.$$typeof), e === Hd)) return 11;
      if (e === Kd) return 14;
    }
    return 2;
  }
  function cr(e, t) {
    var n = e.alternate;
    return (
      n === null
        ? ((n = Rt(e.tag, t, e.key, e.mode)),
          (n.elementType = e.elementType),
          (n.type = e.type),
          (n.stateNode = e.stateNode),
          (n.alternate = e),
          (e.alternate = n))
        : ((n.pendingProps = t),
          (n.type = e.type),
          (n.flags = 0),
          (n.subtreeFlags = 0),
          (n.deletions = null)),
      (n.flags = e.flags & 14680064),
      (n.childLanes = e.childLanes),
      (n.lanes = e.lanes),
      (n.child = e.child),
      (n.memoizedProps = e.memoizedProps),
      (n.memoizedState = e.memoizedState),
      (n.updateQueue = e.updateQueue),
      (t = e.dependencies),
      (n.dependencies =
        t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
      (n.sibling = e.sibling),
      (n.index = e.index),
      (n.ref = e.ref),
      n
    );
  }
  function wa(e, t, n, r, i, o) {
    var s = 2;
    if (((r = e), typeof e == "function")) kf(e) && (s = 1);
    else if (typeof e == "string") s = 5;
    else
      e: switch (e) {
        case oi:
          return $r(n.children, i, o, t);
        case Wd:
          (s = 8), (i |= 8);
          break;
        case tc:
          return (
            (e = Rt(12, n, t, i | 2)), (e.elementType = tc), (e.lanes = o), e
          );
        case nc:
          return (e = Rt(13, n, t, i)), (e.elementType = nc), (e.lanes = o), e;
        case rc:
          return (e = Rt(19, n, t, i)), (e.elementType = rc), (e.lanes = o), e;
        case zy:
          return Rl(n, i, o, t);
        default:
          if (typeof e == "object" && e !== null)
            switch (e.$$typeof) {
              case _y:
                s = 10;
                break e;
              case By:
                s = 9;
                break e;
              case Hd:
                s = 11;
                break e;
              case Kd:
                s = 14;
                break e;
              case Wn:
                (s = 16), (r = null);
                break e;
            }
          throw Error(I(130, e == null ? e : typeof e, ""));
      }
    return (
      (t = Rt(s, n, t, i)), (t.elementType = e), (t.type = r), (t.lanes = o), t
    );
  }
  function $r(e, t, n, r) {
    return (e = Rt(7, e, r, t)), (e.lanes = n), e;
  }
  function Rl(e, t, n, r) {
    return (
      (e = Rt(22, e, r, t)),
      (e.elementType = zy),
      (e.lanes = n),
      (e.stateNode = { isHidden: !1 }),
      e
    );
  }
  function Cu(e, t, n) {
    return (e = Rt(6, e, null, t)), (e.lanes = n), e;
  }
  function Pu(e, t, n) {
    return (
      (t = Rt(4, e.children !== null ? e.children : [], e.key, t)),
      (t.lanes = n),
      (t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation,
      }),
      t
    );
  }
  function Wb(e, t, n, r, i) {
    (this.tag = t),
      (this.containerInfo = e),
      (this.finishedWork =
        this.pingCache =
        this.current =
        this.pendingChildren =
          null),
      (this.timeoutHandle = -1),
      (this.callbackNode = this.pendingContext = this.context = null),
      (this.callbackPriority = 0),
      (this.eventTimes = su(0)),
      (this.expirationTimes = su(-1)),
      (this.entangledLanes =
        this.finishedLanes =
        this.mutableReadLanes =
        this.expiredLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = su(0)),
      (this.identifierPrefix = r),
      (this.onRecoverableError = i),
      (this.mutableSourceEagerHydrationData = null);
  }
  function Rf(e, t, n, r, i, o, s, a, l) {
    return (
      (e = new Wb(e, t, n, a, l)),
      t === 1 ? ((t = 1), o === !0 && (t |= 8)) : (t = 0),
      (o = Rt(3, null, null, t)),
      (e.current = o),
      (o.stateNode = e),
      (o.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null,
      }),
      df(o),
      e
    );
  }
  function Hb(e, t, n) {
    var r =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: ii,
      key: r == null ? null : "" + r,
      children: e,
      containerInfo: t,
      implementation: n,
    };
  }
  function O0(e) {
    if (!e) return fr;
    e = e._reactInternals;
    e: {
      if (qr(e) !== e || e.tag !== 1) throw Error(I(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (dt(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(I(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (dt(n)) return Ov(e, n, t);
    }
    return t;
  }
  function L0(e, t, n, r, i, o, s, a, l) {
    return (
      (e = Rf(n, r, !0, e, i, o, s, a, l)),
      (e.context = O0(null)),
      (n = e.current),
      (r = rt()),
      (i = ur(n)),
      (o = Cn(r, i)),
      (o.callback = t ?? null),
      ar(n, o, i),
      (e.current.lanes = i),
      vs(e, i, r),
      ft(e, r),
      e
    );
  }
  function Al(e, t, n, r) {
    var i = t.current,
      o = rt(),
      s = ur(i);
    return (
      (n = O0(n)),
      t.context === null ? (t.context = n) : (t.pendingContext = n),
      (t = Cn(o, s)),
      (t.payload = { element: e }),
      (r = r === void 0 ? null : r),
      r !== null && (t.callback = r),
      (e = ar(i, t, s)),
      e !== null && (Gt(e, i, s, o), ha(e, i, s)),
      s
    );
  }
  function tl(e) {
    if (((e = e.current), !e.child)) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Hp(e, t) {
    if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Af(e, t) {
    Hp(e, t), (e = e.alternate) && Hp(e, t);
  }
  function Kb() {
    return null;
  }
  var D0 =
    typeof reportError == "function"
      ? reportError
      : function (e) {
          console.error(e);
        };
  function Mf(e) {
    this._internalRoot = e;
  }
  Ml.prototype.render = Mf.prototype.render = function (e) {
    var t = this._internalRoot;
    if (t === null) throw Error(I(409));
    Al(e, t, null, null);
  };
  Ml.prototype.unmount = Mf.prototype.unmount = function () {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Qr(function () {
        Al(null, e, null, null);
      }),
        (t[kn] = null);
    }
  };
  function Ml(e) {
    this._internalRoot = e;
  }
  Ml.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = dv();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Kn.length && t !== 0 && t < Kn[n].priority; n++);
      Kn.splice(n, 0, e), n === 0 && hv(e);
    }
  };
  function Nf(e) {
    return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
  }
  function Nl(e) {
    return !(
      !e ||
      (e.nodeType !== 1 &&
        e.nodeType !== 9 &&
        e.nodeType !== 11 &&
        (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
    );
  }
  function Kp() {}
  function Yb(e, t, n, r, i) {
    if (i) {
      if (typeof r == "function") {
        var o = r;
        r = function () {
          var u = tl(s);
          o.call(u);
        };
      }
      var s = L0(t, r, e, 0, null, !1, !1, "", Kp);
      return (
        (e._reactRootContainer = s),
        (e[kn] = s.current),
        qo(e.nodeType === 8 ? e.parentNode : e),
        Qr(),
        s
      );
    }
    for (; (i = e.lastChild); ) e.removeChild(i);
    if (typeof r == "function") {
      var a = r;
      r = function () {
        var u = tl(l);
        a.call(u);
      };
    }
    var l = Rf(e, 0, !1, null, null, !1, !1, "", Kp);
    return (
      (e._reactRootContainer = l),
      (e[kn] = l.current),
      qo(e.nodeType === 8 ? e.parentNode : e),
      Qr(function () {
        Al(t, l, n, r);
      }),
      l
    );
  }
  function Ol(e, t, n, r, i) {
    var o = n._reactRootContainer;
    if (o) {
      var s = o;
      if (typeof i == "function") {
        var a = i;
        i = function () {
          var l = tl(s);
          a.call(l);
        };
      }
      Al(t, s, e, i);
    } else s = Yb(n, t, e, i, r);
    return tl(s);
  }
  uv = function (e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = Eo(t.pendingLanes);
          n !== 0 &&
            (Gd(t, n | 1), ft(t, ke()), !(oe & 6) && ((Hi = ke() + 500), Sr()));
        }
        break;
      case 13:
        Qr(function () {
          var r = Rn(e, 1);
          if (r !== null) {
            var i = rt();
            Gt(r, e, 1, i);
          }
        }),
          Af(e, 1);
    }
  };
  Xd = function (e) {
    if (e.tag === 13) {
      var t = Rn(e, 134217728);
      if (t !== null) {
        var n = rt();
        Gt(t, e, 134217728, n);
      }
      Af(e, 134217728);
    }
  };
  cv = function (e) {
    if (e.tag === 13) {
      var t = ur(e),
        n = Rn(e, t);
      if (n !== null) {
        var r = rt();
        Gt(n, e, t, r);
      }
      Af(e, t);
    }
  };
  dv = function () {
    return ce;
  };
  fv = function (e, t) {
    var n = ce;
    try {
      return (ce = e), t();
    } finally {
      ce = n;
    }
  };
  hc = function (e, t, n) {
    switch (t) {
      case "input":
        if ((sc(e, n), (t = n.name), n.type === "radio" && t != null)) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (
            n = n.querySelectorAll(
              "input[name=" + JSON.stringify("" + t) + '][type="radio"]'
            ),
              t = 0;
            t < n.length;
            t++
          ) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var i = Tl(r);
              if (!i) throw Error(I(90));
              Uy(r), sc(r, i);
            }
          }
        }
        break;
      case "textarea":
        Hy(e, n);
        break;
      case "select":
        (t = n.value), t != null && Si(e, !!n.multiple, t, !1);
    }
  };
  Zy = Ef;
  Jy = Qr;
  var Qb = { usingClientEntryPoint: !1, Events: [xs, ui, Tl, Xy, qy, Ef] },
    go = {
      findFiberByHostInstance: Mr,
      bundleType: 0,
      version: "18.3.1",
      rendererPackageName: "react-dom",
    },
    Gb = {
      bundleType: go.bundleType,
      version: go.version,
      rendererPackageName: go.rendererPackageName,
      rendererConfig: go.rendererConfig,
      overrideHookState: null,
      overrideHookStateDeletePath: null,
      overrideHookStateRenamePath: null,
      overrideProps: null,
      overridePropsDeletePath: null,
      overridePropsRenamePath: null,
      setErrorHandler: null,
      setSuspenseHandler: null,
      scheduleUpdate: null,
      currentDispatcherRef: Ln.ReactCurrentDispatcher,
      findHostInstanceByFiber: function (e) {
        return (e = nv(e)), e === null ? null : e.stateNode;
      },
      findFiberByHostInstance: go.findFiberByHostInstance || Kb,
      findHostInstancesForRefresh: null,
      scheduleRefresh: null,
      scheduleRoot: null,
      setRefreshHandler: null,
      getCurrentFiber: null,
      reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
    };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var qs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!qs.isDisabled && qs.supportsFiber)
      try {
        (vl = qs.inject(Gb)), (dn = qs);
      } catch {}
  }
  bt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Qb;
  bt.createPortal = function (e, t) {
    var n =
      2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Nf(t)) throw Error(I(200));
    return Hb(e, t, null, n);
  };
  bt.createRoot = function (e, t) {
    if (!Nf(e)) throw Error(I(299));
    var n = !1,
      r = "",
      i = D0;
    return (
      t != null &&
        (t.unstable_strictMode === !0 && (n = !0),
        t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
        t.onRecoverableError !== void 0 && (i = t.onRecoverableError)),
      (t = Rf(e, 1, !1, null, null, n, !1, r, i)),
      (e[kn] = t.current),
      qo(e.nodeType === 8 ? e.parentNode : e),
      new Mf(t)
    );
  };
  bt.findDOMNode = function (e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function"
        ? Error(I(188))
        : ((e = Object.keys(e).join(",")), Error(I(268, e)));
    return (e = nv(t)), (e = e === null ? null : e.stateNode), e;
  };
  bt.flushSync = function (e) {
    return Qr(e);
  };
  bt.hydrate = function (e, t, n) {
    if (!Nl(t)) throw Error(I(200));
    return Ol(null, e, t, !0, n);
  };
  bt.hydrateRoot = function (e, t, n) {
    if (!Nf(e)) throw Error(I(405));
    var r = (n != null && n.hydratedSources) || null,
      i = !1,
      o = "",
      s = D0;
    if (
      (n != null &&
        (n.unstable_strictMode === !0 && (i = !0),
        n.identifierPrefix !== void 0 && (o = n.identifierPrefix),
        n.onRecoverableError !== void 0 && (s = n.onRecoverableError)),
      (t = L0(t, null, e, 1, n ?? null, i, !1, o, s)),
      (e[kn] = t.current),
      qo(e),
      r)
    )
      for (e = 0; e < r.length; e++)
        (n = r[e]),
          (i = n._getVersion),
          (i = i(n._source)),
          t.mutableSourceEagerHydrationData == null
            ? (t.mutableSourceEagerHydrationData = [n, i])
            : t.mutableSourceEagerHydrationData.push(n, i);
    return new Ml(t);
  };
  bt.render = function (e, t, n) {
    if (!Nl(t)) throw Error(I(200));
    return Ol(null, e, t, !1, n);
  };
  bt.unmountComponentAtNode = function (e) {
    if (!Nl(e)) throw Error(I(40));
    return e._reactRootContainer
      ? (Qr(function () {
          Ol(null, null, e, !1, function () {
            (e._reactRootContainer = null), (e[kn] = null);
          });
        }),
        !0)
      : !1;
  };
  bt.unstable_batchedUpdates = Ef;
  bt.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
    if (!Nl(n)) throw Error(I(200));
    if (e == null || e._reactInternals === void 0) throw Error(I(38));
    return Ol(e, t, n, !1, r);
  };
  bt.version = "18.3.1-next-f1338f8080-20240426";
  function I0() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(I0);
      } catch (e) {
        console.error(e);
      }
  }
  I0(), (Iy.exports = bt);
  var Ts = Iy.exports;
  const j0 = Ty(Ts);
  var F0,
    Yp = Ts;
  (F0 = Yp.createRoot), Yp.hydrateRoot;
  const Xb = 1,
    qb = 1e6;
  let ku = 0;
  function Zb() {
    return (ku = (ku + 1) % Number.MAX_SAFE_INTEGER), ku.toString();
  }
  const Ru = new Map(),
    Qp = (e) => {
      if (Ru.has(e)) return;
      const t = setTimeout(() => {
        Ru.delete(e), jo({ type: "REMOVE_TOAST", toastId: e });
      }, qb);
      Ru.set(e, t);
    },
    Jb = (e, t) => {
      switch (t.type) {
        case "ADD_TOAST":
          return { ...e, toasts: [t.toast, ...e.toasts].slice(0, Xb) };
        case "UPDATE_TOAST":
          return {
            ...e,
            toasts: e.toasts.map((n) =>
              n.id === t.toast.id ? { ...n, ...t.toast } : n
            ),
          };
        case "DISMISS_TOAST": {
          const { toastId: n } = t;
          return (
            n
              ? Qp(n)
              : e.toasts.forEach((r) => {
                  Qp(r.id);
                }),
            {
              ...e,
              toasts: e.toasts.map((r) =>
                r.id === n || n === void 0 ? { ...r, open: !1 } : r
              ),
            }
          );
        }
        case "REMOVE_TOAST":
          return t.toastId === void 0
            ? { ...e, toasts: [] }
            : { ...e, toasts: e.toasts.filter((n) => n.id !== t.toastId) };
      }
    },
    xa = [];
  let Sa = { toasts: [] };
  function jo(e) {
    (Sa = Jb(Sa, e)),
      xa.forEach((t) => {
        t(Sa);
      });
  }
  function eE({ ...e }) {
    const t = Zb(),
      n = (i) => jo({ type: "UPDATE_TOAST", toast: { ...i, id: t } }),
      r = () => jo({ type: "DISMISS_TOAST", toastId: t });
    return (
      jo({
        type: "ADD_TOAST",
        toast: {
          ...e,
          id: t,
          open: !0,
          onOpenChange: (i) => {
            i || r();
          },
        },
      }),
      { id: t, dismiss: r, update: n }
    );
  }
  function tE() {
    const [e, t] = x.useState(Sa);
    return (
      x.useEffect(
        () => (
          xa.push(t),
          () => {
            const n = xa.indexOf(t);
            n > -1 && xa.splice(n, 1);
          }
        ),
        [e]
      ),
      {
        ...e,
        toast: eE,
        dismiss: (n) => jo({ type: "DISMISS_TOAST", toastId: n }),
      }
    );
  }
  function Oe(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
    return function (i) {
      if ((e == null || e(i), n === !1 || !i.defaultPrevented))
        return t == null ? void 0 : t(i);
    };
  }
  function Gp(e, t) {
    if (typeof e == "function") return e(t);
    e != null && (e.current = t);
  }
  function V0(...e) {
    return (t) => {
      let n = !1;
      const r = e.map((i) => {
        const o = Gp(i, t);
        return !n && typeof o == "function" && (n = !0), o;
      });
      if (n)
        return () => {
          for (let i = 0; i < r.length; i++) {
            const o = r[i];
            typeof o == "function" ? o() : Gp(e[i], null);
          }
        };
    };
  }
  function Zt(...e) {
    return x.useCallback(V0(...e), e);
  }
  function Ll(e, t = []) {
    let n = [];
    function r(o, s) {
      const a = x.createContext(s),
        l = n.length;
      n = [...n, s];
      const u = (d) => {
        var p;
        const { scope: f, children: h, ...w } = d,
          g = ((p = f == null ? void 0 : f[e]) == null ? void 0 : p[l]) || a,
          v = x.useMemo(() => w, Object.values(w));
        return b.jsx(g.Provider, { value: v, children: h });
      };
      u.displayName = o + "Provider";
      function c(d, f) {
        var g;
        const h =
            ((g = f == null ? void 0 : f[e]) == null ? void 0 : g[l]) || a,
          w = x.useContext(h);
        if (w) return w;
        if (s !== void 0) return s;
        throw new Error(`\`${d}\` must be used within \`${o}\``);
      }
      return [u, c];
    }
    const i = () => {
      const o = n.map((s) => x.createContext(s));
      return function (a) {
        const l = (a == null ? void 0 : a[e]) || o;
        return x.useMemo(() => ({ [`__scope${e}`]: { ...a, [e]: l } }), [a, l]);
      };
    };
    return (i.scopeName = e), [r, nE(i, ...t)];
  }
  function nE(...e) {
    const t = e[0];
    if (e.length === 1) return t;
    const n = () => {
      const r = e.map((i) => ({ useScope: i(), scopeName: i.scopeName }));
      return function (o) {
        const s = r.reduce((a, { useScope: l, scopeName: u }) => {
          const d = l(o)[`__scope${u}`];
          return { ...a, ...d };
        }, {});
        return x.useMemo(() => ({ [`__scope${t.scopeName}`]: s }), [s]);
      };
    };
    return (n.scopeName = t.scopeName), n;
  }
  function Kc(e) {
    const t = rE(e),
      n = x.forwardRef((r, i) => {
        const { children: o, ...s } = r,
          a = x.Children.toArray(o),
          l = a.find(oE);
        if (l) {
          const u = l.props.children,
            c = a.map((d) =>
              d === l
                ? x.Children.count(u) > 1
                  ? x.Children.only(null)
                  : x.isValidElement(u)
                  ? u.props.children
                  : null
                : d
            );
          return b.jsx(t, {
            ...s,
            ref: i,
            children: x.isValidElement(u) ? x.cloneElement(u, void 0, c) : null,
          });
        }
        return b.jsx(t, { ...s, ref: i, children: o });
      });
    return (n.displayName = `${e}.Slot`), n;
  }
  function rE(e) {
    const t = x.forwardRef((n, r) => {
      const { children: i, ...o } = n;
      if (x.isValidElement(i)) {
        const s = aE(i),
          a = sE(o, i.props);
        return (
          i.type !== x.Fragment && (a.ref = r ? V0(r, s) : s),
          x.cloneElement(i, a)
        );
      }
      return x.Children.count(i) > 1 ? x.Children.only(null) : null;
    });
    return (t.displayName = `${e}.SlotClone`), t;
  }
  var _0 = Symbol("radix.slottable");
  function iE(e) {
    const t = ({ children: n }) => b.jsx(b.Fragment, { children: n });
    return (t.displayName = `${e}.Slottable`), (t.__radixId = _0), t;
  }
  function oE(e) {
    return (
      x.isValidElement(e) &&
      typeof e.type == "function" &&
      "__radixId" in e.type &&
      e.type.__radixId === _0
    );
  }
  function sE(e, t) {
    const n = { ...t };
    for (const r in t) {
      const i = e[r],
        o = t[r];
      /^on[A-Z]/.test(r)
        ? i && o
          ? (n[r] = (...a) => {
              const l = o(...a);
              return i(...a), l;
            })
          : i && (n[r] = i)
        : r === "style"
        ? (n[r] = { ...i, ...o })
        : r === "className" && (n[r] = [i, o].filter(Boolean).join(" "));
    }
    return { ...e, ...n };
  }
  function aE(e) {
    var r, i;
    let t =
        (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null
          ? void 0
          : r.get,
      n = t && "isReactWarning" in t && t.isReactWarning;
    return n
      ? e.ref
      : ((t =
          (i = Object.getOwnPropertyDescriptor(e, "ref")) == null
            ? void 0
            : i.get),
        (n = t && "isReactWarning" in t && t.isReactWarning),
        n ? e.props.ref : e.props.ref || e.ref);
  }
  function lE(e) {
    const t = e + "CollectionProvider",
      [n, r] = Ll(t),
      [i, o] = n(t, { collectionRef: { current: null }, itemMap: new Map() }),
      s = (g) => {
        const { scope: v, children: p } = g,
          m = j.useRef(null),
          y = j.useRef(new Map()).current;
        return b.jsx(i, {
          scope: v,
          itemMap: y,
          collectionRef: m,
          children: p,
        });
      };
    s.displayName = t;
    const a = e + "CollectionSlot",
      l = Kc(a),
      u = j.forwardRef((g, v) => {
        const { scope: p, children: m } = g,
          y = o(a, p),
          S = Zt(v, y.collectionRef);
        return b.jsx(l, { ref: S, children: m });
      });
    u.displayName = a;
    const c = e + "CollectionItemSlot",
      d = "data-radix-collection-item",
      f = Kc(c),
      h = j.forwardRef((g, v) => {
        const { scope: p, children: m, ...y } = g,
          S = j.useRef(null),
          C = Zt(v, S),
          P = o(c, p);
        return (
          j.useEffect(
            () => (
              P.itemMap.set(S, { ref: S, ...y }), () => void P.itemMap.delete(S)
            )
          ),
          b.jsx(f, { [d]: "", ref: C, children: m })
        );
      });
    h.displayName = c;
    function w(g) {
      const v = o(e + "CollectionConsumer", g);
      return j.useCallback(() => {
        const m = v.collectionRef.current;
        if (!m) return [];
        const y = Array.from(m.querySelectorAll(`[${d}]`));
        return Array.from(v.itemMap.values()).sort(
          (P, k) => y.indexOf(P.ref.current) - y.indexOf(k.ref.current)
        );
      }, [v.collectionRef, v.itemMap]);
    }
    return [{ Provider: s, Slot: u, ItemSlot: h }, w, r];
  }
  var uE = [
      "a",
      "button",
      "div",
      "form",
      "h2",
      "h3",
      "img",
      "input",
      "label",
      "li",
      "nav",
      "ol",
      "p",
      "select",
      "span",
      "svg",
      "ul",
    ],
    mt = uE.reduce((e, t) => {
      const n = Kc(`Primitive.${t}`),
        r = x.forwardRef((i, o) => {
          const { asChild: s, ...a } = i,
            l = s ? n : t;
          return (
            typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
            b.jsx(l, { ...a, ref: o })
          );
        });
      return (r.displayName = `Primitive.${t}`), { ...e, [t]: r };
    }, {});
  function B0(e, t) {
    e && Ts.flushSync(() => e.dispatchEvent(t));
  }
  function hr(e) {
    const t = x.useRef(e);
    return (
      x.useEffect(() => {
        t.current = e;
      }),
      x.useMemo(
        () =>
          (...n) => {
            var r;
            return (r = t.current) == null ? void 0 : r.call(t, ...n);
          },
        []
      )
    );
  }
  function cE(e, t = globalThis == null ? void 0 : globalThis.document) {
    const n = hr(e);
    x.useEffect(() => {
      const r = (i) => {
        i.key === "Escape" && n(i);
      };
      return (
        t.addEventListener("keydown", r, { capture: !0 }),
        () => t.removeEventListener("keydown", r, { capture: !0 })
      );
    }, [n, t]);
  }
  var dE = "DismissableLayer",
    Yc = "dismissableLayer.update",
    fE = "dismissableLayer.pointerDownOutside",
    hE = "dismissableLayer.focusOutside",
    Xp,
    z0 = x.createContext({
      layers: new Set(),
      layersWithOutsidePointerEventsDisabled: new Set(),
      branches: new Set(),
    }),
    Of = x.forwardRef((e, t) => {
      const {
          disableOutsidePointerEvents: n = !1,
          onEscapeKeyDown: r,
          onPointerDownOutside: i,
          onFocusOutside: o,
          onInteractOutside: s,
          onDismiss: a,
          ...l
        } = e,
        u = x.useContext(z0),
        [c, d] = x.useState(null),
        f =
          (c == null ? void 0 : c.ownerDocument) ??
          (globalThis == null ? void 0 : globalThis.document),
        [, h] = x.useState({}),
        w = Zt(t, (k) => d(k)),
        g = Array.from(u.layers),
        [v] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1),
        p = g.indexOf(v),
        m = c ? g.indexOf(c) : -1,
        y = u.layersWithOutsidePointerEventsDisabled.size > 0,
        S = m >= p,
        C = mE((k) => {
          const R = k.target,
            D = [...u.branches].some((L) => L.contains(R));
          !S ||
            D ||
            (i == null || i(k),
            s == null || s(k),
            k.defaultPrevented || a == null || a());
        }, f),
        P = gE((k) => {
          const R = k.target;
          [...u.branches].some((L) => L.contains(R)) ||
            (o == null || o(k),
            s == null || s(k),
            k.defaultPrevented || a == null || a());
        }, f);
      return (
        cE((k) => {
          m === u.layers.size - 1 &&
            (r == null || r(k),
            !k.defaultPrevented && a && (k.preventDefault(), a()));
        }, f),
        x.useEffect(() => {
          if (c)
            return (
              n &&
                (u.layersWithOutsidePointerEventsDisabled.size === 0 &&
                  ((Xp = f.body.style.pointerEvents),
                  (f.body.style.pointerEvents = "none")),
                u.layersWithOutsidePointerEventsDisabled.add(c)),
              u.layers.add(c),
              qp(),
              () => {
                n &&
                  u.layersWithOutsidePointerEventsDisabled.size === 1 &&
                  (f.body.style.pointerEvents = Xp);
              }
            );
        }, [c, f, n, u]),
        x.useEffect(
          () => () => {
            c &&
              (u.layers.delete(c),
              u.layersWithOutsidePointerEventsDisabled.delete(c),
              qp());
          },
          [c, u]
        ),
        x.useEffect(() => {
          const k = () => h({});
          return (
            document.addEventListener(Yc, k),
            () => document.removeEventListener(Yc, k)
          );
        }, []),
        b.jsx(mt.div, {
          ...l,
          ref: w,
          style: {
            pointerEvents: y ? (S ? "auto" : "none") : void 0,
            ...e.style,
          },
          onFocusCapture: Oe(e.onFocusCapture, P.onFocusCapture),
          onBlurCapture: Oe(e.onBlurCapture, P.onBlurCapture),
          onPointerDownCapture: Oe(
            e.onPointerDownCapture,
            C.onPointerDownCapture
          ),
        })
      );
    });
  Of.displayName = dE;
  var pE = "DismissableLayerBranch",
    $0 = x.forwardRef((e, t) => {
      const n = x.useContext(z0),
        r = x.useRef(null),
        i = Zt(t, r);
      return (
        x.useEffect(() => {
          const o = r.current;
          if (o)
            return (
              n.branches.add(o),
              () => {
                n.branches.delete(o);
              }
            );
        }, [n.branches]),
        b.jsx(mt.div, { ...e, ref: i })
      );
    });
  $0.displayName = pE;
  function mE(e, t = globalThis == null ? void 0 : globalThis.document) {
    const n = hr(e),
      r = x.useRef(!1),
      i = x.useRef(() => {});
    return (
      x.useEffect(() => {
        const o = (a) => {
            if (a.target && !r.current) {
              let l = function () {
                U0(fE, n, u, { discrete: !0 });
              };
              const u = { originalEvent: a };
              a.pointerType === "touch"
                ? (t.removeEventListener("click", i.current),
                  (i.current = l),
                  t.addEventListener("click", i.current, { once: !0 }))
                : l();
            } else t.removeEventListener("click", i.current);
            r.current = !1;
          },
          s = window.setTimeout(() => {
            t.addEventListener("pointerdown", o);
          }, 0);
        return () => {
          window.clearTimeout(s),
            t.removeEventListener("pointerdown", o),
            t.removeEventListener("click", i.current);
        };
      }, [t, n]),
      { onPointerDownCapture: () => (r.current = !0) }
    );
  }
  function gE(e, t = globalThis == null ? void 0 : globalThis.document) {
    const n = hr(e),
      r = x.useRef(!1);
    return (
      x.useEffect(() => {
        const i = (o) => {
          o.target &&
            !r.current &&
            U0(hE, n, { originalEvent: o }, { discrete: !1 });
        };
        return (
          t.addEventListener("focusin", i),
          () => t.removeEventListener("focusin", i)
        );
      }, [t, n]),
      {
        onFocusCapture: () => (r.current = !0),
        onBlurCapture: () => (r.current = !1),
      }
    );
  }
  function qp() {
    const e = new CustomEvent(Yc);
    document.dispatchEvent(e);
  }
  function U0(e, t, n, { discrete: r }) {
    const i = n.originalEvent.target,
      o = new CustomEvent(e, { bubbles: !1, cancelable: !0, detail: n });
    t && i.addEventListener(e, t, { once: !0 }),
      r ? B0(i, o) : i.dispatchEvent(o);
  }
  var yE = Of,
    vE = $0,
    pr =
      globalThis != null && globalThis.document ? x.useLayoutEffect : () => {},
    wE = "Portal",
    W0 = x.forwardRef((e, t) => {
      var a;
      const { container: n, ...r } = e,
        [i, o] = x.useState(!1);
      pr(() => o(!0), []);
      const s =
        n ||
        (i &&
          ((a = globalThis == null ? void 0 : globalThis.document) == null
            ? void 0
            : a.body));
      return s ? j0.createPortal(b.jsx(mt.div, { ...r, ref: t }), s) : null;
    });
  W0.displayName = wE;
  function xE(e, t) {
    return x.useReducer((n, r) => t[n][r] ?? n, e);
  }
  var Lf = (e) => {
    const { present: t, children: n } = e,
      r = SE(t),
      i =
        typeof n == "function"
          ? n({ present: r.isPresent })
          : x.Children.only(n),
      o = Zt(r.ref, TE(i));
    return typeof n == "function" || r.isPresent
      ? x.cloneElement(i, { ref: o })
      : null;
  };
  Lf.displayName = "Presence";
  function SE(e) {
    const [t, n] = x.useState(),
      r = x.useRef(null),
      i = x.useRef(e),
      o = x.useRef("none"),
      s = e ? "mounted" : "unmounted",
      [a, l] = xE(s, {
        mounted: { UNMOUNT: "unmounted", ANIMATION_OUT: "unmountSuspended" },
        unmountSuspended: { MOUNT: "mounted", ANIMATION_END: "unmounted" },
        unmounted: { MOUNT: "mounted" },
      });
    return (
      x.useEffect(() => {
        const u = Zs(r.current);
        o.current = a === "mounted" ? u : "none";
      }, [a]),
      pr(() => {
        const u = r.current,
          c = i.current;
        if (c !== e) {
          const f = o.current,
            h = Zs(u);
          e
            ? l("MOUNT")
            : h === "none" || (u == null ? void 0 : u.display) === "none"
            ? l("UNMOUNT")
            : l(c && f !== h ? "ANIMATION_OUT" : "UNMOUNT"),
            (i.current = e);
        }
      }, [e, l]),
      pr(() => {
        if (t) {
          let u;
          const c = t.ownerDocument.defaultView ?? window,
            d = (h) => {
              const g = Zs(r.current).includes(h.animationName);
              if (h.target === t && g && (l("ANIMATION_END"), !i.current)) {
                const v = t.style.animationFillMode;
                (t.style.animationFillMode = "forwards"),
                  (u = c.setTimeout(() => {
                    t.style.animationFillMode === "forwards" &&
                      (t.style.animationFillMode = v);
                  }));
              }
            },
            f = (h) => {
              h.target === t && (o.current = Zs(r.current));
            };
          return (
            t.addEventListener("animationstart", f),
            t.addEventListener("animationcancel", d),
            t.addEventListener("animationend", d),
            () => {
              c.clearTimeout(u),
                t.removeEventListener("animationstart", f),
                t.removeEventListener("animationcancel", d),
                t.removeEventListener("animationend", d);
            }
          );
        } else l("ANIMATION_END");
      }, [t, l]),
      {
        isPresent: ["mounted", "unmountSuspended"].includes(a),
        ref: x.useCallback((u) => {
          (r.current = u ? getComputedStyle(u) : null), n(u);
        }, []),
      }
    );
  }
  function Zs(e) {
    return (e == null ? void 0 : e.animationName) || "none";
  }
  function TE(e) {
    var r, i;
    let t =
        (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null
          ? void 0
          : r.get,
      n = t && "isReactWarning" in t && t.isReactWarning;
    return n
      ? e.ref
      : ((t =
          (i = Object.getOwnPropertyDescriptor(e, "ref")) == null
            ? void 0
            : i.get),
        (n = t && "isReactWarning" in t && t.isReactWarning),
        n ? e.props.ref : e.props.ref || e.ref);
  }
  var bE = Ly[" useInsertionEffect ".trim().toString()] || pr;
  function EE({ prop: e, defaultProp: t, onChange: n = () => {}, caller: r }) {
    const [i, o, s] = CE({ defaultProp: t, onChange: n }),
      a = e !== void 0,
      l = a ? e : i;
    {
      const c = x.useRef(e !== void 0);
      x.useEffect(() => {
        const d = c.current;
        d !== a &&
          console.warn(
            `${r} is changing from ${d ? "controlled" : "uncontrolled"} to ${
              a ? "controlled" : "uncontrolled"
            }. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`
          ),
          (c.current = a);
      }, [a, r]);
    }
    const u = x.useCallback(
      (c) => {
        var d;
        if (a) {
          const f = PE(c) ? c(e) : c;
          f !== e && ((d = s.current) == null || d.call(s, f));
        } else o(c);
      },
      [a, e, o, s]
    );
    return [l, u];
  }
  function CE({ defaultProp: e, onChange: t }) {
    const [n, r] = x.useState(e),
      i = x.useRef(n),
      o = x.useRef(t);
    return (
      bE(() => {
        o.current = t;
      }, [t]),
      x.useEffect(() => {
        var s;
        i.current !== n &&
          ((s = o.current) == null || s.call(o, n), (i.current = n));
      }, [n, i]),
      [n, r, o]
    );
  }
  function PE(e) {
    return typeof e == "function";
  }
  var kE = Object.freeze({
      position: "absolute",
      border: 0,
      width: 1,
      height: 1,
      padding: 0,
      margin: -1,
      overflow: "hidden",
      clip: "rect(0, 0, 0, 0)",
      whiteSpace: "nowrap",
      wordWrap: "normal",
    }),
    RE = "VisuallyHidden",
    Dl = x.forwardRef((e, t) =>
      b.jsx(mt.span, { ...e, ref: t, style: { ...kE, ...e.style } })
    );
  Dl.displayName = RE;
  var AE = Dl,
    Df = "ToastProvider",
    [If, ME, NE] = lE("Toast"),
    [H0, UD] = Ll("Toast", [NE]),
    [OE, Il] = H0(Df),
    K0 = (e) => {
      const {
          __scopeToast: t,
          label: n = "Notification",
          duration: r = 5e3,
          swipeDirection: i = "right",
          swipeThreshold: o = 50,
          children: s,
        } = e,
        [a, l] = x.useState(null),
        [u, c] = x.useState(0),
        d = x.useRef(!1),
        f = x.useRef(!1);
      return (
        n.trim() ||
          console.error(
            `Invalid prop \`label\` supplied to \`${Df}\`. Expected non-empty \`string\`.`
          ),
        b.jsx(If.Provider, {
          scope: t,
          children: b.jsx(OE, {
            scope: t,
            label: n,
            duration: r,
            swipeDirection: i,
            swipeThreshold: o,
            toastCount: u,
            viewport: a,
            onViewportChange: l,
            onToastAdd: x.useCallback(() => c((h) => h + 1), []),
            onToastRemove: x.useCallback(() => c((h) => h - 1), []),
            isFocusedToastEscapeKeyDownRef: d,
            isClosePausedRef: f,
            children: s,
          }),
        })
      );
    };
  K0.displayName = Df;
  var Y0 = "ToastViewport",
    LE = ["F8"],
    Qc = "toast.viewportPause",
    Gc = "toast.viewportResume",
    Q0 = x.forwardRef((e, t) => {
      const {
          __scopeToast: n,
          hotkey: r = LE,
          label: i = "Notifications ({hotkey})",
          ...o
        } = e,
        s = Il(Y0, n),
        a = ME(n),
        l = x.useRef(null),
        u = x.useRef(null),
        c = x.useRef(null),
        d = x.useRef(null),
        f = Zt(t, d, s.onViewportChange),
        h = r.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
        w = s.toastCount > 0;
      x.useEffect(() => {
        const v = (p) => {
          var y;
          r.length !== 0 &&
            r.every((S) => p[S] || p.code === S) &&
            ((y = d.current) == null || y.focus());
        };
        return (
          document.addEventListener("keydown", v),
          () => document.removeEventListener("keydown", v)
        );
      }, [r]),
        x.useEffect(() => {
          const v = l.current,
            p = d.current;
          if (w && v && p) {
            const m = () => {
                if (!s.isClosePausedRef.current) {
                  const P = new CustomEvent(Qc);
                  p.dispatchEvent(P), (s.isClosePausedRef.current = !0);
                }
              },
              y = () => {
                if (s.isClosePausedRef.current) {
                  const P = new CustomEvent(Gc);
                  p.dispatchEvent(P), (s.isClosePausedRef.current = !1);
                }
              },
              S = (P) => {
                !v.contains(P.relatedTarget) && y();
              },
              C = () => {
                v.contains(document.activeElement) || y();
              };
            return (
              v.addEventListener("focusin", m),
              v.addEventListener("focusout", S),
              v.addEventListener("pointermove", m),
              v.addEventListener("pointerleave", C),
              window.addEventListener("blur", m),
              window.addEventListener("focus", y),
              () => {
                v.removeEventListener("focusin", m),
                  v.removeEventListener("focusout", S),
                  v.removeEventListener("pointermove", m),
                  v.removeEventListener("pointerleave", C),
                  window.removeEventListener("blur", m),
                  window.removeEventListener("focus", y);
              }
            );
          }
        }, [w, s.isClosePausedRef]);
      const g = x.useCallback(
        ({ tabbingDirection: v }) => {
          const m = a().map((y) => {
            const S = y.ref.current,
              C = [S, ...KE(S)];
            return v === "forwards" ? C : C.reverse();
          });
          return (v === "forwards" ? m.reverse() : m).flat();
        },
        [a]
      );
      return (
        x.useEffect(() => {
          const v = d.current;
          if (v) {
            const p = (m) => {
              var C, P, k;
              const y = m.altKey || m.ctrlKey || m.metaKey;
              if (m.key === "Tab" && !y) {
                const R = document.activeElement,
                  D = m.shiftKey;
                if (m.target === v && D) {
                  (C = u.current) == null || C.focus();
                  return;
                }
                const z = g({ tabbingDirection: D ? "backwards" : "forwards" }),
                  J = z.findIndex((V) => V === R);
                Au(z.slice(J + 1))
                  ? m.preventDefault()
                  : D
                  ? (P = u.current) == null || P.focus()
                  : (k = c.current) == null || k.focus();
              }
            };
            return (
              v.addEventListener("keydown", p),
              () => v.removeEventListener("keydown", p)
            );
          }
        }, [a, g]),
        b.jsxs(vE, {
          ref: l,
          role: "region",
          "aria-label": i.replace("{hotkey}", h),
          tabIndex: -1,
          style: { pointerEvents: w ? void 0 : "none" },
          children: [
            w &&
              b.jsx(Xc, {
                ref: u,
                onFocusFromOutsideViewport: () => {
                  const v = g({ tabbingDirection: "forwards" });
                  Au(v);
                },
              }),
            b.jsx(If.Slot, {
              scope: n,
              children: b.jsx(mt.ol, { tabIndex: -1, ...o, ref: f }),
            }),
            w &&
              b.jsx(Xc, {
                ref: c,
                onFocusFromOutsideViewport: () => {
                  const v = g({ tabbingDirection: "backwards" });
                  Au(v);
                },
              }),
          ],
        })
      );
    });
  Q0.displayName = Y0;
  var G0 = "ToastFocusProxy",
    Xc = x.forwardRef((e, t) => {
      const { __scopeToast: n, onFocusFromOutsideViewport: r, ...i } = e,
        o = Il(G0, n);
      return b.jsx(Dl, {
        "aria-hidden": !0,
        tabIndex: 0,
        ...i,
        ref: t,
        style: { position: "fixed" },
        onFocus: (s) => {
          var u;
          const a = s.relatedTarget;
          !((u = o.viewport) != null && u.contains(a)) && r();
        },
      });
    });
  Xc.displayName = G0;
  var bs = "Toast",
    DE = "toast.swipeStart",
    IE = "toast.swipeMove",
    jE = "toast.swipeCancel",
    FE = "toast.swipeEnd",
    X0 = x.forwardRef((e, t) => {
      const {
          forceMount: n,
          open: r,
          defaultOpen: i,
          onOpenChange: o,
          ...s
        } = e,
        [a, l] = EE({ prop: r, defaultProp: i ?? !0, onChange: o, caller: bs });
      return b.jsx(Lf, {
        present: n || a,
        children: b.jsx(BE, {
          open: a,
          ...s,
          ref: t,
          onClose: () => l(!1),
          onPause: hr(e.onPause),
          onResume: hr(e.onResume),
          onSwipeStart: Oe(e.onSwipeStart, (u) => {
            u.currentTarget.setAttribute("data-swipe", "start");
          }),
          onSwipeMove: Oe(e.onSwipeMove, (u) => {
            const { x: c, y: d } = u.detail.delta;
            u.currentTarget.setAttribute("data-swipe", "move"),
              u.currentTarget.style.setProperty(
                "--radix-toast-swipe-move-x",
                `${c}px`
              ),
              u.currentTarget.style.setProperty(
                "--radix-toast-swipe-move-y",
                `${d}px`
              );
          }),
          onSwipeCancel: Oe(e.onSwipeCancel, (u) => {
            u.currentTarget.setAttribute("data-swipe", "cancel"),
              u.currentTarget.style.removeProperty(
                "--radix-toast-swipe-move-x"
              ),
              u.currentTarget.style.removeProperty(
                "--radix-toast-swipe-move-y"
              ),
              u.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"),
              u.currentTarget.style.removeProperty("--radix-toast-swipe-end-y");
          }),
          onSwipeEnd: Oe(e.onSwipeEnd, (u) => {
            const { x: c, y: d } = u.detail.delta;
            u.currentTarget.setAttribute("data-swipe", "end"),
              u.currentTarget.style.removeProperty(
                "--radix-toast-swipe-move-x"
              ),
              u.currentTarget.style.removeProperty(
                "--radix-toast-swipe-move-y"
              ),
              u.currentTarget.style.setProperty(
                "--radix-toast-swipe-end-x",
                `${c}px`
              ),
              u.currentTarget.style.setProperty(
                "--radix-toast-swipe-end-y",
                `${d}px`
              ),
              l(!1);
          }),
        }),
      });
    });
  X0.displayName = bs;
  var [VE, _E] = H0(bs, { onClose() {} }),
    BE = x.forwardRef((e, t) => {
      const {
          __scopeToast: n,
          type: r = "foreground",
          duration: i,
          open: o,
          onClose: s,
          onEscapeKeyDown: a,
          onPause: l,
          onResume: u,
          onSwipeStart: c,
          onSwipeMove: d,
          onSwipeCancel: f,
          onSwipeEnd: h,
          ...w
        } = e,
        g = Il(bs, n),
        [v, p] = x.useState(null),
        m = Zt(t, (V) => p(V)),
        y = x.useRef(null),
        S = x.useRef(null),
        C = i || g.duration,
        P = x.useRef(0),
        k = x.useRef(C),
        R = x.useRef(0),
        { onToastAdd: D, onToastRemove: L } = g,
        K = hr(() => {
          var G;
          (v == null ? void 0 : v.contains(document.activeElement)) &&
            ((G = g.viewport) == null || G.focus()),
            s();
        }),
        z = x.useCallback(
          (V) => {
            !V ||
              V === 1 / 0 ||
              (window.clearTimeout(R.current),
              (P.current = new Date().getTime()),
              (R.current = window.setTimeout(K, V)));
          },
          [K]
        );
      x.useEffect(() => {
        const V = g.viewport;
        if (V) {
          const G = () => {
              z(k.current), u == null || u();
            },
            Q = () => {
              const W = new Date().getTime() - P.current;
              (k.current = k.current - W),
                window.clearTimeout(R.current),
                l == null || l();
            };
          return (
            V.addEventListener(Qc, Q),
            V.addEventListener(Gc, G),
            () => {
              V.removeEventListener(Qc, Q), V.removeEventListener(Gc, G);
            }
          );
        }
      }, [g.viewport, C, l, u, z]),
        x.useEffect(() => {
          o && !g.isClosePausedRef.current && z(C);
        }, [o, C, g.isClosePausedRef, z]),
        x.useEffect(() => (D(), () => L()), [D, L]);
      const J = x.useMemo(() => (v ? rw(v) : null), [v]);
      return g.viewport
        ? b.jsxs(b.Fragment, {
            children: [
              J &&
                b.jsx(zE, {
                  __scopeToast: n,
                  role: "status",
                  "aria-live": r === "foreground" ? "assertive" : "polite",
                  "aria-atomic": !0,
                  children: J,
                }),
              b.jsx(VE, {
                scope: n,
                onClose: K,
                children: Ts.createPortal(
                  b.jsx(If.ItemSlot, {
                    scope: n,
                    children: b.jsx(yE, {
                      asChild: !0,
                      onEscapeKeyDown: Oe(a, () => {
                        g.isFocusedToastEscapeKeyDownRef.current || K(),
                          (g.isFocusedToastEscapeKeyDownRef.current = !1);
                      }),
                      children: b.jsx(mt.li, {
                        role: "status",
                        "aria-live": "off",
                        "aria-atomic": !0,
                        tabIndex: 0,
                        "data-state": o ? "open" : "closed",
                        "data-swipe-direction": g.swipeDirection,
                        ...w,
                        ref: m,
                        style: {
                          userSelect: "none",
                          touchAction: "none",
                          ...e.style,
                        },
                        onKeyDown: Oe(e.onKeyDown, (V) => {
                          V.key === "Escape" &&
                            (a == null || a(V.nativeEvent),
                            V.nativeEvent.defaultPrevented ||
                              ((g.isFocusedToastEscapeKeyDownRef.current = !0),
                              K()));
                        }),
                        onPointerDown: Oe(e.onPointerDown, (V) => {
                          V.button === 0 &&
                            (y.current = { x: V.clientX, y: V.clientY });
                        }),
                        onPointerMove: Oe(e.onPointerMove, (V) => {
                          if (!y.current) return;
                          const G = V.clientX - y.current.x,
                            Q = V.clientY - y.current.y,
                            W = !!S.current,
                            A = ["left", "right"].includes(g.swipeDirection),
                            N = ["left", "up"].includes(g.swipeDirection)
                              ? Math.min
                              : Math.max,
                            E = A ? N(0, G) : 0,
                            T = A ? 0 : N(0, Q),
                            O = V.pointerType === "touch" ? 10 : 2,
                            F = { x: E, y: T },
                            B = { originalEvent: V, delta: F };
                          W
                            ? ((S.current = F), Js(IE, d, B, { discrete: !1 }))
                            : Zp(F, g.swipeDirection, O)
                            ? ((S.current = F),
                              Js(DE, c, B, { discrete: !1 }),
                              V.target.setPointerCapture(V.pointerId))
                            : (Math.abs(G) > O || Math.abs(Q) > O) &&
                              (y.current = null);
                        }),
                        onPointerUp: Oe(e.onPointerUp, (V) => {
                          const G = S.current,
                            Q = V.target;
                          if (
                            (Q.hasPointerCapture(V.pointerId) &&
                              Q.releasePointerCapture(V.pointerId),
                            (S.current = null),
                            (y.current = null),
                            G)
                          ) {
                            const W = V.currentTarget,
                              A = { originalEvent: V, delta: G };
                            Zp(G, g.swipeDirection, g.swipeThreshold)
                              ? Js(FE, h, A, { discrete: !0 })
                              : Js(jE, f, A, { discrete: !0 }),
                              W.addEventListener(
                                "click",
                                (N) => N.preventDefault(),
                                { once: !0 }
                              );
                          }
                        }),
                      }),
                    }),
                  }),
                  g.viewport
                ),
              }),
            ],
          })
        : null;
    }),
    zE = (e) => {
      const { __scopeToast: t, children: n, ...r } = e,
        i = Il(bs, t),
        [o, s] = x.useState(!1),
        [a, l] = x.useState(!1);
      return (
        WE(() => s(!0)),
        x.useEffect(() => {
          const u = window.setTimeout(() => l(!0), 1e3);
          return () => window.clearTimeout(u);
        }, []),
        a
          ? null
          : b.jsx(W0, {
              asChild: !0,
              children: b.jsx(Dl, {
                ...r,
                children:
                  o && b.jsxs(b.Fragment, { children: [i.label, " ", n] }),
              }),
            })
      );
    },
    $E = "ToastTitle",
    q0 = x.forwardRef((e, t) => {
      const { __scopeToast: n, ...r } = e;
      return b.jsx(mt.div, { ...r, ref: t });
    });
  q0.displayName = $E;
  var UE = "ToastDescription",
    Z0 = x.forwardRef((e, t) => {
      const { __scopeToast: n, ...r } = e;
      return b.jsx(mt.div, { ...r, ref: t });
    });
  Z0.displayName = UE;
  var J0 = "ToastAction",
    ew = x.forwardRef((e, t) => {
      const { altText: n, ...r } = e;
      return n.trim()
        ? b.jsx(nw, {
            altText: n,
            asChild: !0,
            children: b.jsx(jf, { ...r, ref: t }),
          })
        : (console.error(
            `Invalid prop \`altText\` supplied to \`${J0}\`. Expected non-empty \`string\`.`
          ),
          null);
    });
  ew.displayName = J0;
  var tw = "ToastClose",
    jf = x.forwardRef((e, t) => {
      const { __scopeToast: n, ...r } = e,
        i = _E(tw, n);
      return b.jsx(nw, {
        asChild: !0,
        children: b.jsx(mt.button, {
          type: "button",
          ...r,
          ref: t,
          onClick: Oe(e.onClick, i.onClose),
        }),
      });
    });
  jf.displayName = tw;
  var nw = x.forwardRef((e, t) => {
    const { __scopeToast: n, altText: r, ...i } = e;
    return b.jsx(mt.div, {
      "data-radix-toast-announce-exclude": "",
      "data-radix-toast-announce-alt": r || void 0,
      ...i,
      ref: t,
    });
  });
  function rw(e) {
    const t = [];
    return (
      Array.from(e.childNodes).forEach((r) => {
        if (
          (r.nodeType === r.TEXT_NODE && r.textContent && t.push(r.textContent),
          HE(r))
        ) {
          const i = r.ariaHidden || r.hidden || r.style.display === "none",
            o = r.dataset.radixToastAnnounceExclude === "";
          if (!i)
            if (o) {
              const s = r.dataset.radixToastAnnounceAlt;
              s && t.push(s);
            } else t.push(...rw(r));
        }
      }),
      t
    );
  }
  function Js(e, t, n, { discrete: r }) {
    const i = n.originalEvent.currentTarget,
      o = new CustomEvent(e, { bubbles: !0, cancelable: !0, detail: n });
    t && i.addEventListener(e, t, { once: !0 }),
      r ? B0(i, o) : i.dispatchEvent(o);
  }
  var Zp = (e, t, n = 0) => {
    const r = Math.abs(e.x),
      i = Math.abs(e.y),
      o = r > i;
    return t === "left" || t === "right" ? o && r > n : !o && i > n;
  };
  function WE(e = () => {}) {
    const t = hr(e);
    pr(() => {
      let n = 0,
        r = 0;
      return (
        (n = window.requestAnimationFrame(
          () => (r = window.requestAnimationFrame(t))
        )),
        () => {
          window.cancelAnimationFrame(n), window.cancelAnimationFrame(r);
        }
      );
    }, [t]);
  }
  function HE(e) {
    return e.nodeType === e.ELEMENT_NODE;
  }
  function KE(e) {
    const t = [],
      n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
        acceptNode: (r) => {
          const i = r.tagName === "INPUT" && r.type === "hidden";
          return r.disabled || r.hidden || i
            ? NodeFilter.FILTER_SKIP
            : r.tabIndex >= 0
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_SKIP;
        },
      });
    for (; n.nextNode(); ) t.push(n.currentNode);
    return t;
  }
  function Au(e) {
    const t = document.activeElement;
    return e.some((n) =>
      n === t ? !0 : (n.focus(), document.activeElement !== t)
    );
  }
  var YE = K0,
    iw = Q0,
    ow = X0,
    sw = q0,
    aw = Z0,
    lw = ew,
    uw = jf;
  function cw(e) {
    var t,
      n,
      r = "";
    if (typeof e == "string" || typeof e == "number") r += e;
    else if (typeof e == "object")
      if (Array.isArray(e)) {
        var i = e.length;
        for (t = 0; t < i; t++)
          e[t] && (n = cw(e[t])) && (r && (r += " "), (r += n));
      } else for (n in e) e[n] && (r && (r += " "), (r += n));
    return r;
  }
  function dw() {
    for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++)
      (e = arguments[n]) && (t = cw(e)) && (r && (r += " "), (r += t));
    return r;
  }
  const Jp = (e) => (typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e),
    em = dw,
    QE = (e, t) => (n) => {
      var r;
      if ((t == null ? void 0 : t.variants) == null)
        return em(
          e,
          n == null ? void 0 : n.class,
          n == null ? void 0 : n.className
        );
      const { variants: i, defaultVariants: o } = t,
        s = Object.keys(i).map((u) => {
          const c = n == null ? void 0 : n[u],
            d = o == null ? void 0 : o[u];
          if (c === null) return null;
          const f = Jp(c) || Jp(d);
          return i[u][f];
        }),
        a =
          n &&
          Object.entries(n).reduce((u, c) => {
            let [d, f] = c;
            return f === void 0 || (u[d] = f), u;
          }, {}),
        l =
          t == null || (r = t.compoundVariants) === null || r === void 0
            ? void 0
            : r.reduce((u, c) => {
                let { class: d, className: f, ...h } = c;
                return Object.entries(h).every((w) => {
                  let [g, v] = w;
                  return Array.isArray(v)
                    ? v.includes({ ...o, ...a }[g])
                    : { ...o, ...a }[g] === v;
                })
                  ? [...u, d, f]
                  : u;
              }, []);
      return em(
        e,
        s,
        l,
        n == null ? void 0 : n.class,
        n == null ? void 0 : n.className
      );
    };
  /**
   * @license lucide-react v0.462.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */ const GE = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
    fw = (...e) =>
      e
        .filter((t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n)
        .join(" ")
        .trim();
  /**
   * @license lucide-react v0.462.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */ var XE = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  /**
   * @license lucide-react v0.462.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */ const qE = x.forwardRef(
    (
      {
        color: e = "currentColor",
        size: t = 24,
        strokeWidth: n = 2,
        absoluteStrokeWidth: r,
        className: i = "",
        children: o,
        iconNode: s,
        ...a
      },
      l
    ) =>
      x.createElement(
        "svg",
        {
          ref: l,
          ...XE,
          width: t,
          height: t,
          stroke: e,
          strokeWidth: r ? (Number(n) * 24) / Number(t) : n,
          className: fw("lucide", i),
          ...a,
        },
        [
          ...s.map(([u, c]) => x.createElement(u, c)),
          ...(Array.isArray(o) ? o : [o]),
        ]
      )
  );
  /**
   * @license lucide-react v0.462.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */ const ZE = (e, t) => {
    const n = x.forwardRef(({ className: r, ...i }, o) =>
      x.createElement(qE, {
        ref: o,
        iconNode: t,
        className: fw(`lucide-${GE(e)}`, r),
        ...i,
      })
    );
    return (n.displayName = `${e}`), n;
  };
  /**
   * @license lucide-react v0.462.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */ const JE = ZE("X", [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
    ]),
    Ff = "-",
    eC = (e) => {
      const t = nC(e),
        { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
      return {
        getClassGroupId: (s) => {
          const a = s.split(Ff);
          return a[0] === "" && a.length !== 1 && a.shift(), hw(a, t) || tC(s);
        },
        getConflictingClassGroupIds: (s, a) => {
          const l = n[s] || [];
          return a && r[s] ? [...l, ...r[s]] : l;
        },
      };
    },
    hw = (e, t) => {
      var s;
      if (e.length === 0) return t.classGroupId;
      const n = e[0],
        r = t.nextPart.get(n),
        i = r ? hw(e.slice(1), r) : void 0;
      if (i) return i;
      if (t.validators.length === 0) return;
      const o = e.join(Ff);
      return (s = t.validators.find(({ validator: a }) => a(o))) == null
        ? void 0
        : s.classGroupId;
    },
    tm = /^\[(.+)\]$/,
    tC = (e) => {
      if (tm.test(e)) {
        const t = tm.exec(e)[1],
          n = t == null ? void 0 : t.substring(0, t.indexOf(":"));
        if (n) return "arbitrary.." + n;
      }
    },
    nC = (e) => {
      const { theme: t, prefix: n } = e,
        r = { nextPart: new Map(), validators: [] };
      return (
        iC(Object.entries(e.classGroups), n).forEach(([o, s]) => {
          qc(s, r, o, t);
        }),
        r
      );
    },
    qc = (e, t, n, r) => {
      e.forEach((i) => {
        if (typeof i == "string") {
          const o = i === "" ? t : nm(t, i);
          o.classGroupId = n;
          return;
        }
        if (typeof i == "function") {
          if (rC(i)) {
            qc(i(r), t, n, r);
            return;
          }
          t.validators.push({ validator: i, classGroupId: n });
          return;
        }
        Object.entries(i).forEach(([o, s]) => {
          qc(s, nm(t, o), n, r);
        });
      });
    },
    nm = (e, t) => {
      let n = e;
      return (
        t.split(Ff).forEach((r) => {
          n.nextPart.has(r) ||
            n.nextPart.set(r, { nextPart: new Map(), validators: [] }),
            (n = n.nextPart.get(r));
        }),
        n
      );
    },
    rC = (e) => e.isThemeGetter,
    iC = (e, t) =>
      t
        ? e.map(([n, r]) => {
            const i = r.map((o) =>
              typeof o == "string"
                ? t + o
                : typeof o == "object"
                ? Object.fromEntries(
                    Object.entries(o).map(([s, a]) => [t + s, a])
                  )
                : o
            );
            return [n, i];
          })
        : e,
    oC = (e) => {
      if (e < 1) return { get: () => {}, set: () => {} };
      let t = 0,
        n = new Map(),
        r = new Map();
      const i = (o, s) => {
        n.set(o, s), t++, t > e && ((t = 0), (r = n), (n = new Map()));
      };
      return {
        get(o) {
          let s = n.get(o);
          if (s !== void 0) return s;
          if ((s = r.get(o)) !== void 0) return i(o, s), s;
        },
        set(o, s) {
          n.has(o) ? n.set(o, s) : i(o, s);
        },
      };
    },
    pw = "!",
    sC = (e) => {
      const { separator: t, experimentalParseClassName: n } = e,
        r = t.length === 1,
        i = t[0],
        o = t.length,
        s = (a) => {
          const l = [];
          let u = 0,
            c = 0,
            d;
          for (let v = 0; v < a.length; v++) {
            let p = a[v];
            if (u === 0) {
              if (p === i && (r || a.slice(v, v + o) === t)) {
                l.push(a.slice(c, v)), (c = v + o);
                continue;
              }
              if (p === "/") {
                d = v;
                continue;
              }
            }
            p === "[" ? u++ : p === "]" && u--;
          }
          const f = l.length === 0 ? a : a.substring(c),
            h = f.startsWith(pw),
            w = h ? f.substring(1) : f,
            g = d && d > c ? d - c : void 0;
          return {
            modifiers: l,
            hasImportantModifier: h,
            baseClassName: w,
            maybePostfixModifierPosition: g,
          };
        };
      return n ? (a) => n({ className: a, parseClassName: s }) : s;
    },
    aC = (e) => {
      if (e.length <= 1) return e;
      const t = [];
      let n = [];
      return (
        e.forEach((r) => {
          r[0] === "[" ? (t.push(...n.sort(), r), (n = [])) : n.push(r);
        }),
        t.push(...n.sort()),
        t
      );
    },
    lC = (e) => ({ cache: oC(e.cacheSize), parseClassName: sC(e), ...eC(e) }),
    uC = /\s+/,
    cC = (e, t) => {
      const {
          parseClassName: n,
          getClassGroupId: r,
          getConflictingClassGroupIds: i,
        } = t,
        o = [],
        s = e.trim().split(uC);
      let a = "";
      for (let l = s.length - 1; l >= 0; l -= 1) {
        const u = s[l],
          {
            modifiers: c,
            hasImportantModifier: d,
            baseClassName: f,
            maybePostfixModifierPosition: h,
          } = n(u);
        let w = !!h,
          g = r(w ? f.substring(0, h) : f);
        if (!g) {
          if (!w) {
            a = u + (a.length > 0 ? " " + a : a);
            continue;
          }
          if (((g = r(f)), !g)) {
            a = u + (a.length > 0 ? " " + a : a);
            continue;
          }
          w = !1;
        }
        const v = aC(c).join(":"),
          p = d ? v + pw : v,
          m = p + g;
        if (o.includes(m)) continue;
        o.push(m);
        const y = i(g, w);
        for (let S = 0; S < y.length; ++S) {
          const C = y[S];
          o.push(p + C);
        }
        a = u + (a.length > 0 ? " " + a : a);
      }
      return a;
    };
  function dC() {
    let e = 0,
      t,
      n,
      r = "";
    for (; e < arguments.length; )
      (t = arguments[e++]) && (n = mw(t)) && (r && (r += " "), (r += n));
    return r;
  }
  const mw = (e) => {
    if (typeof e == "string") return e;
    let t,
      n = "";
    for (let r = 0; r < e.length; r++)
      e[r] && (t = mw(e[r])) && (n && (n += " "), (n += t));
    return n;
  };
  function fC(e, ...t) {
    let n,
      r,
      i,
      o = s;
    function s(l) {
      const u = t.reduce((c, d) => d(c), e());
      return (n = lC(u)), (r = n.cache.get), (i = n.cache.set), (o = a), a(l);
    }
    function a(l) {
      const u = r(l);
      if (u) return u;
      const c = cC(l, n);
      return i(l, c), c;
    }
    return function () {
      return o(dC.apply(null, arguments));
    };
  }
  const pe = (e) => {
      const t = (n) => n[e] || [];
      return (t.isThemeGetter = !0), t;
    },
    gw = /^\[(?:([a-z-]+):)?(.+)\]$/i,
    hC = /^\d+\/\d+$/,
    pC = new Set(["px", "full", "screen"]),
    mC = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
    gC =
      /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
    yC = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/,
    vC = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
    wC =
      /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
    vn = (e) => ki(e) || pC.has(e) || hC.test(e),
    _n = (e) => eo(e, "length", kC),
    ki = (e) => !!e && !Number.isNaN(Number(e)),
    Mu = (e) => eo(e, "number", ki),
    yo = (e) => !!e && Number.isInteger(Number(e)),
    xC = (e) => e.endsWith("%") && ki(e.slice(0, -1)),
    ee = (e) => gw.test(e),
    Bn = (e) => mC.test(e),
    SC = new Set(["length", "size", "percentage"]),
    TC = (e) => eo(e, SC, yw),
    bC = (e) => eo(e, "position", yw),
    EC = new Set(["image", "url"]),
    CC = (e) => eo(e, EC, AC),
    PC = (e) => eo(e, "", RC),
    vo = () => !0,
    eo = (e, t, n) => {
      const r = gw.exec(e);
      return r
        ? r[1]
          ? typeof t == "string"
            ? r[1] === t
            : t.has(r[1])
          : n(r[2])
        : !1;
    },
    kC = (e) => gC.test(e) && !yC.test(e),
    yw = () => !1,
    RC = (e) => vC.test(e),
    AC = (e) => wC.test(e),
    MC = () => {
      const e = pe("colors"),
        t = pe("spacing"),
        n = pe("blur"),
        r = pe("brightness"),
        i = pe("borderColor"),
        o = pe("borderRadius"),
        s = pe("borderSpacing"),
        a = pe("borderWidth"),
        l = pe("contrast"),
        u = pe("grayscale"),
        c = pe("hueRotate"),
        d = pe("invert"),
        f = pe("gap"),
        h = pe("gradientColorStops"),
        w = pe("gradientColorStopPositions"),
        g = pe("inset"),
        v = pe("margin"),
        p = pe("opacity"),
        m = pe("padding"),
        y = pe("saturate"),
        S = pe("scale"),
        C = pe("sepia"),
        P = pe("skew"),
        k = pe("space"),
        R = pe("translate"),
        D = () => ["auto", "contain", "none"],
        L = () => ["auto", "hidden", "clip", "visible", "scroll"],
        K = () => ["auto", ee, t],
        z = () => [ee, t],
        J = () => ["", vn, _n],
        V = () => ["auto", ki, ee],
        G = () => [
          "bottom",
          "center",
          "left",
          "left-bottom",
          "left-top",
          "right",
          "right-bottom",
          "right-top",
          "top",
        ],
        Q = () => ["solid", "dashed", "dotted", "double", "none"],
        W = () => [
          "normal",
          "multiply",
          "screen",
          "overlay",
          "darken",
          "lighten",
          "color-dodge",
          "color-burn",
          "hard-light",
          "soft-light",
          "difference",
          "exclusion",
          "hue",
          "saturation",
          "color",
          "luminosity",
        ],
        A = () => [
          "start",
          "end",
          "center",
          "between",
          "around",
          "evenly",
          "stretch",
        ],
        N = () => ["", "0", ee],
        E = () => [
          "auto",
          "avoid",
          "all",
          "avoid-page",
          "page",
          "left",
          "right",
          "column",
        ],
        T = () => [ki, ee];
      return {
        cacheSize: 500,
        separator: ":",
        theme: {
          colors: [vo],
          spacing: [vn, _n],
          blur: ["none", "", Bn, ee],
          brightness: T(),
          borderColor: [e],
          borderRadius: ["none", "", "full", Bn, ee],
          borderSpacing: z(),
          borderWidth: J(),
          contrast: T(),
          grayscale: N(),
          hueRotate: T(),
          invert: N(),
          gap: z(),
          gradientColorStops: [e],
          gradientColorStopPositions: [xC, _n],
          inset: K(),
          margin: K(),
          opacity: T(),
          padding: z(),
          saturate: T(),
          scale: T(),
          sepia: N(),
          skew: T(),
          space: z(),
          translate: z(),
        },
        classGroups: {
          aspect: [{ aspect: ["auto", "square", "video", ee] }],
          container: ["container"],
          columns: [{ columns: [Bn] }],
          "break-after": [{ "break-after": E() }],
          "break-before": [{ "break-before": E() }],
          "break-inside": [
            { "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"] },
          ],
          "box-decoration": [{ "box-decoration": ["slice", "clone"] }],
          box: [{ box: ["border", "content"] }],
          display: [
            "block",
            "inline-block",
            "inline",
            "flex",
            "inline-flex",
            "table",
            "inline-table",
            "table-caption",
            "table-cell",
            "table-column",
            "table-column-group",
            "table-footer-group",
            "table-header-group",
            "table-row-group",
            "table-row",
            "flow-root",
            "grid",
            "inline-grid",
            "contents",
            "list-item",
            "hidden",
          ],
          float: [{ float: ["right", "left", "none", "start", "end"] }],
          clear: [{ clear: ["left", "right", "both", "none", "start", "end"] }],
          isolation: ["isolate", "isolation-auto"],
          "object-fit": [
            { object: ["contain", "cover", "fill", "none", "scale-down"] },
          ],
          "object-position": [{ object: [...G(), ee] }],
          overflow: [{ overflow: L() }],
          "overflow-x": [{ "overflow-x": L() }],
          "overflow-y": [{ "overflow-y": L() }],
          overscroll: [{ overscroll: D() }],
          "overscroll-x": [{ "overscroll-x": D() }],
          "overscroll-y": [{ "overscroll-y": D() }],
          position: ["static", "fixed", "absolute", "relative", "sticky"],
          inset: [{ inset: [g] }],
          "inset-x": [{ "inset-x": [g] }],
          "inset-y": [{ "inset-y": [g] }],
          start: [{ start: [g] }],
          end: [{ end: [g] }],
          top: [{ top: [g] }],
          right: [{ right: [g] }],
          bottom: [{ bottom: [g] }],
          left: [{ left: [g] }],
          visibility: ["visible", "invisible", "collapse"],
          z: [{ z: ["auto", yo, ee] }],
          basis: [{ basis: K() }],
          "flex-direction": [
            { flex: ["row", "row-reverse", "col", "col-reverse"] },
          ],
          "flex-wrap": [{ flex: ["wrap", "wrap-reverse", "nowrap"] }],
          flex: [{ flex: ["1", "auto", "initial", "none", ee] }],
          grow: [{ grow: N() }],
          shrink: [{ shrink: N() }],
          order: [{ order: ["first", "last", "none", yo, ee] }],
          "grid-cols": [{ "grid-cols": [vo] }],
          "col-start-end": [{ col: ["auto", { span: ["full", yo, ee] }, ee] }],
          "col-start": [{ "col-start": V() }],
          "col-end": [{ "col-end": V() }],
          "grid-rows": [{ "grid-rows": [vo] }],
          "row-start-end": [{ row: ["auto", { span: [yo, ee] }, ee] }],
          "row-start": [{ "row-start": V() }],
          "row-end": [{ "row-end": V() }],
          "grid-flow": [
            { "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"] },
          ],
          "auto-cols": [{ "auto-cols": ["auto", "min", "max", "fr", ee] }],
          "auto-rows": [{ "auto-rows": ["auto", "min", "max", "fr", ee] }],
          gap: [{ gap: [f] }],
          "gap-x": [{ "gap-x": [f] }],
          "gap-y": [{ "gap-y": [f] }],
          "justify-content": [{ justify: ["normal", ...A()] }],
          "justify-items": [
            { "justify-items": ["start", "end", "center", "stretch"] },
          ],
          "justify-self": [
            { "justify-self": ["auto", "start", "end", "center", "stretch"] },
          ],
          "align-content": [{ content: ["normal", ...A(), "baseline"] }],
          "align-items": [
            { items: ["start", "end", "center", "baseline", "stretch"] },
          ],
          "align-self": [
            { self: ["auto", "start", "end", "center", "stretch", "baseline"] },
          ],
          "place-content": [{ "place-content": [...A(), "baseline"] }],
          "place-items": [
            {
              "place-items": ["start", "end", "center", "baseline", "stretch"],
            },
          ],
          "place-self": [
            { "place-self": ["auto", "start", "end", "center", "stretch"] },
          ],
          p: [{ p: [m] }],
          px: [{ px: [m] }],
          py: [{ py: [m] }],
          ps: [{ ps: [m] }],
          pe: [{ pe: [m] }],
          pt: [{ pt: [m] }],
          pr: [{ pr: [m] }],
          pb: [{ pb: [m] }],
          pl: [{ pl: [m] }],
          m: [{ m: [v] }],
          mx: [{ mx: [v] }],
          my: [{ my: [v] }],
          ms: [{ ms: [v] }],
          me: [{ me: [v] }],
          mt: [{ mt: [v] }],
          mr: [{ mr: [v] }],
          mb: [{ mb: [v] }],
          ml: [{ ml: [v] }],
          "space-x": [{ "space-x": [k] }],
          "space-x-reverse": ["space-x-reverse"],
          "space-y": [{ "space-y": [k] }],
          "space-y-reverse": ["space-y-reverse"],
          w: [{ w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", ee, t] }],
          "min-w": [{ "min-w": [ee, t, "min", "max", "fit"] }],
          "max-w": [
            {
              "max-w": [
                ee,
                t,
                "none",
                "full",
                "min",
                "max",
                "fit",
                "prose",
                { screen: [Bn] },
                Bn,
              ],
            },
          ],
          h: [{ h: [ee, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"] }],
          "min-h": [
            { "min-h": [ee, t, "min", "max", "fit", "svh", "lvh", "dvh"] },
          ],
          "max-h": [
            { "max-h": [ee, t, "min", "max", "fit", "svh", "lvh", "dvh"] },
          ],
          size: [{ size: [ee, t, "auto", "min", "max", "fit"] }],
          "font-size": [{ text: ["base", Bn, _n] }],
          "font-smoothing": ["antialiased", "subpixel-antialiased"],
          "font-style": ["italic", "not-italic"],
          "font-weight": [
            {
              font: [
                "thin",
                "extralight",
                "light",
                "normal",
                "medium",
                "semibold",
                "bold",
                "extrabold",
                "black",
                Mu,
              ],
            },
          ],
          "font-family": [{ font: [vo] }],
          "fvn-normal": ["normal-nums"],
          "fvn-ordinal": ["ordinal"],
          "fvn-slashed-zero": ["slashed-zero"],
          "fvn-figure": ["lining-nums", "oldstyle-nums"],
          "fvn-spacing": ["proportional-nums", "tabular-nums"],
          "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
          tracking: [
            {
              tracking: [
                "tighter",
                "tight",
                "normal",
                "wide",
                "wider",
                "widest",
                ee,
              ],
            },
          ],
          "line-clamp": [{ "line-clamp": ["none", ki, Mu] }],
          leading: [
            {
              leading: [
                "none",
                "tight",
                "snug",
                "normal",
                "relaxed",
                "loose",
                vn,
                ee,
              ],
            },
          ],
          "list-image": [{ "list-image": ["none", ee] }],
          "list-style-type": [{ list: ["none", "disc", "decimal", ee] }],
          "list-style-position": [{ list: ["inside", "outside"] }],
          "placeholder-color": [{ placeholder: [e] }],
          "placeholder-opacity": [{ "placeholder-opacity": [p] }],
          "text-alignment": [
            { text: ["left", "center", "right", "justify", "start", "end"] },
          ],
          "text-color": [{ text: [e] }],
          "text-opacity": [{ "text-opacity": [p] }],
          "text-decoration": [
            "underline",
            "overline",
            "line-through",
            "no-underline",
          ],
          "text-decoration-style": [{ decoration: [...Q(), "wavy"] }],
          "text-decoration-thickness": [
            { decoration: ["auto", "from-font", vn, _n] },
          ],
          "underline-offset": [{ "underline-offset": ["auto", vn, ee] }],
          "text-decoration-color": [{ decoration: [e] }],
          "text-transform": [
            "uppercase",
            "lowercase",
            "capitalize",
            "normal-case",
          ],
          "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
          "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }],
          indent: [{ indent: z() }],
          "vertical-align": [
            {
              align: [
                "baseline",
                "top",
                "middle",
                "bottom",
                "text-top",
                "text-bottom",
                "sub",
                "super",
                ee,
              ],
            },
          ],
          whitespace: [
            {
              whitespace: [
                "normal",
                "nowrap",
                "pre",
                "pre-line",
                "pre-wrap",
                "break-spaces",
              ],
            },
          ],
          break: [{ break: ["normal", "words", "all", "keep"] }],
          hyphens: [{ hyphens: ["none", "manual", "auto"] }],
          content: [{ content: ["none", ee] }],
          "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }],
          "bg-clip": [{ "bg-clip": ["border", "padding", "content", "text"] }],
          "bg-opacity": [{ "bg-opacity": [p] }],
          "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }],
          "bg-position": [{ bg: [...G(), bC] }],
          "bg-repeat": [
            { bg: ["no-repeat", { repeat: ["", "x", "y", "round", "space"] }] },
          ],
          "bg-size": [{ bg: ["auto", "cover", "contain", TC] }],
          "bg-image": [
            {
              bg: [
                "none",
                { "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"] },
                CC,
              ],
            },
          ],
          "bg-color": [{ bg: [e] }],
          "gradient-from-pos": [{ from: [w] }],
          "gradient-via-pos": [{ via: [w] }],
          "gradient-to-pos": [{ to: [w] }],
          "gradient-from": [{ from: [h] }],
          "gradient-via": [{ via: [h] }],
          "gradient-to": [{ to: [h] }],
          rounded: [{ rounded: [o] }],
          "rounded-s": [{ "rounded-s": [o] }],
          "rounded-e": [{ "rounded-e": [o] }],
          "rounded-t": [{ "rounded-t": [o] }],
          "rounded-r": [{ "rounded-r": [o] }],
          "rounded-b": [{ "rounded-b": [o] }],
          "rounded-l": [{ "rounded-l": [o] }],
          "rounded-ss": [{ "rounded-ss": [o] }],
          "rounded-se": [{ "rounded-se": [o] }],
          "rounded-ee": [{ "rounded-ee": [o] }],
          "rounded-es": [{ "rounded-es": [o] }],
          "rounded-tl": [{ "rounded-tl": [o] }],
          "rounded-tr": [{ "rounded-tr": [o] }],
          "rounded-br": [{ "rounded-br": [o] }],
          "rounded-bl": [{ "rounded-bl": [o] }],
          "border-w": [{ border: [a] }],
          "border-w-x": [{ "border-x": [a] }],
          "border-w-y": [{ "border-y": [a] }],
          "border-w-s": [{ "border-s": [a] }],
          "border-w-e": [{ "border-e": [a] }],
          "border-w-t": [{ "border-t": [a] }],
          "border-w-r": [{ "border-r": [a] }],
          "border-w-b": [{ "border-b": [a] }],
          "border-w-l": [{ "border-l": [a] }],
          "border-opacity": [{ "border-opacity": [p] }],
          "border-style": [{ border: [...Q(), "hidden"] }],
          "divide-x": [{ "divide-x": [a] }],
          "divide-x-reverse": ["divide-x-reverse"],
          "divide-y": [{ "divide-y": [a] }],
          "divide-y-reverse": ["divide-y-reverse"],
          "divide-opacity": [{ "divide-opacity": [p] }],
          "divide-style": [{ divide: Q() }],
          "border-color": [{ border: [i] }],
          "border-color-x": [{ "border-x": [i] }],
          "border-color-y": [{ "border-y": [i] }],
          "border-color-s": [{ "border-s": [i] }],
          "border-color-e": [{ "border-e": [i] }],
          "border-color-t": [{ "border-t": [i] }],
          "border-color-r": [{ "border-r": [i] }],
          "border-color-b": [{ "border-b": [i] }],
          "border-color-l": [{ "border-l": [i] }],
          "divide-color": [{ divide: [i] }],
          "outline-style": [{ outline: ["", ...Q()] }],
          "outline-offset": [{ "outline-offset": [vn, ee] }],
          "outline-w": [{ outline: [vn, _n] }],
          "outline-color": [{ outline: [e] }],
          "ring-w": [{ ring: J() }],
          "ring-w-inset": ["ring-inset"],
          "ring-color": [{ ring: [e] }],
          "ring-opacity": [{ "ring-opacity": [p] }],
          "ring-offset-w": [{ "ring-offset": [vn, _n] }],
          "ring-offset-color": [{ "ring-offset": [e] }],
          shadow: [{ shadow: ["", "inner", "none", Bn, PC] }],
          "shadow-color": [{ shadow: [vo] }],
          opacity: [{ opacity: [p] }],
          "mix-blend": [
            { "mix-blend": [...W(), "plus-lighter", "plus-darker"] },
          ],
          "bg-blend": [{ "bg-blend": W() }],
          filter: [{ filter: ["", "none"] }],
          blur: [{ blur: [n] }],
          brightness: [{ brightness: [r] }],
          contrast: [{ contrast: [l] }],
          "drop-shadow": [{ "drop-shadow": ["", "none", Bn, ee] }],
          grayscale: [{ grayscale: [u] }],
          "hue-rotate": [{ "hue-rotate": [c] }],
          invert: [{ invert: [d] }],
          saturate: [{ saturate: [y] }],
          sepia: [{ sepia: [C] }],
          "backdrop-filter": [{ "backdrop-filter": ["", "none"] }],
          "backdrop-blur": [{ "backdrop-blur": [n] }],
          "backdrop-brightness": [{ "backdrop-brightness": [r] }],
          "backdrop-contrast": [{ "backdrop-contrast": [l] }],
          "backdrop-grayscale": [{ "backdrop-grayscale": [u] }],
          "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [c] }],
          "backdrop-invert": [{ "backdrop-invert": [d] }],
          "backdrop-opacity": [{ "backdrop-opacity": [p] }],
          "backdrop-saturate": [{ "backdrop-saturate": [y] }],
          "backdrop-sepia": [{ "backdrop-sepia": [C] }],
          "border-collapse": [{ border: ["collapse", "separate"] }],
          "border-spacing": [{ "border-spacing": [s] }],
          "border-spacing-x": [{ "border-spacing-x": [s] }],
          "border-spacing-y": [{ "border-spacing-y": [s] }],
          "table-layout": [{ table: ["auto", "fixed"] }],
          caption: [{ caption: ["top", "bottom"] }],
          transition: [
            {
              transition: [
                "none",
                "all",
                "",
                "colors",
                "opacity",
                "shadow",
                "transform",
                ee,
              ],
            },
          ],
          duration: [{ duration: T() }],
          ease: [{ ease: ["linear", "in", "out", "in-out", ee] }],
          delay: [{ delay: T() }],
          animate: [
            { animate: ["none", "spin", "ping", "pulse", "bounce", ee] },
          ],
          transform: [{ transform: ["", "gpu", "none"] }],
          scale: [{ scale: [S] }],
          "scale-x": [{ "scale-x": [S] }],
          "scale-y": [{ "scale-y": [S] }],
          rotate: [{ rotate: [yo, ee] }],
          "translate-x": [{ "translate-x": [R] }],
          "translate-y": [{ "translate-y": [R] }],
          "skew-x": [{ "skew-x": [P] }],
          "skew-y": [{ "skew-y": [P] }],
          "transform-origin": [
            {
              origin: [
                "center",
                "top",
                "top-right",
                "right",
                "bottom-right",
                "bottom",
                "bottom-left",
                "left",
                "top-left",
                ee,
              ],
            },
          ],
          accent: [{ accent: ["auto", e] }],
          appearance: [{ appearance: ["none", "auto"] }],
          cursor: [
            {
              cursor: [
                "auto",
                "default",
                "pointer",
                "wait",
                "text",
                "move",
                "help",
                "not-allowed",
                "none",
                "context-menu",
                "progress",
                "cell",
                "crosshair",
                "vertical-text",
                "alias",
                "copy",
                "no-drop",
                "grab",
                "grabbing",
                "all-scroll",
                "col-resize",
                "row-resize",
                "n-resize",
                "e-resize",
                "s-resize",
                "w-resize",
                "ne-resize",
                "nw-resize",
                "se-resize",
                "sw-resize",
                "ew-resize",
                "ns-resize",
                "nesw-resize",
                "nwse-resize",
                "zoom-in",
                "zoom-out",
                ee,
              ],
            },
          ],
          "caret-color": [{ caret: [e] }],
          "pointer-events": [{ "pointer-events": ["none", "auto"] }],
          resize: [{ resize: ["none", "y", "x", ""] }],
          "scroll-behavior": [{ scroll: ["auto", "smooth"] }],
          "scroll-m": [{ "scroll-m": z() }],
          "scroll-mx": [{ "scroll-mx": z() }],
          "scroll-my": [{ "scroll-my": z() }],
          "scroll-ms": [{ "scroll-ms": z() }],
          "scroll-me": [{ "scroll-me": z() }],
          "scroll-mt": [{ "scroll-mt": z() }],
          "scroll-mr": [{ "scroll-mr": z() }],
          "scroll-mb": [{ "scroll-mb": z() }],
          "scroll-ml": [{ "scroll-ml": z() }],
          "scroll-p": [{ "scroll-p": z() }],
          "scroll-px": [{ "scroll-px": z() }],
          "scroll-py": [{ "scroll-py": z() }],
          "scroll-ps": [{ "scroll-ps": z() }],
          "scroll-pe": [{ "scroll-pe": z() }],
          "scroll-pt": [{ "scroll-pt": z() }],
          "scroll-pr": [{ "scroll-pr": z() }],
          "scroll-pb": [{ "scroll-pb": z() }],
          "scroll-pl": [{ "scroll-pl": z() }],
          "snap-align": [{ snap: ["start", "end", "center", "align-none"] }],
          "snap-stop": [{ snap: ["normal", "always"] }],
          "snap-type": [{ snap: ["none", "x", "y", "both"] }],
          "snap-strictness": [{ snap: ["mandatory", "proximity"] }],
          touch: [{ touch: ["auto", "none", "manipulation"] }],
          "touch-x": [{ "touch-pan": ["x", "left", "right"] }],
          "touch-y": [{ "touch-pan": ["y", "up", "down"] }],
          "touch-pz": ["touch-pinch-zoom"],
          select: [{ select: ["none", "text", "all", "auto"] }],
          "will-change": [
            { "will-change": ["auto", "scroll", "contents", "transform", ee] },
          ],
          fill: [{ fill: [e, "none"] }],
          "stroke-w": [{ stroke: [vn, _n, Mu] }],
          stroke: [{ stroke: [e, "none"] }],
          sr: ["sr-only", "not-sr-only"],
          "forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }],
        },
        conflictingClassGroups: {
          overflow: ["overflow-x", "overflow-y"],
          overscroll: ["overscroll-x", "overscroll-y"],
          inset: [
            "inset-x",
            "inset-y",
            "start",
            "end",
            "top",
            "right",
            "bottom",
            "left",
          ],
          "inset-x": ["right", "left"],
          "inset-y": ["top", "bottom"],
          flex: ["basis", "grow", "shrink"],
          gap: ["gap-x", "gap-y"],
          p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
          px: ["pr", "pl"],
          py: ["pt", "pb"],
          m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
          mx: ["mr", "ml"],
          my: ["mt", "mb"],
          size: ["w", "h"],
          "font-size": ["leading"],
          "fvn-normal": [
            "fvn-ordinal",
            "fvn-slashed-zero",
            "fvn-figure",
            "fvn-spacing",
            "fvn-fraction",
          ],
          "fvn-ordinal": ["fvn-normal"],
          "fvn-slashed-zero": ["fvn-normal"],
          "fvn-figure": ["fvn-normal"],
          "fvn-spacing": ["fvn-normal"],
          "fvn-fraction": ["fvn-normal"],
          "line-clamp": ["display", "overflow"],
          rounded: [
            "rounded-s",
            "rounded-e",
            "rounded-t",
            "rounded-r",
            "rounded-b",
            "rounded-l",
            "rounded-ss",
            "rounded-se",
            "rounded-ee",
            "rounded-es",
            "rounded-tl",
            "rounded-tr",
            "rounded-br",
            "rounded-bl",
          ],
          "rounded-s": ["rounded-ss", "rounded-es"],
          "rounded-e": ["rounded-se", "rounded-ee"],
          "rounded-t": ["rounded-tl", "rounded-tr"],
          "rounded-r": ["rounded-tr", "rounded-br"],
          "rounded-b": ["rounded-br", "rounded-bl"],
          "rounded-l": ["rounded-tl", "rounded-bl"],
          "border-spacing": ["border-spacing-x", "border-spacing-y"],
          "border-w": [
            "border-w-s",
            "border-w-e",
            "border-w-t",
            "border-w-r",
            "border-w-b",
            "border-w-l",
          ],
          "border-w-x": ["border-w-r", "border-w-l"],
          "border-w-y": ["border-w-t", "border-w-b"],
          "border-color": [
            "border-color-s",
            "border-color-e",
            "border-color-t",
            "border-color-r",
            "border-color-b",
            "border-color-l",
          ],
          "border-color-x": ["border-color-r", "border-color-l"],
          "border-color-y": ["border-color-t", "border-color-b"],
          "scroll-m": [
            "scroll-mx",
            "scroll-my",
            "scroll-ms",
            "scroll-me",
            "scroll-mt",
            "scroll-mr",
            "scroll-mb",
            "scroll-ml",
          ],
          "scroll-mx": ["scroll-mr", "scroll-ml"],
          "scroll-my": ["scroll-mt", "scroll-mb"],
          "scroll-p": [
            "scroll-px",
            "scroll-py",
            "scroll-ps",
            "scroll-pe",
            "scroll-pt",
            "scroll-pr",
            "scroll-pb",
            "scroll-pl",
          ],
          "scroll-px": ["scroll-pr", "scroll-pl"],
          "scroll-py": ["scroll-pt", "scroll-pb"],
          touch: ["touch-x", "touch-y", "touch-pz"],
          "touch-x": ["touch"],
          "touch-y": ["touch"],
          "touch-pz": ["touch"],
        },
        conflictingClassGroupModifiers: { "font-size": ["leading"] },
      };
    },
    NC = fC(MC);
  function Zr(...e) {
    return NC(dw(e));
  }
  const OC = YE,
    vw = x.forwardRef(({ className: e, ...t }, n) =>
      b.jsx(iw, {
        ref: n,
        className: Zr(
          "fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]",
          e
        ),
        ...t,
      })
    );
  vw.displayName = iw.displayName;
  const LC = QE(
      "group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full",
      {
        variants: {
          variant: {
            default: "border bg-background text-foreground",
            destructive:
              "destructive group border-destructive bg-destructive text-destructive-foreground",
          },
        },
        defaultVariants: { variant: "default" },
      }
    ),
    ww = x.forwardRef(({ className: e, variant: t, ...n }, r) =>
      b.jsx(ow, { ref: r, className: Zr(LC({ variant: t }), e), ...n })
    );
  ww.displayName = ow.displayName;
  const DC = x.forwardRef(({ className: e, ...t }, n) =>
    b.jsx(lw, {
      ref: n,
      className: Zr(
        "inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors group-[.destructive]:border-muted/40 hover:bg-secondary group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 group-[.destructive]:focus:ring-destructive disabled:pointer-events-none disabled:opacity-50",
        e
      ),
      ...t,
    })
  );
  DC.displayName = lw.displayName;
  const xw = x.forwardRef(({ className: e, ...t }, n) =>
    b.jsx(uw, {
      ref: n,
      className: Zr(
        "absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity group-hover:opacity-100 group-[.destructive]:text-red-300 hover:text-foreground group-[.destructive]:hover:text-red-50 focus:opacity-100 focus:outline-none focus:ring-2 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600",
        e
      ),
      "toast-close": "",
      ...t,
      children: b.jsx(JE, { className: "h-4 w-4" }),
    })
  );
  xw.displayName = uw.displayName;
  const Sw = x.forwardRef(({ className: e, ...t }, n) =>
    b.jsx(sw, { ref: n, className: Zr("text-sm font-semibold", e), ...t })
  );
  Sw.displayName = sw.displayName;
  const Tw = x.forwardRef(({ className: e, ...t }, n) =>
    b.jsx(aw, { ref: n, className: Zr("text-sm opacity-90", e), ...t })
  );
  Tw.displayName = aw.displayName;
  function IC() {
    const { toasts: e } = tE();
    return b.jsxs(OC, {
      children: [
        e.map(function ({ id: t, title: n, description: r, action: i, ...o }) {
          return b.jsxs(
            ww,
            {
              ...o,
              children: [
                b.jsxs("div", {
                  className: "grid gap-1",
                  children: [
                    n && b.jsx(Sw, { children: n }),
                    r && b.jsx(Tw, { children: r }),
                  ],
                }),
                i,
                b.jsx(xw, {}),
              ],
            },
            t
          );
        }),
        b.jsx(vw, {}),
      ],
    });
  }
  var rm = ["light", "dark"],
    jC = "(prefers-color-scheme: dark)",
    FC = x.createContext(void 0),
    VC = { setTheme: (e) => {}, themes: [] },
    _C = () => {
      var e;
      return (e = x.useContext(FC)) != null ? e : VC;
    };
  x.memo(
    ({
      forcedTheme: e,
      storageKey: t,
      attribute: n,
      enableSystem: r,
      enableColorScheme: i,
      defaultTheme: o,
      value: s,
      attrs: a,
      nonce: l,
    }) => {
      let u = o === "system",
        c =
          n === "class"
            ? `var d=document.documentElement,c=d.classList;${`c.remove(${a
                .map((w) => `'${w}'`)
                .join(",")})`};`
            : `var d=document.documentElement,n='${n}',s='setAttribute';`,
        d = i
          ? rm.includes(o) && o
            ? `if(e==='light'||e==='dark'||!e)d.style.colorScheme=e||'${o}'`
            : "if(e==='light'||e==='dark')d.style.colorScheme=e"
          : "",
        f = (w, g = !1, v = !0) => {
          let p = s ? s[w] : w,
            m = g ? w + "|| ''" : `'${p}'`,
            y = "";
          return (
            i &&
              v &&
              !g &&
              rm.includes(w) &&
              (y += `d.style.colorScheme = '${w}';`),
            n === "class"
              ? g || p
                ? (y += `c.add(${m})`)
                : (y += "null")
              : p && (y += `d[s](n,${m})`),
            y
          );
        },
        h = e
          ? `!function(){${c}${f(e)}}()`
          : r
          ? `!function(){try{${c}var e=localStorage.getItem('${t}');if('system'===e||(!e&&${u})){var t='${jC}',m=window.matchMedia(t);if(m.media!==t||m.matches){${f(
              "dark"
            )}}else{${f("light")}}}else if(e){${
              s ? `var x=${JSON.stringify(s)};` : ""
            }${f(s ? "x[e]" : "e", !0)}}${
              u ? "" : "else{" + f(o, !1, !1) + "}"
            }${d}}catch(e){}}()`
          : `!function(){try{${c}var e=localStorage.getItem('${t}');if(e){${
              s ? `var x=${JSON.stringify(s)};` : ""
            }${f(s ? "x[e]" : "e", !0)}}else{${f(
              o,
              !1,
              !1
            )};}${d}}catch(t){}}();`;
      return x.createElement("script", {
        nonce: l,
        dangerouslySetInnerHTML: { __html: h },
      });
    }
  );
  var BC = (e) => {
      switch (e) {
        case "success":
          return UC;
        case "info":
          return HC;
        case "warning":
          return WC;
        case "error":
          return KC;
        default:
          return null;
      }
    },
    zC = Array(12).fill(0),
    $C = ({ visible: e, className: t }) =>
      j.createElement(
        "div",
        {
          className: ["sonner-loading-wrapper", t].filter(Boolean).join(" "),
          "data-visible": e,
        },
        j.createElement(
          "div",
          { className: "sonner-spinner" },
          zC.map((n, r) =>
            j.createElement("div", {
              className: "sonner-loading-bar",
              key: `spinner-bar-${r}`,
            })
          )
        )
      ),
    UC = j.createElement(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        height: "20",
        width: "20",
      },
      j.createElement("path", {
        fillRule: "evenodd",
        d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
        clipRule: "evenodd",
      })
    ),
    WC = j.createElement(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 24 24",
        fill: "currentColor",
        height: "20",
        width: "20",
      },
      j.createElement("path", {
        fillRule: "evenodd",
        d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
        clipRule: "evenodd",
      })
    ),
    HC = j.createElement(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        height: "20",
        width: "20",
      },
      j.createElement("path", {
        fillRule: "evenodd",
        d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
        clipRule: "evenodd",
      })
    ),
    KC = j.createElement(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "0 0 20 20",
        fill: "currentColor",
        height: "20",
        width: "20",
      },
      j.createElement("path", {
        fillRule: "evenodd",
        d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
        clipRule: "evenodd",
      })
    ),
    YC = j.createElement(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        width: "12",
        height: "12",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      },
      j.createElement("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
      j.createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
    ),
    QC = () => {
      let [e, t] = j.useState(document.hidden);
      return (
        j.useEffect(() => {
          let n = () => {
            t(document.hidden);
          };
          return (
            document.addEventListener("visibilitychange", n),
            () => window.removeEventListener("visibilitychange", n)
          );
        }, []),
        e
      );
    },
    Zc = 1,
    GC = class {
      constructor() {
        (this.subscribe = (e) => (
          this.subscribers.push(e),
          () => {
            let t = this.subscribers.indexOf(e);
            this.subscribers.splice(t, 1);
          }
        )),
          (this.publish = (e) => {
            this.subscribers.forEach((t) => t(e));
          }),
          (this.addToast = (e) => {
            this.publish(e), (this.toasts = [...this.toasts, e]);
          }),
          (this.create = (e) => {
            var t;
            let { message: n, ...r } = e,
              i =
                typeof (e == null ? void 0 : e.id) == "number" ||
                ((t = e.id) == null ? void 0 : t.length) > 0
                  ? e.id
                  : Zc++,
              o = this.toasts.find((a) => a.id === i),
              s = e.dismissible === void 0 ? !0 : e.dismissible;
            return (
              this.dismissedToasts.has(i) && this.dismissedToasts.delete(i),
              o
                ? (this.toasts = this.toasts.map((a) =>
                    a.id === i
                      ? (this.publish({ ...a, ...e, id: i, title: n }),
                        { ...a, ...e, id: i, dismissible: s, title: n })
                      : a
                  ))
                : this.addToast({ title: n, ...r, dismissible: s, id: i }),
              i
            );
          }),
          (this.dismiss = (e) => (
            this.dismissedToasts.add(e),
            e ||
              this.toasts.forEach((t) => {
                this.subscribers.forEach((n) => n({ id: t.id, dismiss: !0 }));
              }),
            this.subscribers.forEach((t) => t({ id: e, dismiss: !0 })),
            e
          )),
          (this.message = (e, t) => this.create({ ...t, message: e })),
          (this.error = (e, t) =>
            this.create({ ...t, message: e, type: "error" })),
          (this.success = (e, t) =>
            this.create({ ...t, type: "success", message: e })),
          (this.info = (e, t) =>
            this.create({ ...t, type: "info", message: e })),
          (this.warning = (e, t) =>
            this.create({ ...t, type: "warning", message: e })),
          (this.loading = (e, t) =>
            this.create({ ...t, type: "loading", message: e })),
          (this.promise = (e, t) => {
            if (!t) return;
            let n;
            t.loading !== void 0 &&
              (n = this.create({
                ...t,
                promise: e,
                type: "loading",
                message: t.loading,
                description:
                  typeof t.description != "function" ? t.description : void 0,
              }));
            let r = e instanceof Promise ? e : e(),
              i = n !== void 0,
              o,
              s = r
                .then(async (l) => {
                  if (((o = ["resolve", l]), j.isValidElement(l)))
                    (i = !1),
                      this.create({ id: n, type: "default", message: l });
                  else if (qC(l) && !l.ok) {
                    i = !1;
                    let u =
                        typeof t.error == "function"
                          ? await t.error(`HTTP error! status: ${l.status}`)
                          : t.error,
                      c =
                        typeof t.description == "function"
                          ? await t.description(
                              `HTTP error! status: ${l.status}`
                            )
                          : t.description;
                    this.create({
                      id: n,
                      type: "error",
                      message: u,
                      description: c,
                    });
                  } else if (t.success !== void 0) {
                    i = !1;
                    let u =
                        typeof t.success == "function"
                          ? await t.success(l)
                          : t.success,
                      c =
                        typeof t.description == "function"
                          ? await t.description(l)
                          : t.description;
                    this.create({
                      id: n,
                      type: "success",
                      message: u,
                      description: c,
                    });
                  }
                })
                .catch(async (l) => {
                  if (((o = ["reject", l]), t.error !== void 0)) {
                    i = !1;
                    let u =
                        typeof t.error == "function"
                          ? await t.error(l)
                          : t.error,
                      c =
                        typeof t.description == "function"
                          ? await t.description(l)
                          : t.description;
                    this.create({
                      id: n,
                      type: "error",
                      message: u,
                      description: c,
                    });
                  }
                })
                .finally(() => {
                  var l;
                  i && (this.dismiss(n), (n = void 0)),
                    (l = t.finally) == null || l.call(t);
                }),
              a = () =>
                new Promise((l, u) =>
                  s.then(() => (o[0] === "reject" ? u(o[1]) : l(o[1]))).catch(u)
                );
            return typeof n != "string" && typeof n != "number"
              ? { unwrap: a }
              : Object.assign(n, { unwrap: a });
          }),
          (this.custom = (e, t) => {
            let n = (t == null ? void 0 : t.id) || Zc++;
            return this.create({ jsx: e(n), id: n, ...t }), n;
          }),
          (this.getActiveToasts = () =>
            this.toasts.filter((e) => !this.dismissedToasts.has(e.id))),
          (this.subscribers = []),
          (this.toasts = []),
          (this.dismissedToasts = new Set());
      }
    },
    at = new GC(),
    XC = (e, t) => {
      let n = (t == null ? void 0 : t.id) || Zc++;
      return at.addToast({ title: e, ...t, id: n }), n;
    },
    qC = (e) =>
      e &&
      typeof e == "object" &&
      "ok" in e &&
      typeof e.ok == "boolean" &&
      "status" in e &&
      typeof e.status == "number",
    ZC = XC,
    JC = () => at.toasts,
    eP = () => at.getActiveToasts();
  Object.assign(
    ZC,
    {
      success: at.success,
      info: at.info,
      warning: at.warning,
      error: at.error,
      custom: at.custom,
      message: at.message,
      promise: at.promise,
      dismiss: at.dismiss,
      loading: at.loading,
    },
    { getHistory: JC, getToasts: eP }
  );
  function tP(e, { insertAt: t } = {}) {
    if (typeof document > "u") return;
    let n = document.head || document.getElementsByTagName("head")[0],
      r = document.createElement("style");
    (r.type = "text/css"),
      t === "top" && n.firstChild
        ? n.insertBefore(r, n.firstChild)
        : n.appendChild(r),
      r.styleSheet
        ? (r.styleSheet.cssText = e)
        : r.appendChild(document.createTextNode(e));
  }
  tP(`:where(html[dir="ltr"]),:where([data-sonner-toaster][dir="ltr"]){--toast-icon-margin-start: -3px;--toast-icon-margin-end: 4px;--toast-svg-margin-start: -1px;--toast-svg-margin-end: 0px;--toast-button-margin-start: auto;--toast-button-margin-end: 0;--toast-close-button-start: 0;--toast-close-button-end: unset;--toast-close-button-transform: translate(-35%, -35%)}:where(html[dir="rtl"]),:where([data-sonner-toaster][dir="rtl"]){--toast-icon-margin-start: 4px;--toast-icon-margin-end: -3px;--toast-svg-margin-start: 0px;--toast-svg-margin-end: -1px;--toast-button-margin-start: 0;--toast-button-margin-end: auto;--toast-close-button-start: unset;--toast-close-button-end: 0;--toast-close-button-transform: translate(35%, -35%)}:where([data-sonner-toaster]){position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1: hsl(0, 0%, 99%);--gray2: hsl(0, 0%, 97.3%);--gray3: hsl(0, 0%, 95.1%);--gray4: hsl(0, 0%, 93%);--gray5: hsl(0, 0%, 90.9%);--gray6: hsl(0, 0%, 88.7%);--gray7: hsl(0, 0%, 85.8%);--gray8: hsl(0, 0%, 78%);--gray9: hsl(0, 0%, 56.1%);--gray10: hsl(0, 0%, 52.3%);--gray11: hsl(0, 0%, 43.5%);--gray12: hsl(0, 0%, 9%);--border-radius: 8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:none;z-index:999999999;transition:transform .4s ease}:where([data-sonner-toaster][data-lifted="true"]){transform:translateY(-10px)}@media (hover: none) and (pointer: coarse){:where([data-sonner-toaster][data-lifted="true"]){transform:none}}:where([data-sonner-toaster][data-x-position="right"]){right:var(--offset-right)}:where([data-sonner-toaster][data-x-position="left"]){left:var(--offset-left)}:where([data-sonner-toaster][data-x-position="center"]){left:50%;transform:translate(-50%)}:where([data-sonner-toaster][data-y-position="top"]){top:var(--offset-top)}:where([data-sonner-toaster][data-y-position="bottom"]){bottom:var(--offset-bottom)}:where([data-sonner-toast]){--y: translateY(100%);--lift-amount: calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);filter:blur(0);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:none;overflow-wrap:anywhere}:where([data-sonner-toast][data-styled="true"]){padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px #0000001a;width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}:where([data-sonner-toast]:focus-visible){box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast][data-y-position="top"]){top:0;--y: translateY(-100%);--lift: 1;--lift-amount: calc(1 * var(--gap))}:where([data-sonner-toast][data-y-position="bottom"]){bottom:0;--y: translateY(100%);--lift: -1;--lift-amount: calc(var(--lift) * var(--gap))}:where([data-sonner-toast]) :where([data-description]){font-weight:400;line-height:1.4;color:inherit}:where([data-sonner-toast]) :where([data-title]){font-weight:500;line-height:1.5;color:inherit}:where([data-sonner-toast]) :where([data-icon]){display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}:where([data-sonner-toast][data-promise="true"]) :where([data-icon])>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}:where([data-sonner-toast]) :where([data-icon])>*{flex-shrink:0}:where([data-sonner-toast]) :where([data-icon]) svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}:where([data-sonner-toast]) :where([data-content]){display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;cursor:pointer;outline:none;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}:where([data-sonner-toast]) :where([data-button]):focus-visible{box-shadow:0 0 0 2px #0006}:where([data-sonner-toast]) :where([data-button]):first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}:where([data-sonner-toast]) :where([data-cancel]){color:var(--normal-text);background:rgba(0,0,0,.08)}:where([data-sonner-toast][data-theme="dark"]) :where([data-cancel]){background:rgba(255,255,255,.3)}:where([data-sonner-toast]) :where([data-close-button]){position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast] [data-close-button]{background:var(--gray1)}:where([data-sonner-toast]) :where([data-close-button]):focus-visible{box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast]) :where([data-disabled="true"]){cursor:not-allowed}:where([data-sonner-toast]):hover :where([data-close-button]):hover{background:var(--gray2);border-color:var(--gray5)}:where([data-sonner-toast][data-swiping="true"]):before{content:"";position:absolute;left:-50%;right:-50%;height:100%;z-index:-1}:where([data-sonner-toast][data-y-position="top"][data-swiping="true"]):before{bottom:50%;transform:scaleY(3) translateY(50%)}:where([data-sonner-toast][data-y-position="bottom"][data-swiping="true"]):before{top:50%;transform:scaleY(3) translateY(-50%)}:where([data-sonner-toast][data-swiping="false"][data-removed="true"]):before{content:"";position:absolute;inset:0;transform:scaleY(2)}:where([data-sonner-toast]):after{content:"";position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}:where([data-sonner-toast][data-mounted="true"]){--y: translateY(0);opacity:1}:where([data-sonner-toast][data-expanded="false"][data-front="false"]){--scale: var(--toasts-before) * .05 + 1;--y: translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}:where([data-sonner-toast])>*{transition:opacity .4s}:where([data-sonner-toast][data-expanded="false"][data-front="false"][data-styled="true"])>*{opacity:0}:where([data-sonner-toast][data-visible="false"]){opacity:0;pointer-events:none}:where([data-sonner-toast][data-mounted="true"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}:where([data-sonner-toast][data-removed="true"][data-front="true"][data-swipe-out="false"]){--y: translateY(calc(var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="false"]){--y: translateY(40%);opacity:0;transition:transform .5s,opacity .2s}:where([data-sonner-toast][data-removed="true"][data-front="false"]):before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y, 0px)) translate(var(--swipe-amount-x, 0px));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width: 600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-theme=light]{--normal-bg: #fff;--normal-border: var(--gray4);--normal-text: var(--gray12);--success-bg: hsl(143, 85%, 96%);--success-border: hsl(145, 92%, 91%);--success-text: hsl(140, 100%, 27%);--info-bg: hsl(208, 100%, 97%);--info-border: hsl(221, 91%, 91%);--info-text: hsl(210, 92%, 45%);--warning-bg: hsl(49, 100%, 97%);--warning-border: hsl(49, 91%, 91%);--warning-text: hsl(31, 92%, 45%);--error-bg: hsl(359, 100%, 97%);--error-border: hsl(359, 100%, 94%);--error-text: hsl(360, 100%, 45%)}[data-sonner-toaster][data-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg: #fff;--normal-border: var(--gray3);--normal-text: var(--gray12)}[data-sonner-toaster][data-theme=dark]{--normal-bg: #000;--normal-bg-hover: hsl(0, 0%, 12%);--normal-border: hsl(0, 0%, 20%);--normal-border-hover: hsl(0, 0%, 25%);--normal-text: var(--gray1);--success-bg: hsl(150, 100%, 6%);--success-border: hsl(147, 100%, 12%);--success-text: hsl(150, 86%, 65%);--info-bg: hsl(215, 100%, 6%);--info-border: hsl(223, 100%, 12%);--info-text: hsl(216, 87%, 65%);--warning-bg: hsl(64, 100%, 6%);--warning-border: hsl(60, 100%, 12%);--warning-text: hsl(46, 87%, 65%);--error-bg: hsl(358, 76%, 10%);--error-border: hsl(357, 89%, 16%);--error-text: hsl(358, 100%, 81%)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success],[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info],[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning],[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error],[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size: 16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:nth-child(1){animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}to{opacity:.15}}@media (prefers-reduced-motion){[data-sonner-toast],[data-sonner-toast]>*,.sonner-loading-bar{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}
`);
  function ea(e) {
    return e.label !== void 0;
  }
  var nP = 3,
    rP = "32px",
    iP = "16px",
    im = 4e3,
    oP = 356,
    sP = 14,
    aP = 20,
    lP = 200;
  function Vt(...e) {
    return e.filter(Boolean).join(" ");
  }
  function uP(e) {
    let [t, n] = e.split("-"),
      r = [];
    return t && r.push(t), n && r.push(n), r;
  }
  var cP = (e) => {
    var t, n, r, i, o, s, a, l, u, c, d;
    let {
        invert: f,
        toast: h,
        unstyled: w,
        interacting: g,
        setHeights: v,
        visibleToasts: p,
        heights: m,
        index: y,
        toasts: S,
        expanded: C,
        removeToast: P,
        defaultRichColors: k,
        closeButton: R,
        style: D,
        cancelButtonStyle: L,
        actionButtonStyle: K,
        className: z = "",
        descriptionClassName: J = "",
        duration: V,
        position: G,
        gap: Q,
        loadingIcon: W,
        expandByDefault: A,
        classNames: N,
        icons: E,
        closeButtonAriaLabel: T = "Close toast",
        pauseWhenPageIsHidden: O,
      } = e,
      [F, B] = j.useState(null),
      [H, Y] = j.useState(null),
      [_, X] = j.useState(!1),
      [re, le] = j.useState(!1),
      [ie, ue] = j.useState(!1),
      [fe, te] = j.useState(!1),
      [De, ze] = j.useState(!1),
      [Ge, Xe] = j.useState(0),
      [st, gt] = j.useState(0),
      br = j.useRef(h.duration || V || im),
      Ms = j.useRef(null),
      yn = j.useRef(null),
      Ns = y === 0,
      ql = y + 1 <= p,
      qe = h.type,
      Dn = h.dismissible !== !1,
      Zl = h.className || "",
      Os = h.descriptionClassName || "",
      Er = j.useMemo(
        () => m.findIndex((q) => q.toastId === h.id) || 0,
        [m, h.id]
      ),
      so = j.useMemo(() => {
        var q;
        return (q = h.closeButton) != null ? q : R;
      }, [h.closeButton, R]),
      Ls = j.useMemo(() => h.duration || V || im, [h.duration, V]),
      ao = j.useRef(0),
      Jr = j.useRef(0),
      Ih = j.useRef(0),
      ei = j.useRef(null),
      [wS, xS] = G.split("-"),
      jh = j.useMemo(
        () => m.reduce((q, de, ye) => (ye >= Er ? q : q + de.height), 0),
        [m, Er]
      ),
      Fh = QC(),
      SS = h.invert || f,
      Jl = qe === "loading";
    (Jr.current = j.useMemo(() => Er * Q + jh, [Er, jh])),
      j.useEffect(() => {
        br.current = Ls;
      }, [Ls]),
      j.useEffect(() => {
        X(!0);
      }, []),
      j.useEffect(() => {
        let q = yn.current;
        if (q) {
          let de = q.getBoundingClientRect().height;
          return (
            gt(de),
            v((ye) => [
              { toastId: h.id, height: de, position: h.position },
              ...ye,
            ]),
            () => v((ye) => ye.filter((Dt) => Dt.toastId !== h.id))
          );
        }
      }, [v, h.id]),
      j.useLayoutEffect(() => {
        if (!_) return;
        let q = yn.current,
          de = q.style.height;
        q.style.height = "auto";
        let ye = q.getBoundingClientRect().height;
        (q.style.height = de),
          gt(ye),
          v((Dt) =>
            Dt.find((It) => It.toastId === h.id)
              ? Dt.map((It) =>
                  It.toastId === h.id ? { ...It, height: ye } : It
                )
              : [{ toastId: h.id, height: ye, position: h.position }, ...Dt]
          );
      }, [_, h.title, h.description, v, h.id]);
    let In = j.useCallback(() => {
      le(!0),
        Xe(Jr.current),
        v((q) => q.filter((de) => de.toastId !== h.id)),
        setTimeout(() => {
          P(h);
        }, lP);
    }, [h, P, v, Jr]);
    j.useEffect(() => {
      if (
        (h.promise && qe === "loading") ||
        h.duration === 1 / 0 ||
        h.type === "loading"
      )
        return;
      let q;
      return (
        C || g || (O && Fh)
          ? (() => {
              if (Ih.current < ao.current) {
                let de = new Date().getTime() - ao.current;
                br.current = br.current - de;
              }
              Ih.current = new Date().getTime();
            })()
          : br.current !== 1 / 0 &&
            ((ao.current = new Date().getTime()),
            (q = setTimeout(() => {
              var de;
              (de = h.onAutoClose) == null || de.call(h, h), In();
            }, br.current))),
        () => clearTimeout(q)
      );
    }, [C, g, h, qe, O, Fh, In]),
      j.useEffect(() => {
        h.delete && In();
      }, [In, h.delete]);
    function TS() {
      var q, de, ye;
      return E != null && E.loading
        ? j.createElement(
            "div",
            {
              className: Vt(
                N == null ? void 0 : N.loader,
                (q = h == null ? void 0 : h.classNames) == null
                  ? void 0
                  : q.loader,
                "sonner-loader"
              ),
              "data-visible": qe === "loading",
            },
            E.loading
          )
        : W
        ? j.createElement(
            "div",
            {
              className: Vt(
                N == null ? void 0 : N.loader,
                (de = h == null ? void 0 : h.classNames) == null
                  ? void 0
                  : de.loader,
                "sonner-loader"
              ),
              "data-visible": qe === "loading",
            },
            W
          )
        : j.createElement($C, {
            className: Vt(
              N == null ? void 0 : N.loader,
              (ye = h == null ? void 0 : h.classNames) == null
                ? void 0
                : ye.loader
            ),
            visible: qe === "loading",
          });
    }
    return j.createElement(
      "li",
      {
        tabIndex: 0,
        ref: yn,
        className: Vt(
          z,
          Zl,
          N == null ? void 0 : N.toast,
          (t = h == null ? void 0 : h.classNames) == null ? void 0 : t.toast,
          N == null ? void 0 : N.default,
          N == null ? void 0 : N[qe],
          (n = h == null ? void 0 : h.classNames) == null ? void 0 : n[qe]
        ),
        "data-sonner-toast": "",
        "data-rich-colors": (r = h.richColors) != null ? r : k,
        "data-styled": !(h.jsx || h.unstyled || w),
        "data-mounted": _,
        "data-promise": !!h.promise,
        "data-swiped": De,
        "data-removed": re,
        "data-visible": ql,
        "data-y-position": wS,
        "data-x-position": xS,
        "data-index": y,
        "data-front": Ns,
        "data-swiping": ie,
        "data-dismissible": Dn,
        "data-type": qe,
        "data-invert": SS,
        "data-swipe-out": fe,
        "data-swipe-direction": H,
        "data-expanded": !!(C || (A && _)),
        style: {
          "--index": y,
          "--toasts-before": y,
          "--z-index": S.length - y,
          "--offset": `${re ? Ge : Jr.current}px`,
          "--initial-height": A ? "auto" : `${st}px`,
          ...D,
          ...h.style,
        },
        onDragEnd: () => {
          ue(!1), B(null), (ei.current = null);
        },
        onPointerDown: (q) => {
          Jl ||
            !Dn ||
            ((Ms.current = new Date()),
            Xe(Jr.current),
            q.target.setPointerCapture(q.pointerId),
            q.target.tagName !== "BUTTON" &&
              (ue(!0), (ei.current = { x: q.clientX, y: q.clientY })));
        },
        onPointerUp: () => {
          var q, de, ye, Dt;
          if (fe || !Dn) return;
          ei.current = null;
          let It = Number(
              ((q = yn.current) == null
                ? void 0
                : q.style
                    .getPropertyValue("--swipe-amount-x")
                    .replace("px", "")) || 0
            ),
            jn = Number(
              ((de = yn.current) == null
                ? void 0
                : de.style
                    .getPropertyValue("--swipe-amount-y")
                    .replace("px", "")) || 0
            ),
            Cr =
              new Date().getTime() -
              ((ye = Ms.current) == null ? void 0 : ye.getTime()),
            jt = F === "x" ? It : jn,
            Fn = Math.abs(jt) / Cr;
          if (Math.abs(jt) >= aP || Fn > 0.11) {
            Xe(Jr.current),
              (Dt = h.onDismiss) == null || Dt.call(h, h),
              Y(
                F === "x" ? (It > 0 ? "right" : "left") : jn > 0 ? "down" : "up"
              ),
              In(),
              te(!0),
              ze(!1);
            return;
          }
          ue(!1), B(null);
        },
        onPointerMove: (q) => {
          var de, ye, Dt, It;
          if (
            !ei.current ||
            !Dn ||
            ((de = window.getSelection()) == null
              ? void 0
              : de.toString().length) > 0
          )
            return;
          let jn = q.clientY - ei.current.y,
            Cr = q.clientX - ei.current.x,
            jt = (ye = e.swipeDirections) != null ? ye : uP(G);
          !F &&
            (Math.abs(Cr) > 1 || Math.abs(jn) > 1) &&
            B(Math.abs(Cr) > Math.abs(jn) ? "x" : "y");
          let Fn = { x: 0, y: 0 };
          F === "y"
            ? (jt.includes("top") || jt.includes("bottom")) &&
              ((jt.includes("top") && jn < 0) ||
                (jt.includes("bottom") && jn > 0)) &&
              (Fn.y = jn)
            : F === "x" &&
              (jt.includes("left") || jt.includes("right")) &&
              ((jt.includes("left") && Cr < 0) ||
                (jt.includes("right") && Cr > 0)) &&
              (Fn.x = Cr),
            (Math.abs(Fn.x) > 0 || Math.abs(Fn.y) > 0) && ze(!0),
            (Dt = yn.current) == null ||
              Dt.style.setProperty("--swipe-amount-x", `${Fn.x}px`),
            (It = yn.current) == null ||
              It.style.setProperty("--swipe-amount-y", `${Fn.y}px`);
        },
      },
      so && !h.jsx
        ? j.createElement(
            "button",
            {
              "aria-label": T,
              "data-disabled": Jl,
              "data-close-button": !0,
              onClick:
                Jl || !Dn
                  ? () => {}
                  : () => {
                      var q;
                      In(), (q = h.onDismiss) == null || q.call(h, h);
                    },
              className: Vt(
                N == null ? void 0 : N.closeButton,
                (i = h == null ? void 0 : h.classNames) == null
                  ? void 0
                  : i.closeButton
              ),
            },
            (o = E == null ? void 0 : E.close) != null ? o : YC
          )
        : null,
      h.jsx || x.isValidElement(h.title)
        ? h.jsx
          ? h.jsx
          : typeof h.title == "function"
          ? h.title()
          : h.title
        : j.createElement(
            j.Fragment,
            null,
            qe || h.icon || h.promise
              ? j.createElement(
                  "div",
                  {
                    "data-icon": "",
                    className: Vt(
                      N == null ? void 0 : N.icon,
                      (s = h == null ? void 0 : h.classNames) == null
                        ? void 0
                        : s.icon
                    ),
                  },
                  h.promise || (h.type === "loading" && !h.icon)
                    ? h.icon || TS()
                    : null,
                  h.type !== "loading"
                    ? h.icon || (E == null ? void 0 : E[qe]) || BC(qe)
                    : null
                )
              : null,
            j.createElement(
              "div",
              {
                "data-content": "",
                className: Vt(
                  N == null ? void 0 : N.content,
                  (a = h == null ? void 0 : h.classNames) == null
                    ? void 0
                    : a.content
                ),
              },
              j.createElement(
                "div",
                {
                  "data-title": "",
                  className: Vt(
                    N == null ? void 0 : N.title,
                    (l = h == null ? void 0 : h.classNames) == null
                      ? void 0
                      : l.title
                  ),
                },
                typeof h.title == "function" ? h.title() : h.title
              ),
              h.description
                ? j.createElement(
                    "div",
                    {
                      "data-description": "",
                      className: Vt(
                        J,
                        Os,
                        N == null ? void 0 : N.description,
                        (u = h == null ? void 0 : h.classNames) == null
                          ? void 0
                          : u.description
                      ),
                    },
                    typeof h.description == "function"
                      ? h.description()
                      : h.description
                  )
                : null
            ),
            x.isValidElement(h.cancel)
              ? h.cancel
              : h.cancel && ea(h.cancel)
              ? j.createElement(
                  "button",
                  {
                    "data-button": !0,
                    "data-cancel": !0,
                    style: h.cancelButtonStyle || L,
                    onClick: (q) => {
                      var de, ye;
                      ea(h.cancel) &&
                        Dn &&
                        ((ye = (de = h.cancel).onClick) == null ||
                          ye.call(de, q),
                        In());
                    },
                    className: Vt(
                      N == null ? void 0 : N.cancelButton,
                      (c = h == null ? void 0 : h.classNames) == null
                        ? void 0
                        : c.cancelButton
                    ),
                  },
                  h.cancel.label
                )
              : null,
            x.isValidElement(h.action)
              ? h.action
              : h.action && ea(h.action)
              ? j.createElement(
                  "button",
                  {
                    "data-button": !0,
                    "data-action": !0,
                    style: h.actionButtonStyle || K,
                    onClick: (q) => {
                      var de, ye;
                      ea(h.action) &&
                        ((ye = (de = h.action).onClick) == null ||
                          ye.call(de, q),
                        !q.defaultPrevented && In());
                    },
                    className: Vt(
                      N == null ? void 0 : N.actionButton,
                      (d = h == null ? void 0 : h.classNames) == null
                        ? void 0
                        : d.actionButton
                    ),
                  },
                  h.action.label
                )
              : null
          )
    );
  };
  function om() {
    if (typeof window > "u" || typeof document > "u") return "ltr";
    let e = document.documentElement.getAttribute("dir");
    return e === "auto" || !e
      ? window.getComputedStyle(document.documentElement).direction
      : e;
  }
  function dP(e, t) {
    let n = {};
    return (
      [e, t].forEach((r, i) => {
        let o = i === 1,
          s = o ? "--mobile-offset" : "--offset",
          a = o ? iP : rP;
        function l(u) {
          ["top", "right", "bottom", "left"].forEach((c) => {
            n[`${s}-${c}`] = typeof u == "number" ? `${u}px` : u;
          });
        }
        typeof r == "number" || typeof r == "string"
          ? l(r)
          : typeof r == "object"
          ? ["top", "right", "bottom", "left"].forEach((u) => {
              r[u] === void 0
                ? (n[`${s}-${u}`] = a)
                : (n[`${s}-${u}`] =
                    typeof r[u] == "number" ? `${r[u]}px` : r[u]);
            })
          : l(a);
      }),
      n
    );
  }
  var fP = x.forwardRef(function (e, t) {
    let {
        invert: n,
        position: r = "bottom-right",
        hotkey: i = ["altKey", "KeyT"],
        expand: o,
        closeButton: s,
        className: a,
        offset: l,
        mobileOffset: u,
        theme: c = "light",
        richColors: d,
        duration: f,
        style: h,
        visibleToasts: w = nP,
        toastOptions: g,
        dir: v = om(),
        gap: p = sP,
        loadingIcon: m,
        icons: y,
        containerAriaLabel: S = "Notifications",
        pauseWhenPageIsHidden: C,
      } = e,
      [P, k] = j.useState([]),
      R = j.useMemo(
        () =>
          Array.from(
            new Set(
              [r].concat(P.filter((O) => O.position).map((O) => O.position))
            )
          ),
        [P, r]
      ),
      [D, L] = j.useState([]),
      [K, z] = j.useState(!1),
      [J, V] = j.useState(!1),
      [G, Q] = j.useState(
        c !== "system"
          ? c
          : typeof window < "u" &&
            window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
      ),
      W = j.useRef(null),
      A = i.join("+").replace(/Key/g, "").replace(/Digit/g, ""),
      N = j.useRef(null),
      E = j.useRef(!1),
      T = j.useCallback((O) => {
        k((F) => {
          var B;
          return (
            ((B = F.find((H) => H.id === O.id)) != null && B.delete) ||
              at.dismiss(O.id),
            F.filter(({ id: H }) => H !== O.id)
          );
        });
      }, []);
    return (
      j.useEffect(
        () =>
          at.subscribe((O) => {
            if (O.dismiss) {
              k((F) =>
                F.map((B) => (B.id === O.id ? { ...B, delete: !0 } : B))
              );
              return;
            }
            setTimeout(() => {
              j0.flushSync(() => {
                k((F) => {
                  let B = F.findIndex((H) => H.id === O.id);
                  return B !== -1
                    ? [...F.slice(0, B), { ...F[B], ...O }, ...F.slice(B + 1)]
                    : [O, ...F];
                });
              });
            });
          }),
        []
      ),
      j.useEffect(() => {
        if (c !== "system") {
          Q(c);
          return;
        }
        if (
          (c === "system" &&
            (window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches
              ? Q("dark")
              : Q("light")),
          typeof window > "u")
        )
          return;
        let O = window.matchMedia("(prefers-color-scheme: dark)");
        try {
          O.addEventListener("change", ({ matches: F }) => {
            Q(F ? "dark" : "light");
          });
        } catch {
          O.addListener(({ matches: B }) => {
            try {
              Q(B ? "dark" : "light");
            } catch (H) {
              console.error(H);
            }
          });
        }
      }, [c]),
      j.useEffect(() => {
        P.length <= 1 && z(!1);
      }, [P]),
      j.useEffect(() => {
        let O = (F) => {
          var B, H;
          i.every((Y) => F[Y] || F.code === Y) &&
            (z(!0), (B = W.current) == null || B.focus()),
            F.code === "Escape" &&
              (document.activeElement === W.current ||
                ((H = W.current) != null &&
                  H.contains(document.activeElement))) &&
              z(!1);
        };
        return (
          document.addEventListener("keydown", O),
          () => document.removeEventListener("keydown", O)
        );
      }, [i]),
      j.useEffect(() => {
        if (W.current)
          return () => {
            N.current &&
              (N.current.focus({ preventScroll: !0 }),
              (N.current = null),
              (E.current = !1));
          };
      }, [W.current]),
      j.createElement(
        "section",
        {
          ref: t,
          "aria-label": `${S} ${A}`,
          tabIndex: -1,
          "aria-live": "polite",
          "aria-relevant": "additions text",
          "aria-atomic": "false",
          suppressHydrationWarning: !0,
        },
        R.map((O, F) => {
          var B;
          let [H, Y] = O.split("-");
          return P.length
            ? j.createElement(
                "ol",
                {
                  key: O,
                  dir: v === "auto" ? om() : v,
                  tabIndex: -1,
                  ref: W,
                  className: a,
                  "data-sonner-toaster": !0,
                  "data-theme": G,
                  "data-y-position": H,
                  "data-lifted": K && P.length > 1 && !o,
                  "data-x-position": Y,
                  style: {
                    "--front-toast-height": `${
                      ((B = D[0]) == null ? void 0 : B.height) || 0
                    }px`,
                    "--width": `${oP}px`,
                    "--gap": `${p}px`,
                    ...h,
                    ...dP(l, u),
                  },
                  onBlur: (_) => {
                    E.current &&
                      !_.currentTarget.contains(_.relatedTarget) &&
                      ((E.current = !1),
                      N.current &&
                        (N.current.focus({ preventScroll: !0 }),
                        (N.current = null)));
                  },
                  onFocus: (_) => {
                    (_.target instanceof HTMLElement &&
                      _.target.dataset.dismissible === "false") ||
                      E.current ||
                      ((E.current = !0), (N.current = _.relatedTarget));
                  },
                  onMouseEnter: () => z(!0),
                  onMouseMove: () => z(!0),
                  onMouseLeave: () => {
                    J || z(!1);
                  },
                  onDragEnd: () => z(!1),
                  onPointerDown: (_) => {
                    (_.target instanceof HTMLElement &&
                      _.target.dataset.dismissible === "false") ||
                      V(!0);
                  },
                  onPointerUp: () => V(!1),
                },
                P.filter(
                  (_) => (!_.position && F === 0) || _.position === O
                ).map((_, X) => {
                  var re, le;
                  return j.createElement(cP, {
                    key: _.id,
                    icons: y,
                    index: X,
                    toast: _,
                    defaultRichColors: d,
                    duration:
                      (re = g == null ? void 0 : g.duration) != null ? re : f,
                    className: g == null ? void 0 : g.className,
                    descriptionClassName:
                      g == null ? void 0 : g.descriptionClassName,
                    invert: n,
                    visibleToasts: w,
                    closeButton:
                      (le = g == null ? void 0 : g.closeButton) != null
                        ? le
                        : s,
                    interacting: J,
                    position: O,
                    style: g == null ? void 0 : g.style,
                    unstyled: g == null ? void 0 : g.unstyled,
                    classNames: g == null ? void 0 : g.classNames,
                    cancelButtonStyle: g == null ? void 0 : g.cancelButtonStyle,
                    actionButtonStyle: g == null ? void 0 : g.actionButtonStyle,
                    removeToast: T,
                    toasts: P.filter((ie) => ie.position == _.position),
                    heights: D.filter((ie) => ie.position == _.position),
                    setHeights: L,
                    expandByDefault: o,
                    gap: p,
                    loadingIcon: m,
                    expanded: K,
                    pauseWhenPageIsHidden: C,
                    swipeDirections: e.swipeDirections,
                  });
                })
              )
            : null;
        })
      )
    );
  });
  const hP = ({ ...e }) => {
      const { theme: t = "system" } = _C();
      return b.jsx(fP, {
        theme: t,
        className: "toaster group",
        toastOptions: {
          classNames: {
            toast:
              "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
            description: "group-[.toast]:text-muted-foreground",
            actionButton:
              "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
            cancelButton:
              "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
          },
        },
        ...e,
      });
    },
    pP = ["top", "right", "bottom", "left"],
    mr = Math.min,
    vt = Math.max,
    nl = Math.round,
    ta = Math.floor,
    hn = (e) => ({ x: e, y: e }),
    mP = { left: "right", right: "left", bottom: "top", top: "bottom" },
    gP = { start: "end", end: "start" };
  function Jc(e, t, n) {
    return vt(e, mr(t, n));
  }
  function Mn(e, t) {
    return typeof e == "function" ? e(t) : e;
  }
  function Nn(e) {
    return e.split("-")[0];
  }
  function to(e) {
    return e.split("-")[1];
  }
  function Vf(e) {
    return e === "x" ? "y" : "x";
  }
  function _f(e) {
    return e === "y" ? "height" : "width";
  }
  const yP = new Set(["top", "bottom"]);
  function cn(e) {
    return yP.has(Nn(e)) ? "y" : "x";
  }
  function Bf(e) {
    return Vf(cn(e));
  }
  function vP(e, t, n) {
    n === void 0 && (n = !1);
    const r = to(e),
      i = Bf(e),
      o = _f(i);
    let s =
      i === "x"
        ? r === (n ? "end" : "start")
          ? "right"
          : "left"
        : r === "start"
        ? "bottom"
        : "top";
    return t.reference[o] > t.floating[o] && (s = rl(s)), [s, rl(s)];
  }
  function wP(e) {
    const t = rl(e);
    return [ed(e), t, ed(t)];
  }
  function ed(e) {
    return e.replace(/start|end/g, (t) => gP[t]);
  }
  const sm = ["left", "right"],
    am = ["right", "left"],
    xP = ["top", "bottom"],
    SP = ["bottom", "top"];
  function TP(e, t, n) {
    switch (e) {
      case "top":
      case "bottom":
        return n ? (t ? am : sm) : t ? sm : am;
      case "left":
      case "right":
        return t ? xP : SP;
      default:
        return [];
    }
  }
  function bP(e, t, n, r) {
    const i = to(e);
    let o = TP(Nn(e), n === "start", r);
    return (
      i && ((o = o.map((s) => s + "-" + i)), t && (o = o.concat(o.map(ed)))), o
    );
  }
  function rl(e) {
    return e.replace(/left|right|bottom|top/g, (t) => mP[t]);
  }
  function EP(e) {
    return { top: 0, right: 0, bottom: 0, left: 0, ...e };
  }
  function bw(e) {
    return typeof e != "number"
      ? EP(e)
      : { top: e, right: e, bottom: e, left: e };
  }
  function il(e) {
    const { x: t, y: n, width: r, height: i } = e;
    return {
      width: r,
      height: i,
      top: n,
      left: t,
      right: t + r,
      bottom: n + i,
      x: t,
      y: n,
    };
  }
  function lm(e, t, n) {
    let { reference: r, floating: i } = e;
    const o = cn(t),
      s = Bf(t),
      a = _f(s),
      l = Nn(t),
      u = o === "y",
      c = r.x + r.width / 2 - i.width / 2,
      d = r.y + r.height / 2 - i.height / 2,
      f = r[a] / 2 - i[a] / 2;
    let h;
    switch (l) {
      case "top":
        h = { x: c, y: r.y - i.height };
        break;
      case "bottom":
        h = { x: c, y: r.y + r.height };
        break;
      case "right":
        h = { x: r.x + r.width, y: d };
        break;
      case "left":
        h = { x: r.x - i.width, y: d };
        break;
      default:
        h = { x: r.x, y: r.y };
    }
    switch (to(t)) {
      case "start":
        h[s] -= f * (n && u ? -1 : 1);
        break;
      case "end":
        h[s] += f * (n && u ? -1 : 1);
        break;
    }
    return h;
  }
  const CP = async (e, t, n) => {
    const {
        placement: r = "bottom",
        strategy: i = "absolute",
        middleware: o = [],
        platform: s,
      } = n,
      a = o.filter(Boolean),
      l = await (s.isRTL == null ? void 0 : s.isRTL(t));
    let u = await s.getElementRects({ reference: e, floating: t, strategy: i }),
      { x: c, y: d } = lm(u, r, l),
      f = r,
      h = {},
      w = 0;
    for (let g = 0; g < a.length; g++) {
      const { name: v, fn: p } = a[g],
        {
          x: m,
          y,
          data: S,
          reset: C,
        } = await p({
          x: c,
          y: d,
          initialPlacement: r,
          placement: f,
          strategy: i,
          middlewareData: h,
          rects: u,
          platform: s,
          elements: { reference: e, floating: t },
        });
      (c = m ?? c),
        (d = y ?? d),
        (h = { ...h, [v]: { ...h[v], ...S } }),
        C &&
          w <= 50 &&
          (w++,
          typeof C == "object" &&
            (C.placement && (f = C.placement),
            C.rects &&
              (u =
                C.rects === !0
                  ? await s.getElementRects({
                      reference: e,
                      floating: t,
                      strategy: i,
                    })
                  : C.rects),
            ({ x: c, y: d } = lm(u, f, l))),
          (g = -1));
    }
    return { x: c, y: d, placement: f, strategy: i, middlewareData: h };
  };
  async function ss(e, t) {
    var n;
    t === void 0 && (t = {});
    const { x: r, y: i, platform: o, rects: s, elements: a, strategy: l } = e,
      {
        boundary: u = "clippingAncestors",
        rootBoundary: c = "viewport",
        elementContext: d = "floating",
        altBoundary: f = !1,
        padding: h = 0,
      } = Mn(t, e),
      w = bw(h),
      v = a[f ? (d === "floating" ? "reference" : "floating") : d],
      p = il(
        await o.getClippingRect({
          element:
            (n = await (o.isElement == null ? void 0 : o.isElement(v))) ==
              null || n
              ? v
              : v.contextElement ||
                (await (o.getDocumentElement == null
                  ? void 0
                  : o.getDocumentElement(a.floating))),
          boundary: u,
          rootBoundary: c,
          strategy: l,
        })
      ),
      m =
        d === "floating"
          ? { x: r, y: i, width: s.floating.width, height: s.floating.height }
          : s.reference,
      y = await (o.getOffsetParent == null
        ? void 0
        : o.getOffsetParent(a.floating)),
      S = (await (o.isElement == null ? void 0 : o.isElement(y)))
        ? (await (o.getScale == null ? void 0 : o.getScale(y))) || {
            x: 1,
            y: 1,
          }
        : { x: 1, y: 1 },
      C = il(
        o.convertOffsetParentRelativeRectToViewportRelativeRect
          ? await o.convertOffsetParentRelativeRectToViewportRelativeRect({
              elements: a,
              rect: m,
              offsetParent: y,
              strategy: l,
            })
          : m
      );
    return {
      top: (p.top - C.top + w.top) / S.y,
      bottom: (C.bottom - p.bottom + w.bottom) / S.y,
      left: (p.left - C.left + w.left) / S.x,
      right: (C.right - p.right + w.right) / S.x,
    };
  }
  const PP = (e) => ({
      name: "arrow",
      options: e,
      async fn(t) {
        const {
            x: n,
            y: r,
            placement: i,
            rects: o,
            platform: s,
            elements: a,
            middlewareData: l,
          } = t,
          { element: u, padding: c = 0 } = Mn(e, t) || {};
        if (u == null) return {};
        const d = bw(c),
          f = { x: n, y: r },
          h = Bf(i),
          w = _f(h),
          g = await s.getDimensions(u),
          v = h === "y",
          p = v ? "top" : "left",
          m = v ? "bottom" : "right",
          y = v ? "clientHeight" : "clientWidth",
          S = o.reference[w] + o.reference[h] - f[h] - o.floating[w],
          C = f[h] - o.reference[h],
          P = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(u));
        let k = P ? P[y] : 0;
        (!k || !(await (s.isElement == null ? void 0 : s.isElement(P)))) &&
          (k = a.floating[y] || o.floating[w]);
        const R = S / 2 - C / 2,
          D = k / 2 - g[w] / 2 - 1,
          L = mr(d[p], D),
          K = mr(d[m], D),
          z = L,
          J = k - g[w] - K,
          V = k / 2 - g[w] / 2 + R,
          G = Jc(z, V, J),
          Q =
            !l.arrow &&
            to(i) != null &&
            V !== G &&
            o.reference[w] / 2 - (V < z ? L : K) - g[w] / 2 < 0,
          W = Q ? (V < z ? V - z : V - J) : 0;
        return {
          [h]: f[h] + W,
          data: {
            [h]: G,
            centerOffset: V - G - W,
            ...(Q && { alignmentOffset: W }),
          },
          reset: Q,
        };
      },
    }),
    kP = function (e) {
      return (
        e === void 0 && (e = {}),
        {
          name: "flip",
          options: e,
          async fn(t) {
            var n, r;
            const {
                placement: i,
                middlewareData: o,
                rects: s,
                initialPlacement: a,
                platform: l,
                elements: u,
              } = t,
              {
                mainAxis: c = !0,
                crossAxis: d = !0,
                fallbackPlacements: f,
                fallbackStrategy: h = "bestFit",
                fallbackAxisSideDirection: w = "none",
                flipAlignment: g = !0,
                ...v
              } = Mn(e, t);
            if ((n = o.arrow) != null && n.alignmentOffset) return {};
            const p = Nn(i),
              m = cn(a),
              y = Nn(a) === a,
              S = await (l.isRTL == null ? void 0 : l.isRTL(u.floating)),
              C = f || (y || !g ? [rl(a)] : wP(a)),
              P = w !== "none";
            !f && P && C.push(...bP(a, g, w, S));
            const k = [a, ...C],
              R = await ss(t, v),
              D = [];
            let L = ((r = o.flip) == null ? void 0 : r.overflows) || [];
            if ((c && D.push(R[p]), d)) {
              const V = vP(i, s, S);
              D.push(R[V[0]], R[V[1]]);
            }
            if (
              ((L = [...L, { placement: i, overflows: D }]),
              !D.every((V) => V <= 0))
            ) {
              var K, z;
              const V = (((K = o.flip) == null ? void 0 : K.index) || 0) + 1,
                G = k[V];
              if (
                G &&
                (!(d === "alignment" ? m !== cn(G) : !1) ||
                  L.every((A) => A.overflows[0] > 0 && cn(A.placement) === m))
              )
                return {
                  data: { index: V, overflows: L },
                  reset: { placement: G },
                };
              let Q =
                (z = L.filter((W) => W.overflows[0] <= 0).sort(
                  (W, A) => W.overflows[1] - A.overflows[1]
                )[0]) == null
                  ? void 0
                  : z.placement;
              if (!Q)
                switch (h) {
                  case "bestFit": {
                    var J;
                    const W =
                      (J = L.filter((A) => {
                        if (P) {
                          const N = cn(A.placement);
                          return N === m || N === "y";
                        }
                        return !0;
                      })
                        .map((A) => [
                          A.placement,
                          A.overflows
                            .filter((N) => N > 0)
                            .reduce((N, E) => N + E, 0),
                        ])
                        .sort((A, N) => A[1] - N[1])[0]) == null
                        ? void 0
                        : J[0];
                    W && (Q = W);
                    break;
                  }
                  case "initialPlacement":
                    Q = a;
                    break;
                }
              if (i !== Q) return { reset: { placement: Q } };
            }
            return {};
          },
        }
      );
    };
  function um(e, t) {
    return {
      top: e.top - t.height,
      right: e.right - t.width,
      bottom: e.bottom - t.height,
      left: e.left - t.width,
    };
  }
  function cm(e) {
    return pP.some((t) => e[t] >= 0);
  }
  const RP = function (e) {
      return (
        e === void 0 && (e = {}),
        {
          name: "hide",
          options: e,
          async fn(t) {
            const { rects: n } = t,
              { strategy: r = "referenceHidden", ...i } = Mn(e, t);
            switch (r) {
              case "referenceHidden": {
                const o = await ss(t, { ...i, elementContext: "reference" }),
                  s = um(o, n.reference);
                return {
                  data: { referenceHiddenOffsets: s, referenceHidden: cm(s) },
                };
              }
              case "escaped": {
                const o = await ss(t, { ...i, altBoundary: !0 }),
                  s = um(o, n.floating);
                return { data: { escapedOffsets: s, escaped: cm(s) } };
              }
              default:
                return {};
            }
          },
        }
      );
    },
    Ew = new Set(["left", "top"]);
  async function AP(e, t) {
    const { placement: n, platform: r, elements: i } = e,
      o = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)),
      s = Nn(n),
      a = to(n),
      l = cn(n) === "y",
      u = Ew.has(s) ? -1 : 1,
      c = o && l ? -1 : 1,
      d = Mn(t, e);
    let {
      mainAxis: f,
      crossAxis: h,
      alignmentAxis: w,
    } = typeof d == "number"
      ? { mainAxis: d, crossAxis: 0, alignmentAxis: null }
      : {
          mainAxis: d.mainAxis || 0,
          crossAxis: d.crossAxis || 0,
          alignmentAxis: d.alignmentAxis,
        };
    return (
      a && typeof w == "number" && (h = a === "end" ? w * -1 : w),
      l ? { x: h * c, y: f * u } : { x: f * u, y: h * c }
    );
  }
  const MP = function (e) {
      return (
        e === void 0 && (e = 0),
        {
          name: "offset",
          options: e,
          async fn(t) {
            var n, r;
            const { x: i, y: o, placement: s, middlewareData: a } = t,
              l = await AP(t, e);
            return s === ((n = a.offset) == null ? void 0 : n.placement) &&
              (r = a.arrow) != null &&
              r.alignmentOffset
              ? {}
              : { x: i + l.x, y: o + l.y, data: { ...l, placement: s } };
          },
        }
      );
    },
    NP = function (e) {
      return (
        e === void 0 && (e = {}),
        {
          name: "shift",
          options: e,
          async fn(t) {
            const { x: n, y: r, placement: i } = t,
              {
                mainAxis: o = !0,
                crossAxis: s = !1,
                limiter: a = {
                  fn: (v) => {
                    let { x: p, y: m } = v;
                    return { x: p, y: m };
                  },
                },
                ...l
              } = Mn(e, t),
              u = { x: n, y: r },
              c = await ss(t, l),
              d = cn(Nn(i)),
              f = Vf(d);
            let h = u[f],
              w = u[d];
            if (o) {
              const v = f === "y" ? "top" : "left",
                p = f === "y" ? "bottom" : "right",
                m = h + c[v],
                y = h - c[p];
              h = Jc(m, h, y);
            }
            if (s) {
              const v = d === "y" ? "top" : "left",
                p = d === "y" ? "bottom" : "right",
                m = w + c[v],
                y = w - c[p];
              w = Jc(m, w, y);
            }
            const g = a.fn({ ...t, [f]: h, [d]: w });
            return {
              ...g,
              data: { x: g.x - n, y: g.y - r, enabled: { [f]: o, [d]: s } },
            };
          },
        }
      );
    },
    OP = function (e) {
      return (
        e === void 0 && (e = {}),
        {
          options: e,
          fn(t) {
            const { x: n, y: r, placement: i, rects: o, middlewareData: s } = t,
              { offset: a = 0, mainAxis: l = !0, crossAxis: u = !0 } = Mn(e, t),
              c = { x: n, y: r },
              d = cn(i),
              f = Vf(d);
            let h = c[f],
              w = c[d];
            const g = Mn(a, t),
              v =
                typeof g == "number"
                  ? { mainAxis: g, crossAxis: 0 }
                  : { mainAxis: 0, crossAxis: 0, ...g };
            if (l) {
              const y = f === "y" ? "height" : "width",
                S = o.reference[f] - o.floating[y] + v.mainAxis,
                C = o.reference[f] + o.reference[y] - v.mainAxis;
              h < S ? (h = S) : h > C && (h = C);
            }
            if (u) {
              var p, m;
              const y = f === "y" ? "width" : "height",
                S = Ew.has(Nn(i)),
                C =
                  o.reference[d] -
                  o.floating[y] +
                  ((S && ((p = s.offset) == null ? void 0 : p[d])) || 0) +
                  (S ? 0 : v.crossAxis),
                P =
                  o.reference[d] +
                  o.reference[y] +
                  (S ? 0 : ((m = s.offset) == null ? void 0 : m[d]) || 0) -
                  (S ? v.crossAxis : 0);
              w < C ? (w = C) : w > P && (w = P);
            }
            return { [f]: h, [d]: w };
          },
        }
      );
    },
    LP = function (e) {
      return (
        e === void 0 && (e = {}),
        {
          name: "size",
          options: e,
          async fn(t) {
            var n, r;
            const { placement: i, rects: o, platform: s, elements: a } = t,
              { apply: l = () => {}, ...u } = Mn(e, t),
              c = await ss(t, u),
              d = Nn(i),
              f = to(i),
              h = cn(i) === "y",
              { width: w, height: g } = o.floating;
            let v, p;
            d === "top" || d === "bottom"
              ? ((v = d),
                (p =
                  f ===
                  ((await (s.isRTL == null ? void 0 : s.isRTL(a.floating)))
                    ? "start"
                    : "end")
                    ? "left"
                    : "right"))
              : ((p = d), (v = f === "end" ? "top" : "bottom"));
            const m = g - c.top - c.bottom,
              y = w - c.left - c.right,
              S = mr(g - c[v], m),
              C = mr(w - c[p], y),
              P = !t.middlewareData.shift;
            let k = S,
              R = C;
            if (
              ((n = t.middlewareData.shift) != null && n.enabled.x && (R = y),
              (r = t.middlewareData.shift) != null && r.enabled.y && (k = m),
              P && !f)
            ) {
              const L = vt(c.left, 0),
                K = vt(c.right, 0),
                z = vt(c.top, 0),
                J = vt(c.bottom, 0);
              h
                ? (R =
                    w - 2 * (L !== 0 || K !== 0 ? L + K : vt(c.left, c.right)))
                : (k =
                    g - 2 * (z !== 0 || J !== 0 ? z + J : vt(c.top, c.bottom)));
            }
            await l({ ...t, availableWidth: R, availableHeight: k });
            const D = await s.getDimensions(a.floating);
            return w !== D.width || g !== D.height
              ? { reset: { rects: !0 } }
              : {};
          },
        }
      );
    };
  function jl() {
    return typeof window < "u";
  }
  function no(e) {
    return Cw(e) ? (e.nodeName || "").toLowerCase() : "#document";
  }
  function St(e) {
    var t;
    return (
      (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) ||
      window
    );
  }
  function gn(e) {
    var t;
    return (t = (Cw(e) ? e.ownerDocument : e.document) || window.document) ==
      null
      ? void 0
      : t.documentElement;
  }
  function Cw(e) {
    return jl() ? e instanceof Node || e instanceof St(e).Node : !1;
  }
  function Jt(e) {
    return jl() ? e instanceof Element || e instanceof St(e).Element : !1;
  }
  function mn(e) {
    return jl()
      ? e instanceof HTMLElement || e instanceof St(e).HTMLElement
      : !1;
  }
  function dm(e) {
    return !jl() || typeof ShadowRoot > "u"
      ? !1
      : e instanceof ShadowRoot || e instanceof St(e).ShadowRoot;
  }
  const DP = new Set(["inline", "contents"]);
  function Es(e) {
    const { overflow: t, overflowX: n, overflowY: r, display: i } = en(e);
    return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && !DP.has(i);
  }
  const IP = new Set(["table", "td", "th"]);
  function jP(e) {
    return IP.has(no(e));
  }
  const FP = [":popover-open", ":modal"];
  function Fl(e) {
    return FP.some((t) => {
      try {
        return e.matches(t);
      } catch {
        return !1;
      }
    });
  }
  const VP = ["transform", "translate", "scale", "rotate", "perspective"],
    _P = ["transform", "translate", "scale", "rotate", "perspective", "filter"],
    BP = ["paint", "layout", "strict", "content"];
  function zf(e) {
    const t = $f(),
      n = Jt(e) ? en(e) : e;
    return (
      VP.some((r) => (n[r] ? n[r] !== "none" : !1)) ||
      (n.containerType ? n.containerType !== "normal" : !1) ||
      (!t && (n.backdropFilter ? n.backdropFilter !== "none" : !1)) ||
      (!t && (n.filter ? n.filter !== "none" : !1)) ||
      _P.some((r) => (n.willChange || "").includes(r)) ||
      BP.some((r) => (n.contain || "").includes(r))
    );
  }
  function zP(e) {
    let t = gr(e);
    for (; mn(t) && !Ki(t); ) {
      if (zf(t)) return t;
      if (Fl(t)) return null;
      t = gr(t);
    }
    return null;
  }
  function $f() {
    return typeof CSS > "u" || !CSS.supports
      ? !1
      : CSS.supports("-webkit-backdrop-filter", "none");
  }
  const $P = new Set(["html", "body", "#document"]);
  function Ki(e) {
    return $P.has(no(e));
  }
  function en(e) {
    return St(e).getComputedStyle(e);
  }
  function Vl(e) {
    return Jt(e)
      ? { scrollLeft: e.scrollLeft, scrollTop: e.scrollTop }
      : { scrollLeft: e.scrollX, scrollTop: e.scrollY };
  }
  function gr(e) {
    if (no(e) === "html") return e;
    const t = e.assignedSlot || e.parentNode || (dm(e) && e.host) || gn(e);
    return dm(t) ? t.host : t;
  }
  function Pw(e) {
    const t = gr(e);
    return Ki(t)
      ? e.ownerDocument
        ? e.ownerDocument.body
        : e.body
      : mn(t) && Es(t)
      ? t
      : Pw(t);
  }
  function as(e, t, n) {
    var r;
    t === void 0 && (t = []), n === void 0 && (n = !0);
    const i = Pw(e),
      o = i === ((r = e.ownerDocument) == null ? void 0 : r.body),
      s = St(i);
    if (o) {
      const a = td(s);
      return t.concat(
        s,
        s.visualViewport || [],
        Es(i) ? i : [],
        a && n ? as(a) : []
      );
    }
    return t.concat(i, as(i, [], n));
  }
  function td(e) {
    return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
  }
  function kw(e) {
    const t = en(e);
    let n = parseFloat(t.width) || 0,
      r = parseFloat(t.height) || 0;
    const i = mn(e),
      o = i ? e.offsetWidth : n,
      s = i ? e.offsetHeight : r,
      a = nl(n) !== o || nl(r) !== s;
    return a && ((n = o), (r = s)), { width: n, height: r, $: a };
  }
  function Uf(e) {
    return Jt(e) ? e : e.contextElement;
  }
  function Ri(e) {
    const t = Uf(e);
    if (!mn(t)) return hn(1);
    const n = t.getBoundingClientRect(),
      { width: r, height: i, $: o } = kw(t);
    let s = (o ? nl(n.width) : n.width) / r,
      a = (o ? nl(n.height) : n.height) / i;
    return (
      (!s || !Number.isFinite(s)) && (s = 1),
      (!a || !Number.isFinite(a)) && (a = 1),
      { x: s, y: a }
    );
  }
  const UP = hn(0);
  function Rw(e) {
    const t = St(e);
    return !$f() || !t.visualViewport
      ? UP
      : { x: t.visualViewport.offsetLeft, y: t.visualViewport.offsetTop };
  }
  function WP(e, t, n) {
    return t === void 0 && (t = !1), !n || (t && n !== St(e)) ? !1 : t;
  }
  function Gr(e, t, n, r) {
    t === void 0 && (t = !1), n === void 0 && (n = !1);
    const i = e.getBoundingClientRect(),
      o = Uf(e);
    let s = hn(1);
    t && (r ? Jt(r) && (s = Ri(r)) : (s = Ri(e)));
    const a = WP(o, n, r) ? Rw(o) : hn(0);
    let l = (i.left + a.x) / s.x,
      u = (i.top + a.y) / s.y,
      c = i.width / s.x,
      d = i.height / s.y;
    if (o) {
      const f = St(o),
        h = r && Jt(r) ? St(r) : r;
      let w = f,
        g = td(w);
      for (; g && r && h !== w; ) {
        const v = Ri(g),
          p = g.getBoundingClientRect(),
          m = en(g),
          y = p.left + (g.clientLeft + parseFloat(m.paddingLeft)) * v.x,
          S = p.top + (g.clientTop + parseFloat(m.paddingTop)) * v.y;
        (l *= v.x),
          (u *= v.y),
          (c *= v.x),
          (d *= v.y),
          (l += y),
          (u += S),
          (w = St(g)),
          (g = td(w));
      }
    }
    return il({ width: c, height: d, x: l, y: u });
  }
  function Wf(e, t) {
    const n = Vl(e).scrollLeft;
    return t ? t.left + n : Gr(gn(e)).left + n;
  }
  function Aw(e, t, n) {
    n === void 0 && (n = !1);
    const r = e.getBoundingClientRect(),
      i = r.left + t.scrollLeft - (n ? 0 : Wf(e, r)),
      o = r.top + t.scrollTop;
    return { x: i, y: o };
  }
  function HP(e) {
    let { elements: t, rect: n, offsetParent: r, strategy: i } = e;
    const o = i === "fixed",
      s = gn(r),
      a = t ? Fl(t.floating) : !1;
    if (r === s || (a && o)) return n;
    let l = { scrollLeft: 0, scrollTop: 0 },
      u = hn(1);
    const c = hn(0),
      d = mn(r);
    if (
      (d || (!d && !o)) &&
      ((no(r) !== "body" || Es(s)) && (l = Vl(r)), mn(r))
    ) {
      const h = Gr(r);
      (u = Ri(r)), (c.x = h.x + r.clientLeft), (c.y = h.y + r.clientTop);
    }
    const f = s && !d && !o ? Aw(s, l, !0) : hn(0);
    return {
      width: n.width * u.x,
      height: n.height * u.y,
      x: n.x * u.x - l.scrollLeft * u.x + c.x + f.x,
      y: n.y * u.y - l.scrollTop * u.y + c.y + f.y,
    };
  }
  function KP(e) {
    return Array.from(e.getClientRects());
  }
  function YP(e) {
    const t = gn(e),
      n = Vl(e),
      r = e.ownerDocument.body,
      i = vt(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth),
      o = vt(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight);
    let s = -n.scrollLeft + Wf(e);
    const a = -n.scrollTop;
    return (
      en(r).direction === "rtl" && (s += vt(t.clientWidth, r.clientWidth) - i),
      { width: i, height: o, x: s, y: a }
    );
  }
  function QP(e, t) {
    const n = St(e),
      r = gn(e),
      i = n.visualViewport;
    let o = r.clientWidth,
      s = r.clientHeight,
      a = 0,
      l = 0;
    if (i) {
      (o = i.width), (s = i.height);
      const u = $f();
      (!u || (u && t === "fixed")) && ((a = i.offsetLeft), (l = i.offsetTop));
    }
    return { width: o, height: s, x: a, y: l };
  }
  const GP = new Set(["absolute", "fixed"]);
  function XP(e, t) {
    const n = Gr(e, !0, t === "fixed"),
      r = n.top + e.clientTop,
      i = n.left + e.clientLeft,
      o = mn(e) ? Ri(e) : hn(1),
      s = e.clientWidth * o.x,
      a = e.clientHeight * o.y,
      l = i * o.x,
      u = r * o.y;
    return { width: s, height: a, x: l, y: u };
  }
  function fm(e, t, n) {
    let r;
    if (t === "viewport") r = QP(e, n);
    else if (t === "document") r = YP(gn(e));
    else if (Jt(t)) r = XP(t, n);
    else {
      const i = Rw(e);
      r = { x: t.x - i.x, y: t.y - i.y, width: t.width, height: t.height };
    }
    return il(r);
  }
  function Mw(e, t) {
    const n = gr(e);
    return n === t || !Jt(n) || Ki(n)
      ? !1
      : en(n).position === "fixed" || Mw(n, t);
  }
  function qP(e, t) {
    const n = t.get(e);
    if (n) return n;
    let r = as(e, [], !1).filter((a) => Jt(a) && no(a) !== "body"),
      i = null;
    const o = en(e).position === "fixed";
    let s = o ? gr(e) : e;
    for (; Jt(s) && !Ki(s); ) {
      const a = en(s),
        l = zf(s);
      !l && a.position === "fixed" && (i = null),
        (
          o
            ? !l && !i
            : (!l && a.position === "static" && !!i && GP.has(i.position)) ||
              (Es(s) && !l && Mw(e, s))
        )
          ? (r = r.filter((c) => c !== s))
          : (i = a),
        (s = gr(s));
    }
    return t.set(e, r), r;
  }
  function ZP(e) {
    let { element: t, boundary: n, rootBoundary: r, strategy: i } = e;
    const s = [
        ...(n === "clippingAncestors"
          ? Fl(t)
            ? []
            : qP(t, this._c)
          : [].concat(n)),
        r,
      ],
      a = s[0],
      l = s.reduce((u, c) => {
        const d = fm(t, c, i);
        return (
          (u.top = vt(d.top, u.top)),
          (u.right = mr(d.right, u.right)),
          (u.bottom = mr(d.bottom, u.bottom)),
          (u.left = vt(d.left, u.left)),
          u
        );
      }, fm(t, a, i));
    return {
      width: l.right - l.left,
      height: l.bottom - l.top,
      x: l.left,
      y: l.top,
    };
  }
  function JP(e) {
    const { width: t, height: n } = kw(e);
    return { width: t, height: n };
  }
  function ek(e, t, n) {
    const r = mn(t),
      i = gn(t),
      o = n === "fixed",
      s = Gr(e, !0, o, t);
    let a = { scrollLeft: 0, scrollTop: 0 };
    const l = hn(0);
    function u() {
      l.x = Wf(i);
    }
    if (r || (!r && !o))
      if (((no(t) !== "body" || Es(i)) && (a = Vl(t)), r)) {
        const h = Gr(t, !0, o, t);
        (l.x = h.x + t.clientLeft), (l.y = h.y + t.clientTop);
      } else i && u();
    o && !r && i && u();
    const c = i && !r && !o ? Aw(i, a) : hn(0),
      d = s.left + a.scrollLeft - l.x - c.x,
      f = s.top + a.scrollTop - l.y - c.y;
    return { x: d, y: f, width: s.width, height: s.height };
  }
  function Nu(e) {
    return en(e).position === "static";
  }
  function hm(e, t) {
    if (!mn(e) || en(e).position === "fixed") return null;
    if (t) return t(e);
    let n = e.offsetParent;
    return gn(e) === n && (n = n.ownerDocument.body), n;
  }
  function Nw(e, t) {
    const n = St(e);
    if (Fl(e)) return n;
    if (!mn(e)) {
      let i = gr(e);
      for (; i && !Ki(i); ) {
        if (Jt(i) && !Nu(i)) return i;
        i = gr(i);
      }
      return n;
    }
    let r = hm(e, t);
    for (; r && jP(r) && Nu(r); ) r = hm(r, t);
    return r && Ki(r) && Nu(r) && !zf(r) ? n : r || zP(e) || n;
  }
  const tk = async function (e) {
    const t = this.getOffsetParent || Nw,
      n = this.getDimensions,
      r = await n(e.floating);
    return {
      reference: ek(e.reference, await t(e.floating), e.strategy),
      floating: { x: 0, y: 0, width: r.width, height: r.height },
    };
  };
  function nk(e) {
    return en(e).direction === "rtl";
  }
  const rk = {
    convertOffsetParentRelativeRectToViewportRelativeRect: HP,
    getDocumentElement: gn,
    getClippingRect: ZP,
    getOffsetParent: Nw,
    getElementRects: tk,
    getClientRects: KP,
    getDimensions: JP,
    getScale: Ri,
    isElement: Jt,
    isRTL: nk,
  };
  function Ow(e, t) {
    return (
      e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height
    );
  }
  function ik(e, t) {
    let n = null,
      r;
    const i = gn(e);
    function o() {
      var a;
      clearTimeout(r), (a = n) == null || a.disconnect(), (n = null);
    }
    function s(a, l) {
      a === void 0 && (a = !1), l === void 0 && (l = 1), o();
      const u = e.getBoundingClientRect(),
        { left: c, top: d, width: f, height: h } = u;
      if ((a || t(), !f || !h)) return;
      const w = ta(d),
        g = ta(i.clientWidth - (c + f)),
        v = ta(i.clientHeight - (d + h)),
        p = ta(c),
        y = {
          rootMargin: -w + "px " + -g + "px " + -v + "px " + -p + "px",
          threshold: vt(0, mr(1, l)) || 1,
        };
      let S = !0;
      function C(P) {
        const k = P[0].intersectionRatio;
        if (k !== l) {
          if (!S) return s();
          k
            ? s(!1, k)
            : (r = setTimeout(() => {
                s(!1, 1e-7);
              }, 1e3));
        }
        k === 1 && !Ow(u, e.getBoundingClientRect()) && s(), (S = !1);
      }
      try {
        n = new IntersectionObserver(C, { ...y, root: i.ownerDocument });
      } catch {
        n = new IntersectionObserver(C, y);
      }
      n.observe(e);
    }
    return s(!0), o;
  }
  function ok(e, t, n, r) {
    r === void 0 && (r = {});
    const {
        ancestorScroll: i = !0,
        ancestorResize: o = !0,
        elementResize: s = typeof ResizeObserver == "function",
        layoutShift: a = typeof IntersectionObserver == "function",
        animationFrame: l = !1,
      } = r,
      u = Uf(e),
      c = i || o ? [...(u ? as(u) : []), ...as(t)] : [];
    c.forEach((p) => {
      i && p.addEventListener("scroll", n, { passive: !0 }),
        o && p.addEventListener("resize", n);
    });
    const d = u && a ? ik(u, n) : null;
    let f = -1,
      h = null;
    s &&
      ((h = new ResizeObserver((p) => {
        let [m] = p;
        m &&
          m.target === u &&
          h &&
          (h.unobserve(t),
          cancelAnimationFrame(f),
          (f = requestAnimationFrame(() => {
            var y;
            (y = h) == null || y.observe(t);
          }))),
          n();
      })),
      u && !l && h.observe(u),
      h.observe(t));
    let w,
      g = l ? Gr(e) : null;
    l && v();
    function v() {
      const p = Gr(e);
      g && !Ow(g, p) && n(), (g = p), (w = requestAnimationFrame(v));
    }
    return (
      n(),
      () => {
        var p;
        c.forEach((m) => {
          i && m.removeEventListener("scroll", n),
            o && m.removeEventListener("resize", n);
        }),
          d == null || d(),
          (p = h) == null || p.disconnect(),
          (h = null),
          l && cancelAnimationFrame(w);
      }
    );
  }
  const sk = MP,
    ak = NP,
    lk = kP,
    uk = LP,
    ck = RP,
    pm = PP,
    dk = OP,
    fk = (e, t, n) => {
      const r = new Map(),
        i = { platform: rk, ...n },
        o = { ...i.platform, _c: r };
      return CP(e, t, { ...i, platform: o });
    };
  var hk = typeof document < "u",
    pk = function () {},
    Ta = hk ? x.useLayoutEffect : pk;
  function ol(e, t) {
    if (e === t) return !0;
    if (typeof e != typeof t) return !1;
    if (typeof e == "function" && e.toString() === t.toString()) return !0;
    let n, r, i;
    if (e && t && typeof e == "object") {
      if (Array.isArray(e)) {
        if (((n = e.length), n !== t.length)) return !1;
        for (r = n; r-- !== 0; ) if (!ol(e[r], t[r])) return !1;
        return !0;
      }
      if (((i = Object.keys(e)), (n = i.length), n !== Object.keys(t).length))
        return !1;
      for (r = n; r-- !== 0; ) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
      for (r = n; r-- !== 0; ) {
        const o = i[r];
        if (!(o === "_owner" && e.$$typeof) && !ol(e[o], t[o])) return !1;
      }
      return !0;
    }
    return e !== e && t !== t;
  }
  function Lw(e) {
    return typeof window > "u"
      ? 1
      : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
  }
  function mm(e, t) {
    const n = Lw(e);
    return Math.round(t * n) / n;
  }
  function Ou(e) {
    const t = x.useRef(e);
    return (
      Ta(() => {
        t.current = e;
      }),
      t
    );
  }
  function mk(e) {
    e === void 0 && (e = {});
    const {
        placement: t = "bottom",
        strategy: n = "absolute",
        middleware: r = [],
        platform: i,
        elements: { reference: o, floating: s } = {},
        transform: a = !0,
        whileElementsMounted: l,
        open: u,
      } = e,
      [c, d] = x.useState({
        x: 0,
        y: 0,
        strategy: n,
        placement: t,
        middlewareData: {},
        isPositioned: !1,
      }),
      [f, h] = x.useState(r);
    ol(f, r) || h(r);
    const [w, g] = x.useState(null),
      [v, p] = x.useState(null),
      m = x.useCallback((A) => {
        A !== P.current && ((P.current = A), g(A));
      }, []),
      y = x.useCallback((A) => {
        A !== k.current && ((k.current = A), p(A));
      }, []),
      S = o || w,
      C = s || v,
      P = x.useRef(null),
      k = x.useRef(null),
      R = x.useRef(c),
      D = l != null,
      L = Ou(l),
      K = Ou(i),
      z = Ou(u),
      J = x.useCallback(() => {
        if (!P.current || !k.current) return;
        const A = { placement: t, strategy: n, middleware: f };
        K.current && (A.platform = K.current),
          fk(P.current, k.current, A).then((N) => {
            const E = { ...N, isPositioned: z.current !== !1 };
            V.current &&
              !ol(R.current, E) &&
              ((R.current = E),
              Ts.flushSync(() => {
                d(E);
              }));
          });
      }, [f, t, n, K, z]);
    Ta(() => {
      u === !1 &&
        R.current.isPositioned &&
        ((R.current.isPositioned = !1), d((A) => ({ ...A, isPositioned: !1 })));
    }, [u]);
    const V = x.useRef(!1);
    Ta(
      () => (
        (V.current = !0),
        () => {
          V.current = !1;
        }
      ),
      []
    ),
      Ta(() => {
        if ((S && (P.current = S), C && (k.current = C), S && C)) {
          if (L.current) return L.current(S, C, J);
          J();
        }
      }, [S, C, J, L, D]);
    const G = x.useMemo(
        () => ({ reference: P, floating: k, setReference: m, setFloating: y }),
        [m, y]
      ),
      Q = x.useMemo(() => ({ reference: S, floating: C }), [S, C]),
      W = x.useMemo(() => {
        const A = { position: n, left: 0, top: 0 };
        if (!Q.floating) return A;
        const N = mm(Q.floating, c.x),
          E = mm(Q.floating, c.y);
        return a
          ? {
              ...A,
              transform: "translate(" + N + "px, " + E + "px)",
              ...(Lw(Q.floating) >= 1.5 && { willChange: "transform" }),
            }
          : { position: n, left: N, top: E };
      }, [n, a, Q.floating, c.x, c.y]);
    return x.useMemo(
      () => ({ ...c, update: J, refs: G, elements: Q, floatingStyles: W }),
      [c, J, G, Q, W]
    );
  }
  const gk = (e) => {
      function t(n) {
        return {}.hasOwnProperty.call(n, "current");
      }
      return {
        name: "arrow",
        options: e,
        fn(n) {
          const { element: r, padding: i } = typeof e == "function" ? e(n) : e;
          return r && t(r)
            ? r.current != null
              ? pm({ element: r.current, padding: i }).fn(n)
              : {}
            : r
            ? pm({ element: r, padding: i }).fn(n)
            : {};
        },
      };
    },
    yk = (e, t) => ({ ...sk(e), options: [e, t] }),
    vk = (e, t) => ({ ...ak(e), options: [e, t] }),
    wk = (e, t) => ({ ...dk(e), options: [e, t] }),
    xk = (e, t) => ({ ...lk(e), options: [e, t] }),
    Sk = (e, t) => ({ ...uk(e), options: [e, t] }),
    Tk = (e, t) => ({ ...ck(e), options: [e, t] }),
    bk = (e, t) => ({ ...gk(e), options: [e, t] });
  var Ek = "Arrow",
    Dw = x.forwardRef((e, t) => {
      const { children: n, width: r = 10, height: i = 5, ...o } = e;
      return b.jsx(mt.svg, {
        ...o,
        ref: t,
        width: r,
        height: i,
        viewBox: "0 0 30 10",
        preserveAspectRatio: "none",
        children: e.asChild
          ? n
          : b.jsx("polygon", { points: "0,0 30,0 15,10" }),
      });
    });
  Dw.displayName = Ek;
  var Ck = Dw;
  function Pk(e) {
    const [t, n] = x.useState(void 0);
    return (
      pr(() => {
        if (e) {
          n({ width: e.offsetWidth, height: e.offsetHeight });
          const r = new ResizeObserver((i) => {
            if (!Array.isArray(i) || !i.length) return;
            const o = i[0];
            let s, a;
            if ("borderBoxSize" in o) {
              const l = o.borderBoxSize,
                u = Array.isArray(l) ? l[0] : l;
              (s = u.inlineSize), (a = u.blockSize);
            } else (s = e.offsetWidth), (a = e.offsetHeight);
            n({ width: s, height: a });
          });
          return r.observe(e, { box: "border-box" }), () => r.unobserve(e);
        } else n(void 0);
      }, [e]),
      t
    );
  }
  var Iw = "Popper",
    [jw, Fw] = Ll(Iw),
    [WD, Vw] = jw(Iw),
    _w = "PopperAnchor",
    Bw = x.forwardRef((e, t) => {
      const { __scopePopper: n, virtualRef: r, ...i } = e,
        o = Vw(_w, n),
        s = x.useRef(null),
        a = Zt(t, s);
      return (
        x.useEffect(() => {
          o.onAnchorChange((r == null ? void 0 : r.current) || s.current);
        }),
        r ? null : b.jsx(mt.div, { ...i, ref: a })
      );
    });
  Bw.displayName = _w;
  var Hf = "PopperContent",
    [kk, Rk] = jw(Hf),
    zw = x.forwardRef((e, t) => {
      var _, X, re, le, ie, ue;
      const {
          __scopePopper: n,
          side: r = "bottom",
          sideOffset: i = 0,
          align: o = "center",
          alignOffset: s = 0,
          arrowPadding: a = 0,
          avoidCollisions: l = !0,
          collisionBoundary: u = [],
          collisionPadding: c = 0,
          sticky: d = "partial",
          hideWhenDetached: f = !1,
          updatePositionStrategy: h = "optimized",
          onPlaced: w,
          ...g
        } = e,
        v = Vw(Hf, n),
        [p, m] = x.useState(null),
        y = Zt(t, (fe) => m(fe)),
        [S, C] = x.useState(null),
        P = Pk(S),
        k = (P == null ? void 0 : P.width) ?? 0,
        R = (P == null ? void 0 : P.height) ?? 0,
        D = r + (o !== "center" ? "-" + o : ""),
        L =
          typeof c == "number"
            ? c
            : { top: 0, right: 0, bottom: 0, left: 0, ...c },
        K = Array.isArray(u) ? u : [u],
        z = K.length > 0,
        J = { padding: L, boundary: K.filter(Mk), altBoundary: z },
        {
          refs: V,
          floatingStyles: G,
          placement: Q,
          isPositioned: W,
          middlewareData: A,
        } = mk({
          strategy: "fixed",
          placement: D,
          whileElementsMounted: (...fe) =>
            ok(...fe, { animationFrame: h === "always" }),
          elements: { reference: v.anchor },
          middleware: [
            yk({ mainAxis: i + R, alignmentAxis: s }),
            l &&
              vk({
                mainAxis: !0,
                crossAxis: !1,
                limiter: d === "partial" ? wk() : void 0,
                ...J,
              }),
            l && xk({ ...J }),
            Sk({
              ...J,
              apply: ({
                elements: fe,
                rects: te,
                availableWidth: De,
                availableHeight: ze,
              }) => {
                const { width: Ge, height: Xe } = te.reference,
                  st = fe.floating.style;
                st.setProperty("--radix-popper-available-width", `${De}px`),
                  st.setProperty("--radix-popper-available-height", `${ze}px`),
                  st.setProperty("--radix-popper-anchor-width", `${Ge}px`),
                  st.setProperty("--radix-popper-anchor-height", `${Xe}px`);
              },
            }),
            S && bk({ element: S, padding: a }),
            Nk({ arrowWidth: k, arrowHeight: R }),
            f && Tk({ strategy: "referenceHidden", ...J }),
          ],
        }),
        [N, E] = Ww(Q),
        T = hr(w);
      pr(() => {
        W && (T == null || T());
      }, [W, T]);
      const O = (_ = A.arrow) == null ? void 0 : _.x,
        F = (X = A.arrow) == null ? void 0 : X.y,
        B = ((re = A.arrow) == null ? void 0 : re.centerOffset) !== 0,
        [H, Y] = x.useState();
      return (
        pr(() => {
          p && Y(window.getComputedStyle(p).zIndex);
        }, [p]),
        b.jsx("div", {
          ref: V.setFloating,
          "data-radix-popper-content-wrapper": "",
          style: {
            ...G,
            transform: W ? G.transform : "translate(0, -200%)",
            minWidth: "max-content",
            zIndex: H,
            "--radix-popper-transform-origin": [
              (le = A.transformOrigin) == null ? void 0 : le.x,
              (ie = A.transformOrigin) == null ? void 0 : ie.y,
            ].join(" "),
            ...(((ue = A.hide) == null ? void 0 : ue.referenceHidden) && {
              visibility: "hidden",
              pointerEvents: "none",
            }),
          },
          dir: e.dir,
          children: b.jsx(kk, {
            scope: n,
            placedSide: N,
            onArrowChange: C,
            arrowX: O,
            arrowY: F,
            shouldHideArrow: B,
            children: b.jsx(mt.div, {
              "data-side": N,
              "data-align": E,
              ...g,
              ref: y,
              style: { ...g.style, animation: W ? void 0 : "none" },
            }),
          }),
        })
      );
    });
  zw.displayName = Hf;
  var $w = "PopperArrow",
    Ak = { top: "bottom", right: "left", bottom: "top", left: "right" },
    Uw = x.forwardRef(function (t, n) {
      const { __scopePopper: r, ...i } = t,
        o = Rk($w, r),
        s = Ak[o.placedSide];
      return b.jsx("span", {
        ref: o.onArrowChange,
        style: {
          position: "absolute",
          left: o.arrowX,
          top: o.arrowY,
          [s]: 0,
          transformOrigin: {
            top: "",
            right: "0 0",
            bottom: "center 0",
            left: "100% 0",
          }[o.placedSide],
          transform: {
            top: "translateY(100%)",
            right: "translateY(50%) rotate(90deg) translateX(-50%)",
            bottom: "rotate(180deg)",
            left: "translateY(50%) rotate(-90deg) translateX(50%)",
          }[o.placedSide],
          visibility: o.shouldHideArrow ? "hidden" : void 0,
        },
        children: b.jsx(Ck, {
          ...i,
          ref: n,
          style: { ...i.style, display: "block" },
        }),
      });
    });
  Uw.displayName = $w;
  function Mk(e) {
    return e !== null;
  }
  var Nk = (e) => ({
    name: "transformOrigin",
    options: e,
    fn(t) {
      var v, p, m;
      const { placement: n, rects: r, middlewareData: i } = t,
        s = ((v = i.arrow) == null ? void 0 : v.centerOffset) !== 0,
        a = s ? 0 : e.arrowWidth,
        l = s ? 0 : e.arrowHeight,
        [u, c] = Ww(n),
        d = { start: "0%", center: "50%", end: "100%" }[c],
        f = (((p = i.arrow) == null ? void 0 : p.x) ?? 0) + a / 2,
        h = (((m = i.arrow) == null ? void 0 : m.y) ?? 0) + l / 2;
      let w = "",
        g = "";
      return (
        u === "bottom"
          ? ((w = s ? d : `${f}px`), (g = `${-l}px`))
          : u === "top"
          ? ((w = s ? d : `${f}px`), (g = `${r.floating.height + l}px`))
          : u === "right"
          ? ((w = `${-l}px`), (g = s ? d : `${h}px`))
          : u === "left" &&
            ((w = `${r.floating.width + l}px`), (g = s ? d : `${h}px`)),
        { data: { x: w, y: g } }
      );
    },
  });
  function Ww(e) {
    const [t, n = "center"] = e.split("-");
    return [t, n];
  }
  var Ok = Bw,
    Lk = zw,
    Dk = Uw,
    [_l, HD] = Ll("Tooltip", [Fw]),
    Kf = Fw(),
    Hw = "TooltipProvider",
    Ik = 700,
    gm = "tooltip.open",
    [jk, Kw] = _l(Hw),
    Yw = (e) => {
      const {
          __scopeTooltip: t,
          delayDuration: n = Ik,
          skipDelayDuration: r = 300,
          disableHoverableContent: i = !1,
          children: o,
        } = e,
        s = x.useRef(!0),
        a = x.useRef(!1),
        l = x.useRef(0);
      return (
        x.useEffect(() => {
          const u = l.current;
          return () => window.clearTimeout(u);
        }, []),
        b.jsx(jk, {
          scope: t,
          isOpenDelayedRef: s,
          delayDuration: n,
          onOpen: x.useCallback(() => {
            window.clearTimeout(l.current), (s.current = !1);
          }, []),
          onClose: x.useCallback(() => {
            window.clearTimeout(l.current),
              (l.current = window.setTimeout(() => (s.current = !0), r));
          }, [r]),
          isPointerInTransitRef: a,
          onPointerInTransitChange: x.useCallback((u) => {
            a.current = u;
          }, []),
          disableHoverableContent: i,
          children: o,
        })
      );
    };
  Yw.displayName = Hw;
  var Qw = "Tooltip",
    [KD, Bl] = _l(Qw),
    nd = "TooltipTrigger",
    Fk = x.forwardRef((e, t) => {
      const { __scopeTooltip: n, ...r } = e,
        i = Bl(nd, n),
        o = Kw(nd, n),
        s = Kf(n),
        a = x.useRef(null),
        l = Zt(t, a, i.onTriggerChange),
        u = x.useRef(!1),
        c = x.useRef(!1),
        d = x.useCallback(() => (u.current = !1), []);
      return (
        x.useEffect(
          () => () => document.removeEventListener("pointerup", d),
          [d]
        ),
        b.jsx(Ok, {
          asChild: !0,
          ...s,
          children: b.jsx(mt.button, {
            "aria-describedby": i.open ? i.contentId : void 0,
            "data-state": i.stateAttribute,
            ...r,
            ref: l,
            onPointerMove: Oe(e.onPointerMove, (f) => {
              f.pointerType !== "touch" &&
                !c.current &&
                !o.isPointerInTransitRef.current &&
                (i.onTriggerEnter(), (c.current = !0));
            }),
            onPointerLeave: Oe(e.onPointerLeave, () => {
              i.onTriggerLeave(), (c.current = !1);
            }),
            onPointerDown: Oe(e.onPointerDown, () => {
              i.open && i.onClose(),
                (u.current = !0),
                document.addEventListener("pointerup", d, { once: !0 });
            }),
            onFocus: Oe(e.onFocus, () => {
              u.current || i.onOpen();
            }),
            onBlur: Oe(e.onBlur, i.onClose),
            onClick: Oe(e.onClick, i.onClose),
          }),
        })
      );
    });
  Fk.displayName = nd;
  var Vk = "TooltipPortal",
    [YD, _k] = _l(Vk, { forceMount: void 0 }),
    Yi = "TooltipContent",
    Gw = x.forwardRef((e, t) => {
      const n = _k(Yi, e.__scopeTooltip),
        { forceMount: r = n.forceMount, side: i = "top", ...o } = e,
        s = Bl(Yi, e.__scopeTooltip);
      return b.jsx(Lf, {
        present: r || s.open,
        children: s.disableHoverableContent
          ? b.jsx(Xw, { side: i, ...o, ref: t })
          : b.jsx(Bk, { side: i, ...o, ref: t }),
      });
    }),
    Bk = x.forwardRef((e, t) => {
      const n = Bl(Yi, e.__scopeTooltip),
        r = Kw(Yi, e.__scopeTooltip),
        i = x.useRef(null),
        o = Zt(t, i),
        [s, a] = x.useState(null),
        { trigger: l, onClose: u } = n,
        c = i.current,
        { onPointerInTransitChange: d } = r,
        f = x.useCallback(() => {
          a(null), d(!1);
        }, [d]),
        h = x.useCallback(
          (w, g) => {
            const v = w.currentTarget,
              p = { x: w.clientX, y: w.clientY },
              m = Hk(p, v.getBoundingClientRect()),
              y = Kk(p, m),
              S = Yk(g.getBoundingClientRect()),
              C = Gk([...y, ...S]);
            a(C), d(!0);
          },
          [d]
        );
      return (
        x.useEffect(() => () => f(), [f]),
        x.useEffect(() => {
          if (l && c) {
            const w = (v) => h(v, c),
              g = (v) => h(v, l);
            return (
              l.addEventListener("pointerleave", w),
              c.addEventListener("pointerleave", g),
              () => {
                l.removeEventListener("pointerleave", w),
                  c.removeEventListener("pointerleave", g);
              }
            );
          }
        }, [l, c, h, f]),
        x.useEffect(() => {
          if (s) {
            const w = (g) => {
              const v = g.target,
                p = { x: g.clientX, y: g.clientY },
                m =
                  (l == null ? void 0 : l.contains(v)) ||
                  (c == null ? void 0 : c.contains(v)),
                y = !Qk(p, s);
              m ? f() : y && (f(), u());
            };
            return (
              document.addEventListener("pointermove", w),
              () => document.removeEventListener("pointermove", w)
            );
          }
        }, [l, c, s, u, f]),
        b.jsx(Xw, { ...e, ref: o })
      );
    }),
    [zk, $k] = _l(Qw, { isInside: !1 }),
    Uk = iE("TooltipContent"),
    Xw = x.forwardRef((e, t) => {
      const {
          __scopeTooltip: n,
          children: r,
          "aria-label": i,
          onEscapeKeyDown: o,
          onPointerDownOutside: s,
          ...a
        } = e,
        l = Bl(Yi, n),
        u = Kf(n),
        { onClose: c } = l;
      return (
        x.useEffect(
          () => (
            document.addEventListener(gm, c),
            () => document.removeEventListener(gm, c)
          ),
          [c]
        ),
        x.useEffect(() => {
          if (l.trigger) {
            const d = (f) => {
              const h = f.target;
              h != null && h.contains(l.trigger) && c();
            };
            return (
              window.addEventListener("scroll", d, { capture: !0 }),
              () => window.removeEventListener("scroll", d, { capture: !0 })
            );
          }
        }, [l.trigger, c]),
        b.jsx(Of, {
          asChild: !0,
          disableOutsidePointerEvents: !1,
          onEscapeKeyDown: o,
          onPointerDownOutside: s,
          onFocusOutside: (d) => d.preventDefault(),
          onDismiss: c,
          children: b.jsxs(Lk, {
            "data-state": l.stateAttribute,
            ...u,
            ...a,
            ref: t,
            style: {
              ...a.style,
              "--radix-tooltip-content-transform-origin":
                "var(--radix-popper-transform-origin)",
              "--radix-tooltip-content-available-width":
                "var(--radix-popper-available-width)",
              "--radix-tooltip-content-available-height":
                "var(--radix-popper-available-height)",
              "--radix-tooltip-trigger-width":
                "var(--radix-popper-anchor-width)",
              "--radix-tooltip-trigger-height":
                "var(--radix-popper-anchor-height)",
            },
            children: [
              b.jsx(Uk, { children: r }),
              b.jsx(zk, {
                scope: n,
                isInside: !0,
                children: b.jsx(AE, {
                  id: l.contentId,
                  role: "tooltip",
                  children: i || r,
                }),
              }),
            ],
          }),
        })
      );
    });
  Gw.displayName = Yi;
  var qw = "TooltipArrow",
    Wk = x.forwardRef((e, t) => {
      const { __scopeTooltip: n, ...r } = e,
        i = Kf(n);
      return $k(qw, n).isInside ? null : b.jsx(Dk, { ...i, ...r, ref: t });
    });
  Wk.displayName = qw;
  function Hk(e, t) {
    const n = Math.abs(t.top - e.y),
      r = Math.abs(t.bottom - e.y),
      i = Math.abs(t.right - e.x),
      o = Math.abs(t.left - e.x);
    switch (Math.min(n, r, i, o)) {
      case o:
        return "left";
      case i:
        return "right";
      case n:
        return "top";
      case r:
        return "bottom";
      default:
        throw new Error("unreachable");
    }
  }
  function Kk(e, t, n = 5) {
    const r = [];
    switch (t) {
      case "top":
        r.push({ x: e.x - n, y: e.y + n }, { x: e.x + n, y: e.y + n });
        break;
      case "bottom":
        r.push({ x: e.x - n, y: e.y - n }, { x: e.x + n, y: e.y - n });
        break;
      case "left":
        r.push({ x: e.x + n, y: e.y - n }, { x: e.x + n, y: e.y + n });
        break;
      case "right":
        r.push({ x: e.x - n, y: e.y - n }, { x: e.x - n, y: e.y + n });
        break;
    }
    return r;
  }
  function Yk(e) {
    const { top: t, right: n, bottom: r, left: i } = e;
    return [
      { x: i, y: t },
      { x: n, y: t },
      { x: n, y: r },
      { x: i, y: r },
    ];
  }
  function Qk(e, t) {
    const { x: n, y: r } = e;
    let i = !1;
    for (let o = 0, s = t.length - 1; o < t.length; s = o++) {
      const a = t[o],
        l = t[s],
        u = a.x,
        c = a.y,
        d = l.x,
        f = l.y;
      c > r != f > r && n < ((d - u) * (r - c)) / (f - c) + u && (i = !i);
    }
    return i;
  }
  function Gk(e) {
    const t = e.slice();
    return (
      t.sort((n, r) =>
        n.x < r.x ? -1 : n.x > r.x ? 1 : n.y < r.y ? -1 : n.y > r.y ? 1 : 0
      ),
      Xk(t)
    );
  }
  function Xk(e) {
    if (e.length <= 1) return e.slice();
    const t = [];
    for (let r = 0; r < e.length; r++) {
      const i = e[r];
      for (; t.length >= 2; ) {
        const o = t[t.length - 1],
          s = t[t.length - 2];
        if ((o.x - s.x) * (i.y - s.y) >= (o.y - s.y) * (i.x - s.x)) t.pop();
        else break;
      }
      t.push(i);
    }
    t.pop();
    const n = [];
    for (let r = e.length - 1; r >= 0; r--) {
      const i = e[r];
      for (; n.length >= 2; ) {
        const o = n[n.length - 1],
          s = n[n.length - 2];
        if ((o.x - s.x) * (i.y - s.y) >= (o.y - s.y) * (i.x - s.x)) n.pop();
        else break;
      }
      n.push(i);
    }
    return (
      n.pop(),
      t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y
        ? t
        : t.concat(n)
    );
  }
  var qk = Yw,
    Zw = Gw;
  const Zk = qk,
    Jk = x.forwardRef(({ className: e, sideOffset: t = 4, ...n }, r) =>
      b.jsx(Zw, {
        ref: r,
        sideOffset: t,
        className: Zr(
          "z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
          e
        ),
        ...n,
      })
    );
  Jk.displayName = Zw.displayName;
  var zl = class {
      constructor() {
        (this.listeners = new Set()),
          (this.subscribe = this.subscribe.bind(this));
      }
      subscribe(e) {
        return (
          this.listeners.add(e),
          this.onSubscribe(),
          () => {
            this.listeners.delete(e), this.onUnsubscribe();
          }
        );
      }
      hasListeners() {
        return this.listeners.size > 0;
      }
      onSubscribe() {}
      onUnsubscribe() {}
    },
    $l = typeof window > "u" || "Deno" in globalThis;
  function $t() {}
  function eR(e, t) {
    return typeof e == "function" ? e(t) : e;
  }
  function tR(e) {
    return typeof e == "number" && e >= 0 && e !== 1 / 0;
  }
  function nR(e, t) {
    return Math.max(e + (t || 0) - Date.now(), 0);
  }
  function rd(e, t) {
    return typeof e == "function" ? e(t) : e;
  }
  function rR(e, t) {
    return typeof e == "function" ? e(t) : e;
  }
  function ym(e, t) {
    const {
      type: n = "all",
      exact: r,
      fetchStatus: i,
      predicate: o,
      queryKey: s,
      stale: a,
    } = e;
    if (s) {
      if (r) {
        if (t.queryHash !== Yf(s, t.options)) return !1;
      } else if (!us(t.queryKey, s)) return !1;
    }
    if (n !== "all") {
      const l = t.isActive();
      if ((n === "active" && !l) || (n === "inactive" && l)) return !1;
    }
    return !(
      (typeof a == "boolean" && t.isStale() !== a) ||
      (i && i !== t.state.fetchStatus) ||
      (o && !o(t))
    );
  }
  function vm(e, t) {
    const { exact: n, status: r, predicate: i, mutationKey: o } = e;
    if (o) {
      if (!t.options.mutationKey) return !1;
      if (n) {
        if (ls(t.options.mutationKey) !== ls(o)) return !1;
      } else if (!us(t.options.mutationKey, o)) return !1;
    }
    return !((r && t.state.status !== r) || (i && !i(t)));
  }
  function Yf(e, t) {
    return ((t == null ? void 0 : t.queryKeyHashFn) || ls)(e);
  }
  function ls(e) {
    return JSON.stringify(e, (t, n) =>
      id(n)
        ? Object.keys(n)
            .sort()
            .reduce((r, i) => ((r[i] = n[i]), r), {})
        : n
    );
  }
  function us(e, t) {
    return e === t
      ? !0
      : typeof e != typeof t
      ? !1
      : e && t && typeof e == "object" && typeof t == "object"
      ? Object.keys(t).every((n) => us(e[n], t[n]))
      : !1;
  }
  function Jw(e, t) {
    if (e === t) return e;
    const n = wm(e) && wm(t);
    if (n || (id(e) && id(t))) {
      const r = n ? e : Object.keys(e),
        i = r.length,
        o = n ? t : Object.keys(t),
        s = o.length,
        a = n ? [] : {},
        l = new Set(r);
      let u = 0;
      for (let c = 0; c < s; c++) {
        const d = n ? c : o[c];
        ((!n && l.has(d)) || n) && e[d] === void 0 && t[d] === void 0
          ? ((a[d] = void 0), u++)
          : ((a[d] = Jw(e[d], t[d])), a[d] === e[d] && e[d] !== void 0 && u++);
      }
      return i === s && u === i ? e : a;
    }
    return t;
  }
  function wm(e) {
    return Array.isArray(e) && e.length === Object.keys(e).length;
  }
  function id(e) {
    if (!xm(e)) return !1;
    const t = e.constructor;
    if (t === void 0) return !0;
    const n = t.prototype;
    return !(
      !xm(n) ||
      !n.hasOwnProperty("isPrototypeOf") ||
      Object.getPrototypeOf(e) !== Object.prototype
    );
  }
  function xm(e) {
    return Object.prototype.toString.call(e) === "[object Object]";
  }
  function iR(e) {
    return new Promise((t) => {
      setTimeout(t, e);
    });
  }
  function oR(e, t, n) {
    return typeof n.structuralSharing == "function"
      ? n.structuralSharing(e, t)
      : n.structuralSharing !== !1
      ? Jw(e, t)
      : t;
  }
  function sR(e, t, n = 0) {
    const r = [...e, t];
    return n && r.length > n ? r.slice(1) : r;
  }
  function aR(e, t, n = 0) {
    const r = [t, ...e];
    return n && r.length > n ? r.slice(0, -1) : r;
  }
  var Qf = Symbol();
  function ex(e, t) {
    return !e.queryFn && t != null && t.initialPromise
      ? () => t.initialPromise
      : !e.queryFn || e.queryFn === Qf
      ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`))
      : e.queryFn;
  }
  var Ir,
    Qn,
    Ni,
    py,
    lR =
      ((py = class extends zl {
        constructor() {
          super();
          se(this, Ir);
          se(this, Qn);
          se(this, Ni);
          Z(this, Ni, (t) => {
            if (!$l && window.addEventListener) {
              const n = () => t();
              return (
                window.addEventListener("visibilitychange", n, !1),
                () => {
                  window.removeEventListener("visibilitychange", n);
                }
              );
            }
          });
        }
        onSubscribe() {
          M(this, Qn) || this.setEventListener(M(this, Ni));
        }
        onUnsubscribe() {
          var t;
          this.hasListeners() ||
            ((t = M(this, Qn)) == null || t.call(this), Z(this, Qn, void 0));
        }
        setEventListener(t) {
          var n;
          Z(this, Ni, t),
            (n = M(this, Qn)) == null || n.call(this),
            Z(
              this,
              Qn,
              t((r) => {
                typeof r == "boolean" ? this.setFocused(r) : this.onFocus();
              })
            );
        }
        setFocused(t) {
          M(this, Ir) !== t && (Z(this, Ir, t), this.onFocus());
        }
        onFocus() {
          const t = this.isFocused();
          this.listeners.forEach((n) => {
            n(t);
          });
        }
        isFocused() {
          var t;
          return typeof M(this, Ir) == "boolean"
            ? M(this, Ir)
            : ((t = globalThis.document) == null
                ? void 0
                : t.visibilityState) !== "hidden";
        }
      }),
      (Ir = new WeakMap()),
      (Qn = new WeakMap()),
      (Ni = new WeakMap()),
      py),
    tx = new lR(),
    Oi,
    Gn,
    Li,
    my,
    uR =
      ((my = class extends zl {
        constructor() {
          super();
          se(this, Oi, !0);
          se(this, Gn);
          se(this, Li);
          Z(this, Li, (t) => {
            if (!$l && window.addEventListener) {
              const n = () => t(!0),
                r = () => t(!1);
              return (
                window.addEventListener("online", n, !1),
                window.addEventListener("offline", r, !1),
                () => {
                  window.removeEventListener("online", n),
                    window.removeEventListener("offline", r);
                }
              );
            }
          });
        }
        onSubscribe() {
          M(this, Gn) || this.setEventListener(M(this, Li));
        }
        onUnsubscribe() {
          var t;
          this.hasListeners() ||
            ((t = M(this, Gn)) == null || t.call(this), Z(this, Gn, void 0));
        }
        setEventListener(t) {
          var n;
          Z(this, Li, t),
            (n = M(this, Gn)) == null || n.call(this),
            Z(this, Gn, t(this.setOnline.bind(this)));
        }
        setOnline(t) {
          M(this, Oi) !== t &&
            (Z(this, Oi, t),
            this.listeners.forEach((r) => {
              r(t);
            }));
        }
        isOnline() {
          return M(this, Oi);
        }
      }),
      (Oi = new WeakMap()),
      (Gn = new WeakMap()),
      (Li = new WeakMap()),
      my),
    sl = new uR();
  function cR() {
    let e, t;
    const n = new Promise((i, o) => {
      (e = i), (t = o);
    });
    (n.status = "pending"), n.catch(() => {});
    function r(i) {
      Object.assign(n, i), delete n.resolve, delete n.reject;
    }
    return (
      (n.resolve = (i) => {
        r({ status: "fulfilled", value: i }), e(i);
      }),
      (n.reject = (i) => {
        r({ status: "rejected", reason: i }), t(i);
      }),
      n
    );
  }
  function dR(e) {
    return Math.min(1e3 * 2 ** e, 3e4);
  }
  function nx(e) {
    return (e ?? "online") === "online" ? sl.isOnline() : !0;
  }
  var rx = class extends Error {
    constructor(e) {
      super("CancelledError"),
        (this.revert = e == null ? void 0 : e.revert),
        (this.silent = e == null ? void 0 : e.silent);
    }
  };
  function Lu(e) {
    return e instanceof rx;
  }
  function ix(e) {
    let t = !1,
      n = 0,
      r = !1,
      i;
    const o = cR(),
      s = (g) => {
        var v;
        r || (f(new rx(g)), (v = e.abort) == null || v.call(e));
      },
      a = () => {
        t = !0;
      },
      l = () => {
        t = !1;
      },
      u = () =>
        tx.isFocused() &&
        (e.networkMode === "always" || sl.isOnline()) &&
        e.canRun(),
      c = () => nx(e.networkMode) && e.canRun(),
      d = (g) => {
        var v;
        r ||
          ((r = !0),
          (v = e.onSuccess) == null || v.call(e, g),
          i == null || i(),
          o.resolve(g));
      },
      f = (g) => {
        var v;
        r ||
          ((r = !0),
          (v = e.onError) == null || v.call(e, g),
          i == null || i(),
          o.reject(g));
      },
      h = () =>
        new Promise((g) => {
          var v;
          (i = (p) => {
            (r || u()) && g(p);
          }),
            (v = e.onPause) == null || v.call(e);
        }).then(() => {
          var g;
          (i = void 0), r || (g = e.onContinue) == null || g.call(e);
        }),
      w = () => {
        if (r) return;
        let g;
        const v = n === 0 ? e.initialPromise : void 0;
        try {
          g = v ?? e.fn();
        } catch (p) {
          g = Promise.reject(p);
        }
        Promise.resolve(g)
          .then(d)
          .catch((p) => {
            var P;
            if (r) return;
            const m = e.retry ?? ($l ? 0 : 3),
              y = e.retryDelay ?? dR,
              S = typeof y == "function" ? y(n, p) : y,
              C =
                m === !0 ||
                (typeof m == "number" && n < m) ||
                (typeof m == "function" && m(n, p));
            if (t || !C) {
              f(p);
              return;
            }
            n++,
              (P = e.onFail) == null || P.call(e, n, p),
              iR(S)
                .then(() => (u() ? void 0 : h()))
                .then(() => {
                  t ? f(p) : w();
                });
          });
      };
    return {
      promise: o,
      cancel: s,
      continue: () => (i == null || i(), o),
      cancelRetry: a,
      continueRetry: l,
      canStart: c,
      start: () => (c() ? w() : h().then(w), o),
    };
  }
  var fR = (e) => setTimeout(e, 0);
  function hR() {
    let e = [],
      t = 0,
      n = (a) => {
        a();
      },
      r = (a) => {
        a();
      },
      i = fR;
    const o = (a) => {
        t
          ? e.push(a)
          : i(() => {
              n(a);
            });
      },
      s = () => {
        const a = e;
        (e = []),
          a.length &&
            i(() => {
              r(() => {
                a.forEach((l) => {
                  n(l);
                });
              });
            });
      };
    return {
      batch: (a) => {
        let l;
        t++;
        try {
          l = a();
        } finally {
          t--, t || s();
        }
        return l;
      },
      batchCalls:
        (a) =>
        (...l) => {
          o(() => {
            a(...l);
          });
        },
      schedule: o,
      setNotifyFunction: (a) => {
        n = a;
      },
      setBatchNotifyFunction: (a) => {
        r = a;
      },
      setScheduler: (a) => {
        i = a;
      },
    };
  }
  var et = hR(),
    jr,
    gy,
    ox =
      ((gy = class {
        constructor() {
          se(this, jr);
        }
        destroy() {
          this.clearGcTimeout();
        }
        scheduleGc() {
          this.clearGcTimeout(),
            tR(this.gcTime) &&
              Z(
                this,
                jr,
                setTimeout(() => {
                  this.optionalRemove();
                }, this.gcTime)
              );
        }
        updateGcTime(e) {
          this.gcTime = Math.max(
            this.gcTime || 0,
            e ?? ($l ? 1 / 0 : 5 * 60 * 1e3)
          );
        }
        clearGcTimeout() {
          M(this, jr) && (clearTimeout(M(this, jr)), Z(this, jr, void 0));
        }
      }),
      (jr = new WeakMap()),
      gy),
    Di,
    Fr,
    Ct,
    Vr,
    He,
    ms,
    _r,
    Ut,
    wn,
    yy,
    pR =
      ((yy = class extends ox {
        constructor(t) {
          super();
          se(this, Ut);
          se(this, Di);
          se(this, Fr);
          se(this, Ct);
          se(this, Vr);
          se(this, He);
          se(this, ms);
          se(this, _r);
          Z(this, _r, !1),
            Z(this, ms, t.defaultOptions),
            this.setOptions(t.options),
            (this.observers = []),
            Z(this, Vr, t.client),
            Z(this, Ct, M(this, Vr).getQueryCache()),
            (this.queryKey = t.queryKey),
            (this.queryHash = t.queryHash),
            Z(this, Di, gR(this.options)),
            (this.state = t.state ?? M(this, Di)),
            this.scheduleGc();
        }
        get meta() {
          return this.options.meta;
        }
        get promise() {
          var t;
          return (t = M(this, He)) == null ? void 0 : t.promise;
        }
        setOptions(t) {
          (this.options = { ...M(this, ms), ...t }),
            this.updateGcTime(this.options.gcTime);
        }
        optionalRemove() {
          !this.observers.length &&
            this.state.fetchStatus === "idle" &&
            M(this, Ct).remove(this);
        }
        setData(t, n) {
          const r = oR(this.state.data, t, this.options);
          return (
            $e(this, Ut, wn).call(this, {
              data: r,
              type: "success",
              dataUpdatedAt: n == null ? void 0 : n.updatedAt,
              manual: n == null ? void 0 : n.manual,
            }),
            r
          );
        }
        setState(t, n) {
          $e(this, Ut, wn).call(this, {
            type: "setState",
            state: t,
            setStateOptions: n,
          });
        }
        cancel(t) {
          var r, i;
          const n = (r = M(this, He)) == null ? void 0 : r.promise;
          return (
            (i = M(this, He)) == null || i.cancel(t),
            n ? n.then($t).catch($t) : Promise.resolve()
          );
        }
        destroy() {
          super.destroy(), this.cancel({ silent: !0 });
        }
        reset() {
          this.destroy(), this.setState(M(this, Di));
        }
        isActive() {
          return this.observers.some((t) => rR(t.options.enabled, this) !== !1);
        }
        isDisabled() {
          return this.getObserversCount() > 0
            ? !this.isActive()
            : this.options.queryFn === Qf ||
                this.state.dataUpdateCount + this.state.errorUpdateCount === 0;
        }
        isStatic() {
          return this.getObserversCount() > 0
            ? this.observers.some(
                (t) => rd(t.options.staleTime, this) === "static"
              )
            : !1;
        }
        isStale() {
          return this.getObserversCount() > 0
            ? this.observers.some((t) => t.getCurrentResult().isStale)
            : this.state.data === void 0 || this.state.isInvalidated;
        }
        isStaleByTime(t = 0) {
          return this.state.data === void 0
            ? !0
            : t === "static"
            ? !1
            : this.state.isInvalidated
            ? !0
            : !nR(this.state.dataUpdatedAt, t);
        }
        onFocus() {
          var n;
          const t = this.observers.find((r) => r.shouldFetchOnWindowFocus());
          t == null || t.refetch({ cancelRefetch: !1 }),
            (n = M(this, He)) == null || n.continue();
        }
        onOnline() {
          var n;
          const t = this.observers.find((r) => r.shouldFetchOnReconnect());
          t == null || t.refetch({ cancelRefetch: !1 }),
            (n = M(this, He)) == null || n.continue();
        }
        addObserver(t) {
          this.observers.includes(t) ||
            (this.observers.push(t),
            this.clearGcTimeout(),
            M(this, Ct).notify({
              type: "observerAdded",
              query: this,
              observer: t,
            }));
        }
        removeObserver(t) {
          this.observers.includes(t) &&
            ((this.observers = this.observers.filter((n) => n !== t)),
            this.observers.length ||
              (M(this, He) &&
                (M(this, _r)
                  ? M(this, He).cancel({ revert: !0 })
                  : M(this, He).cancelRetry()),
              this.scheduleGc()),
            M(this, Ct).notify({
              type: "observerRemoved",
              query: this,
              observer: t,
            }));
        }
        getObserversCount() {
          return this.observers.length;
        }
        invalidate() {
          this.state.isInvalidated ||
            $e(this, Ut, wn).call(this, { type: "invalidate" });
        }
        fetch(t, n) {
          var u, c, d;
          if (this.state.fetchStatus !== "idle") {
            if (this.state.data !== void 0 && n != null && n.cancelRefetch)
              this.cancel({ silent: !0 });
            else if (M(this, He))
              return M(this, He).continueRetry(), M(this, He).promise;
          }
          if ((t && this.setOptions(t), !this.options.queryFn)) {
            const f = this.observers.find((h) => h.options.queryFn);
            f && this.setOptions(f.options);
          }
          const r = new AbortController(),
            i = (f) => {
              Object.defineProperty(f, "signal", {
                enumerable: !0,
                get: () => (Z(this, _r, !0), r.signal),
              });
            },
            o = () => {
              const f = ex(this.options, n),
                w = (() => {
                  const g = {
                    client: M(this, Vr),
                    queryKey: this.queryKey,
                    meta: this.meta,
                  };
                  return i(g), g;
                })();
              return (
                Z(this, _r, !1),
                this.options.persister
                  ? this.options.persister(f, w, this)
                  : f(w)
              );
            },
            a = (() => {
              const f = {
                fetchOptions: n,
                options: this.options,
                queryKey: this.queryKey,
                client: M(this, Vr),
                state: this.state,
                fetchFn: o,
              };
              return i(f), f;
            })();
          (u = this.options.behavior) == null || u.onFetch(a, this),
            Z(this, Fr, this.state),
            (this.state.fetchStatus === "idle" ||
              this.state.fetchMeta !==
                ((c = a.fetchOptions) == null ? void 0 : c.meta)) &&
              $e(this, Ut, wn).call(this, {
                type: "fetch",
                meta: (d = a.fetchOptions) == null ? void 0 : d.meta,
              });
          const l = (f) => {
            var h, w, g, v;
            (Lu(f) && f.silent) ||
              $e(this, Ut, wn).call(this, { type: "error", error: f }),
              Lu(f) ||
                ((w = (h = M(this, Ct).config).onError) == null ||
                  w.call(h, f, this),
                (v = (g = M(this, Ct).config).onSettled) == null ||
                  v.call(g, this.state.data, f, this)),
              this.scheduleGc();
          };
          return (
            Z(
              this,
              He,
              ix({
                initialPromise: n == null ? void 0 : n.initialPromise,
                fn: a.fetchFn,
                abort: r.abort.bind(r),
                onSuccess: (f) => {
                  var h, w, g, v;
                  if (f === void 0) {
                    l(new Error(`${this.queryHash} data is undefined`));
                    return;
                  }
                  try {
                    this.setData(f);
                  } catch (p) {
                    l(p);
                    return;
                  }
                  (w = (h = M(this, Ct).config).onSuccess) == null ||
                    w.call(h, f, this),
                    (v = (g = M(this, Ct).config).onSettled) == null ||
                      v.call(g, f, this.state.error, this),
                    this.scheduleGc();
                },
                onError: l,
                onFail: (f, h) => {
                  $e(this, Ut, wn).call(this, {
                    type: "failed",
                    failureCount: f,
                    error: h,
                  });
                },
                onPause: () => {
                  $e(this, Ut, wn).call(this, { type: "pause" });
                },
                onContinue: () => {
                  $e(this, Ut, wn).call(this, { type: "continue" });
                },
                retry: a.options.retry,
                retryDelay: a.options.retryDelay,
                networkMode: a.options.networkMode,
                canRun: () => !0,
              })
            ),
            M(this, He).start()
          );
        }
      }),
      (Di = new WeakMap()),
      (Fr = new WeakMap()),
      (Ct = new WeakMap()),
      (Vr = new WeakMap()),
      (He = new WeakMap()),
      (ms = new WeakMap()),
      (_r = new WeakMap()),
      (Ut = new WeakSet()),
      (wn = function (t) {
        const n = (r) => {
          switch (t.type) {
            case "failed":
              return {
                ...r,
                fetchFailureCount: t.failureCount,
                fetchFailureReason: t.error,
              };
            case "pause":
              return { ...r, fetchStatus: "paused" };
            case "continue":
              return { ...r, fetchStatus: "fetching" };
            case "fetch":
              return {
                ...r,
                ...mR(r.data, this.options),
                fetchMeta: t.meta ?? null,
              };
            case "success":
              return (
                Z(this, Fr, void 0),
                {
                  ...r,
                  data: t.data,
                  dataUpdateCount: r.dataUpdateCount + 1,
                  dataUpdatedAt: t.dataUpdatedAt ?? Date.now(),
                  error: null,
                  isInvalidated: !1,
                  status: "success",
                  ...(!t.manual && {
                    fetchStatus: "idle",
                    fetchFailureCount: 0,
                    fetchFailureReason: null,
                  }),
                }
              );
            case "error":
              const i = t.error;
              return Lu(i) && i.revert && M(this, Fr)
                ? { ...M(this, Fr), fetchStatus: "idle" }
                : {
                    ...r,
                    error: i,
                    errorUpdateCount: r.errorUpdateCount + 1,
                    errorUpdatedAt: Date.now(),
                    fetchFailureCount: r.fetchFailureCount + 1,
                    fetchFailureReason: i,
                    fetchStatus: "idle",
                    status: "error",
                  };
            case "invalidate":
              return { ...r, isInvalidated: !0 };
            case "setState":
              return { ...r, ...t.state };
          }
        };
        (this.state = n(this.state)),
          et.batch(() => {
            this.observers.forEach((r) => {
              r.onQueryUpdate();
            }),
              M(this, Ct).notify({ query: this, type: "updated", action: t });
          });
      }),
      yy);
  function mR(e, t) {
    return {
      fetchFailureCount: 0,
      fetchFailureReason: null,
      fetchStatus: nx(t.networkMode) ? "fetching" : "paused",
      ...(e === void 0 && { error: null, status: "pending" }),
    };
  }
  function gR(e) {
    const t =
        typeof e.initialData == "function" ? e.initialData() : e.initialData,
      n = t !== void 0,
      r = n
        ? typeof e.initialDataUpdatedAt == "function"
          ? e.initialDataUpdatedAt()
          : e.initialDataUpdatedAt
        : 0;
    return {
      data: t,
      dataUpdateCount: 0,
      dataUpdatedAt: n ? r ?? Date.now() : 0,
      error: null,
      errorUpdateCount: 0,
      errorUpdatedAt: 0,
      fetchFailureCount: 0,
      fetchFailureReason: null,
      fetchMeta: null,
      isInvalidated: !1,
      status: n ? "success" : "pending",
      fetchStatus: "idle",
    };
  }
  var sn,
    vy,
    yR =
      ((vy = class extends zl {
        constructor(t = {}) {
          super();
          se(this, sn);
          (this.config = t), Z(this, sn, new Map());
        }
        build(t, n, r) {
          const i = n.queryKey,
            o = n.queryHash ?? Yf(i, n);
          let s = this.get(o);
          return (
            s ||
              ((s = new pR({
                client: t,
                queryKey: i,
                queryHash: o,
                options: t.defaultQueryOptions(n),
                state: r,
                defaultOptions: t.getQueryDefaults(i),
              })),
              this.add(s)),
            s
          );
        }
        add(t) {
          M(this, sn).has(t.queryHash) ||
            (M(this, sn).set(t.queryHash, t),
            this.notify({ type: "added", query: t }));
        }
        remove(t) {
          const n = M(this, sn).get(t.queryHash);
          n &&
            (t.destroy(),
            n === t && M(this, sn).delete(t.queryHash),
            this.notify({ type: "removed", query: t }));
        }
        clear() {
          et.batch(() => {
            this.getAll().forEach((t) => {
              this.remove(t);
            });
          });
        }
        get(t) {
          return M(this, sn).get(t);
        }
        getAll() {
          return [...M(this, sn).values()];
        }
        find(t) {
          const n = { exact: !0, ...t };
          return this.getAll().find((r) => ym(n, r));
        }
        findAll(t = {}) {
          const n = this.getAll();
          return Object.keys(t).length > 0 ? n.filter((r) => ym(t, r)) : n;
        }
        notify(t) {
          et.batch(() => {
            this.listeners.forEach((n) => {
              n(t);
            });
          });
        }
        onFocus() {
          et.batch(() => {
            this.getAll().forEach((t) => {
              t.onFocus();
            });
          });
        }
        onOnline() {
          et.batch(() => {
            this.getAll().forEach((t) => {
              t.onOnline();
            });
          });
        }
      }),
      (sn = new WeakMap()),
      vy),
    an,
    Ze,
    Br,
    ln,
    zn,
    wy,
    vR =
      ((wy = class extends ox {
        constructor(t) {
          super();
          se(this, ln);
          se(this, an);
          se(this, Ze);
          se(this, Br);
          (this.mutationId = t.mutationId),
            Z(this, Ze, t.mutationCache),
            Z(this, an, []),
            (this.state = t.state || wR()),
            this.setOptions(t.options),
            this.scheduleGc();
        }
        setOptions(t) {
          (this.options = t), this.updateGcTime(this.options.gcTime);
        }
        get meta() {
          return this.options.meta;
        }
        addObserver(t) {
          M(this, an).includes(t) ||
            (M(this, an).push(t),
            this.clearGcTimeout(),
            M(this, Ze).notify({
              type: "observerAdded",
              mutation: this,
              observer: t,
            }));
        }
        removeObserver(t) {
          Z(
            this,
            an,
            M(this, an).filter((n) => n !== t)
          ),
            this.scheduleGc(),
            M(this, Ze).notify({
              type: "observerRemoved",
              mutation: this,
              observer: t,
            });
        }
        optionalRemove() {
          M(this, an).length ||
            (this.state.status === "pending"
              ? this.scheduleGc()
              : M(this, Ze).remove(this));
        }
        continue() {
          var t;
          return (
            ((t = M(this, Br)) == null ? void 0 : t.continue()) ??
            this.execute(this.state.variables)
          );
        }
        async execute(t) {
          var o, s, a, l, u, c, d, f, h, w, g, v, p, m, y, S, C, P, k, R;
          const n = () => {
            $e(this, ln, zn).call(this, { type: "continue" });
          };
          Z(
            this,
            Br,
            ix({
              fn: () =>
                this.options.mutationFn
                  ? this.options.mutationFn(t)
                  : Promise.reject(new Error("No mutationFn found")),
              onFail: (D, L) => {
                $e(this, ln, zn).call(this, {
                  type: "failed",
                  failureCount: D,
                  error: L,
                });
              },
              onPause: () => {
                $e(this, ln, zn).call(this, { type: "pause" });
              },
              onContinue: n,
              retry: this.options.retry ?? 0,
              retryDelay: this.options.retryDelay,
              networkMode: this.options.networkMode,
              canRun: () => M(this, Ze).canRun(this),
            })
          );
          const r = this.state.status === "pending",
            i = !M(this, Br).canStart();
          try {
            if (r) n();
            else {
              $e(this, ln, zn).call(this, {
                type: "pending",
                variables: t,
                isPaused: i,
              }),
                await ((s = (o = M(this, Ze).config).onMutate) == null
                  ? void 0
                  : s.call(o, t, this));
              const L = await ((l = (a = this.options).onMutate) == null
                ? void 0
                : l.call(a, t));
              L !== this.state.context &&
                $e(this, ln, zn).call(this, {
                  type: "pending",
                  context: L,
                  variables: t,
                  isPaused: i,
                });
            }
            const D = await M(this, Br).start();
            return (
              await ((c = (u = M(this, Ze).config).onSuccess) == null
                ? void 0
                : c.call(u, D, t, this.state.context, this)),
              await ((f = (d = this.options).onSuccess) == null
                ? void 0
                : f.call(d, D, t, this.state.context)),
              await ((w = (h = M(this, Ze).config).onSettled) == null
                ? void 0
                : w.call(
                    h,
                    D,
                    null,
                    this.state.variables,
                    this.state.context,
                    this
                  )),
              await ((v = (g = this.options).onSettled) == null
                ? void 0
                : v.call(g, D, null, t, this.state.context)),
              $e(this, ln, zn).call(this, { type: "success", data: D }),
              D
            );
          } catch (D) {
            try {
              throw (
                (await ((m = (p = M(this, Ze).config).onError) == null
                  ? void 0
                  : m.call(p, D, t, this.state.context, this)),
                await ((S = (y = this.options).onError) == null
                  ? void 0
                  : S.call(y, D, t, this.state.context)),
                await ((P = (C = M(this, Ze).config).onSettled) == null
                  ? void 0
                  : P.call(
                      C,
                      void 0,
                      D,
                      this.state.variables,
                      this.state.context,
                      this
                    )),
                await ((R = (k = this.options).onSettled) == null
                  ? void 0
                  : R.call(k, void 0, D, t, this.state.context)),
                D)
              );
            } finally {
              $e(this, ln, zn).call(this, { type: "error", error: D });
            }
          } finally {
            M(this, Ze).runNext(this);
          }
        }
      }),
      (an = new WeakMap()),
      (Ze = new WeakMap()),
      (Br = new WeakMap()),
      (ln = new WeakSet()),
      (zn = function (t) {
        const n = (r) => {
          switch (t.type) {
            case "failed":
              return {
                ...r,
                failureCount: t.failureCount,
                failureReason: t.error,
              };
            case "pause":
              return { ...r, isPaused: !0 };
            case "continue":
              return { ...r, isPaused: !1 };
            case "pending":
              return {
                ...r,
                context: t.context,
                data: void 0,
                failureCount: 0,
                failureReason: null,
                error: null,
                isPaused: t.isPaused,
                status: "pending",
                variables: t.variables,
                submittedAt: Date.now(),
              };
            case "success":
              return {
                ...r,
                data: t.data,
                failureCount: 0,
                failureReason: null,
                error: null,
                status: "success",
                isPaused: !1,
              };
            case "error":
              return {
                ...r,
                data: void 0,
                error: t.error,
                failureCount: r.failureCount + 1,
                failureReason: t.error,
                isPaused: !1,
                status: "error",
              };
          }
        };
        (this.state = n(this.state)),
          et.batch(() => {
            M(this, an).forEach((r) => {
              r.onMutationUpdate(t);
            }),
              M(this, Ze).notify({
                mutation: this,
                type: "updated",
                action: t,
              });
          });
      }),
      wy);
  function wR() {
    return {
      context: void 0,
      data: void 0,
      error: null,
      failureCount: 0,
      failureReason: null,
      isPaused: !1,
      status: "idle",
      variables: void 0,
      submittedAt: 0,
    };
  }
  var Tn,
    Wt,
    gs,
    xy,
    xR =
      ((xy = class extends zl {
        constructor(t = {}) {
          super();
          se(this, Tn);
          se(this, Wt);
          se(this, gs);
          (this.config = t),
            Z(this, Tn, new Set()),
            Z(this, Wt, new Map()),
            Z(this, gs, 0);
        }
        build(t, n, r) {
          const i = new vR({
            mutationCache: this,
            mutationId: ++Ds(this, gs)._,
            options: t.defaultMutationOptions(n),
            state: r,
          });
          return this.add(i), i;
        }
        add(t) {
          M(this, Tn).add(t);
          const n = na(t);
          if (typeof n == "string") {
            const r = M(this, Wt).get(n);
            r ? r.push(t) : M(this, Wt).set(n, [t]);
          }
          this.notify({ type: "added", mutation: t });
        }
        remove(t) {
          if (M(this, Tn).delete(t)) {
            const n = na(t);
            if (typeof n == "string") {
              const r = M(this, Wt).get(n);
              if (r)
                if (r.length > 1) {
                  const i = r.indexOf(t);
                  i !== -1 && r.splice(i, 1);
                } else r[0] === t && M(this, Wt).delete(n);
            }
          }
          this.notify({ type: "removed", mutation: t });
        }
        canRun(t) {
          const n = na(t);
          if (typeof n == "string") {
            const r = M(this, Wt).get(n),
              i =
                r == null
                  ? void 0
                  : r.find((o) => o.state.status === "pending");
            return !i || i === t;
          } else return !0;
        }
        runNext(t) {
          var r;
          const n = na(t);
          if (typeof n == "string") {
            const i =
              (r = M(this, Wt).get(n)) == null
                ? void 0
                : r.find((o) => o !== t && o.state.isPaused);
            return (i == null ? void 0 : i.continue()) ?? Promise.resolve();
          } else return Promise.resolve();
        }
        clear() {
          et.batch(() => {
            M(this, Tn).forEach((t) => {
              this.notify({ type: "removed", mutation: t });
            }),
              M(this, Tn).clear(),
              M(this, Wt).clear();
          });
        }
        getAll() {
          return Array.from(M(this, Tn));
        }
        find(t) {
          const n = { exact: !0, ...t };
          return this.getAll().find((r) => vm(n, r));
        }
        findAll(t = {}) {
          return this.getAll().filter((n) => vm(t, n));
        }
        notify(t) {
          et.batch(() => {
            this.listeners.forEach((n) => {
              n(t);
            });
          });
        }
        resumePausedMutations() {
          const t = this.getAll().filter((n) => n.state.isPaused);
          return et.batch(() =>
            Promise.all(t.map((n) => n.continue().catch($t)))
          );
        }
      }),
      (Tn = new WeakMap()),
      (Wt = new WeakMap()),
      (gs = new WeakMap()),
      xy);
  function na(e) {
    var t;
    return (t = e.options.scope) == null ? void 0 : t.id;
  }
  function Sm(e) {
    return {
      onFetch: (t, n) => {
        var c, d, f, h, w;
        const r = t.options,
          i =
            (f =
              (d = (c = t.fetchOptions) == null ? void 0 : c.meta) == null
                ? void 0
                : d.fetchMore) == null
              ? void 0
              : f.direction,
          o = ((h = t.state.data) == null ? void 0 : h.pages) || [],
          s = ((w = t.state.data) == null ? void 0 : w.pageParams) || [];
        let a = { pages: [], pageParams: [] },
          l = 0;
        const u = async () => {
          let g = !1;
          const v = (y) => {
              Object.defineProperty(y, "signal", {
                enumerable: !0,
                get: () => (
                  t.signal.aborted
                    ? (g = !0)
                    : t.signal.addEventListener("abort", () => {
                        g = !0;
                      }),
                  t.signal
                ),
              });
            },
            p = ex(t.options, t.fetchOptions),
            m = async (y, S, C) => {
              if (g) return Promise.reject();
              if (S == null && y.pages.length) return Promise.resolve(y);
              const k = (() => {
                  const K = {
                    client: t.client,
                    queryKey: t.queryKey,
                    pageParam: S,
                    direction: C ? "backward" : "forward",
                    meta: t.options.meta,
                  };
                  return v(K), K;
                })(),
                R = await p(k),
                { maxPages: D } = t.options,
                L = C ? aR : sR;
              return {
                pages: L(y.pages, R, D),
                pageParams: L(y.pageParams, S, D),
              };
            };
          if (i && o.length) {
            const y = i === "backward",
              S = y ? SR : Tm,
              C = { pages: o, pageParams: s },
              P = S(r, C);
            a = await m(C, P, y);
          } else {
            const y = e ?? o.length;
            do {
              const S = l === 0 ? s[0] ?? r.initialPageParam : Tm(r, a);
              if (l > 0 && S == null) break;
              (a = await m(a, S)), l++;
            } while (l < y);
          }
          return a;
        };
        t.options.persister
          ? (t.fetchFn = () => {
              var g, v;
              return (v = (g = t.options).persister) == null
                ? void 0
                : v.call(
                    g,
                    u,
                    {
                      client: t.client,
                      queryKey: t.queryKey,
                      meta: t.options.meta,
                      signal: t.signal,
                    },
                    n
                  );
            })
          : (t.fetchFn = u);
      },
    };
  }
  function Tm(e, { pages: t, pageParams: n }) {
    const r = t.length - 1;
    return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0;
  }
  function SR(e, { pages: t, pageParams: n }) {
    var r;
    return t.length > 0
      ? (r = e.getPreviousPageParam) == null
        ? void 0
        : r.call(e, t[0], t, n[0], n)
      : void 0;
  }
  var Ce,
    Xn,
    qn,
    Ii,
    ji,
    Zn,
    Fi,
    Vi,
    Sy,
    TR =
      ((Sy = class {
        constructor(e = {}) {
          se(this, Ce);
          se(this, Xn);
          se(this, qn);
          se(this, Ii);
          se(this, ji);
          se(this, Zn);
          se(this, Fi);
          se(this, Vi);
          Z(this, Ce, e.queryCache || new yR()),
            Z(this, Xn, e.mutationCache || new xR()),
            Z(this, qn, e.defaultOptions || {}),
            Z(this, Ii, new Map()),
            Z(this, ji, new Map()),
            Z(this, Zn, 0);
        }
        mount() {
          Ds(this, Zn)._++,
            M(this, Zn) === 1 &&
              (Z(
                this,
                Fi,
                tx.subscribe(async (e) => {
                  e &&
                    (await this.resumePausedMutations(), M(this, Ce).onFocus());
                })
              ),
              Z(
                this,
                Vi,
                sl.subscribe(async (e) => {
                  e &&
                    (await this.resumePausedMutations(),
                    M(this, Ce).onOnline());
                })
              ));
        }
        unmount() {
          var e, t;
          Ds(this, Zn)._--,
            M(this, Zn) === 0 &&
              ((e = M(this, Fi)) == null || e.call(this),
              Z(this, Fi, void 0),
              (t = M(this, Vi)) == null || t.call(this),
              Z(this, Vi, void 0));
        }
        isFetching(e) {
          return M(this, Ce).findAll({ ...e, fetchStatus: "fetching" }).length;
        }
        isMutating(e) {
          return M(this, Xn).findAll({ ...e, status: "pending" }).length;
        }
        getQueryData(e) {
          var n;
          const t = this.defaultQueryOptions({ queryKey: e });
          return (n = M(this, Ce).get(t.queryHash)) == null
            ? void 0
            : n.state.data;
        }
        ensureQueryData(e) {
          const t = this.defaultQueryOptions(e),
            n = M(this, Ce).build(this, t),
            r = n.state.data;
          return r === void 0
            ? this.fetchQuery(e)
            : (e.revalidateIfStale &&
                n.isStaleByTime(rd(t.staleTime, n)) &&
                this.prefetchQuery(t),
              Promise.resolve(r));
        }
        getQueriesData(e) {
          return M(this, Ce)
            .findAll(e)
            .map(({ queryKey: t, state: n }) => {
              const r = n.data;
              return [t, r];
            });
        }
        setQueryData(e, t, n) {
          const r = this.defaultQueryOptions({ queryKey: e }),
            i = M(this, Ce).get(r.queryHash),
            o = i == null ? void 0 : i.state.data,
            s = eR(t, o);
          if (s !== void 0)
            return M(this, Ce)
              .build(this, r)
              .setData(s, { ...n, manual: !0 });
        }
        setQueriesData(e, t, n) {
          return et.batch(() =>
            M(this, Ce)
              .findAll(e)
              .map(({ queryKey: r }) => [r, this.setQueryData(r, t, n)])
          );
        }
        getQueryState(e) {
          var n;
          const t = this.defaultQueryOptions({ queryKey: e });
          return (n = M(this, Ce).get(t.queryHash)) == null ? void 0 : n.state;
        }
        removeQueries(e) {
          const t = M(this, Ce);
          et.batch(() => {
            t.findAll(e).forEach((n) => {
              t.remove(n);
            });
          });
        }
        resetQueries(e, t) {
          const n = M(this, Ce);
          return et.batch(
            () => (
              n.findAll(e).forEach((r) => {
                r.reset();
              }),
              this.refetchQueries({ type: "active", ...e }, t)
            )
          );
        }
        cancelQueries(e, t = {}) {
          const n = { revert: !0, ...t },
            r = et.batch(() =>
              M(this, Ce)
                .findAll(e)
                .map((i) => i.cancel(n))
            );
          return Promise.all(r).then($t).catch($t);
        }
        invalidateQueries(e, t = {}) {
          return et.batch(
            () => (
              M(this, Ce)
                .findAll(e)
                .forEach((n) => {
                  n.invalidate();
                }),
              (e == null ? void 0 : e.refetchType) === "none"
                ? Promise.resolve()
                : this.refetchQueries(
                    {
                      ...e,
                      type:
                        (e == null ? void 0 : e.refetchType) ??
                        (e == null ? void 0 : e.type) ??
                        "active",
                    },
                    t
                  )
            )
          );
        }
        refetchQueries(e, t = {}) {
          const n = { ...t, cancelRefetch: t.cancelRefetch ?? !0 },
            r = et.batch(() =>
              M(this, Ce)
                .findAll(e)
                .filter((i) => !i.isDisabled() && !i.isStatic())
                .map((i) => {
                  let o = i.fetch(void 0, n);
                  return (
                    n.throwOnError || (o = o.catch($t)),
                    i.state.fetchStatus === "paused" ? Promise.resolve() : o
                  );
                })
            );
          return Promise.all(r).then($t);
        }
        fetchQuery(e) {
          const t = this.defaultQueryOptions(e);
          t.retry === void 0 && (t.retry = !1);
          const n = M(this, Ce).build(this, t);
          return n.isStaleByTime(rd(t.staleTime, n))
            ? n.fetch(t)
            : Promise.resolve(n.state.data);
        }
        prefetchQuery(e) {
          return this.fetchQuery(e).then($t).catch($t);
        }
        fetchInfiniteQuery(e) {
          return (e.behavior = Sm(e.pages)), this.fetchQuery(e);
        }
        prefetchInfiniteQuery(e) {
          return this.fetchInfiniteQuery(e).then($t).catch($t);
        }
        ensureInfiniteQueryData(e) {
          return (e.behavior = Sm(e.pages)), this.ensureQueryData(e);
        }
        resumePausedMutations() {
          return sl.isOnline()
            ? M(this, Xn).resumePausedMutations()
            : Promise.resolve();
        }
        getQueryCache() {
          return M(this, Ce);
        }
        getMutationCache() {
          return M(this, Xn);
        }
        getDefaultOptions() {
          return M(this, qn);
        }
        setDefaultOptions(e) {
          Z(this, qn, e);
        }
        setQueryDefaults(e, t) {
          M(this, Ii).set(ls(e), { queryKey: e, defaultOptions: t });
        }
        getQueryDefaults(e) {
          const t = [...M(this, Ii).values()],
            n = {};
          return (
            t.forEach((r) => {
              us(e, r.queryKey) && Object.assign(n, r.defaultOptions);
            }),
            n
          );
        }
        setMutationDefaults(e, t) {
          M(this, ji).set(ls(e), { mutationKey: e, defaultOptions: t });
        }
        getMutationDefaults(e) {
          const t = [...M(this, ji).values()],
            n = {};
          return (
            t.forEach((r) => {
              us(e, r.mutationKey) && Object.assign(n, r.defaultOptions);
            }),
            n
          );
        }
        defaultQueryOptions(e) {
          if (e._defaulted) return e;
          const t = {
            ...M(this, qn).queries,
            ...this.getQueryDefaults(e.queryKey),
            ...e,
            _defaulted: !0,
          };
          return (
            t.queryHash || (t.queryHash = Yf(t.queryKey, t)),
            t.refetchOnReconnect === void 0 &&
              (t.refetchOnReconnect = t.networkMode !== "always"),
            t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
            !t.networkMode && t.persister && (t.networkMode = "offlineFirst"),
            t.queryFn === Qf && (t.enabled = !1),
            t
          );
        }
        defaultMutationOptions(e) {
          return e != null && e._defaulted
            ? e
            : {
                ...M(this, qn).mutations,
                ...((e == null ? void 0 : e.mutationKey) &&
                  this.getMutationDefaults(e.mutationKey)),
                ...e,
                _defaulted: !0,
              };
        }
        clear() {
          M(this, Ce).clear(), M(this, Xn).clear();
        }
      }),
      (Ce = new WeakMap()),
      (Xn = new WeakMap()),
      (qn = new WeakMap()),
      (Ii = new WeakMap()),
      (ji = new WeakMap()),
      (Zn = new WeakMap()),
      (Fi = new WeakMap()),
      (Vi = new WeakMap()),
      Sy),
    bR = x.createContext(void 0),
    ER = ({ client: e, children: t }) => (
      x.useEffect(
        () => (
          e.mount(),
          () => {
            e.unmount();
          }
        ),
        [e]
      ),
      b.jsx(bR.Provider, { value: e, children: t })
    );
  /**
   * @remix-run/router v1.23.0
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   */ function al() {
    return (
      (al = Object.assign
        ? Object.assign.bind()
        : function (e) {
            for (var t = 1; t < arguments.length; t++) {
              var n = arguments[t];
              for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
            }
            return e;
          }),
      al.apply(this, arguments)
    );
  }
  var tr;
  (function (e) {
    (e.Pop = "POP"), (e.Push = "PUSH"), (e.Replace = "REPLACE");
  })(tr || (tr = {}));
  const bm = "popstate";
  function CR(e) {
    e === void 0 && (e = {});
    function t(r, i) {
      let { pathname: o, search: s, hash: a } = r.location;
      return od(
        "",
        { pathname: o, search: s, hash: a },
        (i.state && i.state.usr) || null,
        (i.state && i.state.key) || "default"
      );
    }
    function n(r, i) {
      return typeof i == "string" ? i : ax(i);
    }
    return kR(t, n, null, e);
  }
  function pt(e, t) {
    if (e === !1 || e === null || typeof e > "u") throw new Error(t);
  }
  function sx(e, t) {
    if (!e) {
      typeof console < "u" && console.warn(t);
      try {
        throw new Error(t);
      } catch {}
    }
  }
  function PR() {
    return Math.random().toString(36).substr(2, 8);
  }
  function Em(e, t) {
    return { usr: e.state, key: e.key, idx: t };
  }
  function od(e, t, n, r) {
    return (
      n === void 0 && (n = null),
      al(
        {
          pathname: typeof e == "string" ? e : e.pathname,
          search: "",
          hash: "",
        },
        typeof t == "string" ? Ul(t) : t,
        { state: n, key: (t && t.key) || r || PR() }
      )
    );
  }
  function ax(e) {
    let { pathname: t = "/", search: n = "", hash: r = "" } = e;
    return (
      n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
      r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
      t
    );
  }
  function Ul(e) {
    let t = {};
    if (e) {
      let n = e.indexOf("#");
      n >= 0 && ((t.hash = e.substr(n)), (e = e.substr(0, n)));
      let r = e.indexOf("?");
      r >= 0 && ((t.search = e.substr(r)), (e = e.substr(0, r))),
        e && (t.pathname = e);
    }
    return t;
  }
  function kR(e, t, n, r) {
    r === void 0 && (r = {});
    let { window: i = document.defaultView, v5Compat: o = !1 } = r,
      s = i.history,
      a = tr.Pop,
      l = null,
      u = c();
    u == null && ((u = 0), s.replaceState(al({}, s.state, { idx: u }), ""));
    function c() {
      return (s.state || { idx: null }).idx;
    }
    function d() {
      a = tr.Pop;
      let v = c(),
        p = v == null ? null : v - u;
      (u = v), l && l({ action: a, location: g.location, delta: p });
    }
    function f(v, p) {
      a = tr.Push;
      let m = od(g.location, v, p);
      u = c() + 1;
      let y = Em(m, u),
        S = g.createHref(m);
      try {
        s.pushState(y, "", S);
      } catch (C) {
        if (C instanceof DOMException && C.name === "DataCloneError") throw C;
        i.location.assign(S);
      }
      o && l && l({ action: a, location: g.location, delta: 1 });
    }
    function h(v, p) {
      a = tr.Replace;
      let m = od(g.location, v, p);
      u = c();
      let y = Em(m, u),
        S = g.createHref(m);
      s.replaceState(y, "", S),
        o && l && l({ action: a, location: g.location, delta: 0 });
    }
    function w(v) {
      let p =
          i.location.origin !== "null" ? i.location.origin : i.location.href,
        m = typeof v == "string" ? v : ax(v);
      return (
        (m = m.replace(/ $/, "%20")),
        pt(
          p,
          "No window.location.(origin|href) available to create URL for href: " +
            m
        ),
        new URL(m, p)
      );
    }
    let g = {
      get action() {
        return a;
      },
      get location() {
        return e(i, s);
      },
      listen(v) {
        if (l) throw new Error("A history only accepts one active listener");
        return (
          i.addEventListener(bm, d),
          (l = v),
          () => {
            i.removeEventListener(bm, d), (l = null);
          }
        );
      },
      createHref(v) {
        return t(i, v);
      },
      createURL: w,
      encodeLocation(v) {
        let p = w(v);
        return { pathname: p.pathname, search: p.search, hash: p.hash };
      },
      push: f,
      replace: h,
      go(v) {
        return s.go(v);
      },
    };
    return g;
  }
  var Cm;
  (function (e) {
    (e.data = "data"),
      (e.deferred = "deferred"),
      (e.redirect = "redirect"),
      (e.error = "error");
  })(Cm || (Cm = {}));
  function RR(e, t, n) {
    return n === void 0 && (n = "/"), AR(e, t, n, !1);
  }
  function AR(e, t, n, r) {
    let i = typeof t == "string" ? Ul(t) : t,
      o = cx(i.pathname || "/", n);
    if (o == null) return null;
    let s = lx(e);
    MR(s);
    let a = null;
    for (let l = 0; a == null && l < s.length; ++l) {
      let u = zR(o);
      a = _R(s[l], u, r);
    }
    return a;
  }
  function lx(e, t, n, r) {
    t === void 0 && (t = []),
      n === void 0 && (n = []),
      r === void 0 && (r = "");
    let i = (o, s, a) => {
      let l = {
        relativePath: a === void 0 ? o.path || "" : a,
        caseSensitive: o.caseSensitive === !0,
        childrenIndex: s,
        route: o,
      };
      l.relativePath.startsWith("/") &&
        (pt(
          l.relativePath.startsWith(r),
          'Absolute route path "' +
            l.relativePath +
            '" nested under path ' +
            ('"' + r + '" is not valid. An absolute child route path ') +
            "must start with the combined path of all its parent routes."
        ),
        (l.relativePath = l.relativePath.slice(r.length)));
      let u = Ai([r, l.relativePath]),
        c = n.concat(l);
      o.children &&
        o.children.length > 0 &&
        (pt(
          o.index !== !0,
          "Index routes must not have child routes. Please remove " +
            ('all child routes from route path "' + u + '".')
        ),
        lx(o.children, t, c, u)),
        !(o.path == null && !o.index) &&
          t.push({ path: u, score: FR(u, o.index), routesMeta: c });
    };
    return (
      e.forEach((o, s) => {
        var a;
        if (o.path === "" || !((a = o.path) != null && a.includes("?")))
          i(o, s);
        else for (let l of ux(o.path)) i(o, s, l);
      }),
      t
    );
  }
  function ux(e) {
    let t = e.split("/");
    if (t.length === 0) return [];
    let [n, ...r] = t,
      i = n.endsWith("?"),
      o = n.replace(/\?$/, "");
    if (r.length === 0) return i ? [o, ""] : [o];
    let s = ux(r.join("/")),
      a = [];
    return (
      a.push(...s.map((l) => (l === "" ? o : [o, l].join("/")))),
      i && a.push(...s),
      a.map((l) => (e.startsWith("/") && l === "" ? "/" : l))
    );
  }
  function MR(e) {
    e.sort((t, n) =>
      t.score !== n.score
        ? n.score - t.score
        : VR(
            t.routesMeta.map((r) => r.childrenIndex),
            n.routesMeta.map((r) => r.childrenIndex)
          )
    );
  }
  const NR = /^:[\w-]+$/,
    OR = 3,
    LR = 2,
    DR = 1,
    IR = 10,
    jR = -2,
    Pm = (e) => e === "*";
  function FR(e, t) {
    let n = e.split("/"),
      r = n.length;
    return (
      n.some(Pm) && (r += jR),
      t && (r += LR),
      n
        .filter((i) => !Pm(i))
        .reduce((i, o) => i + (NR.test(o) ? OR : o === "" ? DR : IR), r)
    );
  }
  function VR(e, t) {
    return e.length === t.length && e.slice(0, -1).every((r, i) => r === t[i])
      ? e[e.length - 1] - t[t.length - 1]
      : 0;
  }
  function _R(e, t, n) {
    let { routesMeta: r } = e,
      i = {},
      o = "/",
      s = [];
    for (let a = 0; a < r.length; ++a) {
      let l = r[a],
        u = a === r.length - 1,
        c = o === "/" ? t : t.slice(o.length) || "/",
        d = km(
          { path: l.relativePath, caseSensitive: l.caseSensitive, end: u },
          c
        ),
        f = l.route;
      if (
        (!d &&
          u &&
          n &&
          !r[r.length - 1].route.index &&
          (d = km(
            { path: l.relativePath, caseSensitive: l.caseSensitive, end: !1 },
            c
          )),
        !d)
      )
        return null;
      Object.assign(i, d.params),
        s.push({
          params: i,
          pathname: Ai([o, d.pathname]),
          pathnameBase: $R(Ai([o, d.pathnameBase])),
          route: f,
        }),
        d.pathnameBase !== "/" && (o = Ai([o, d.pathnameBase]));
    }
    return s;
  }
  function km(e, t) {
    typeof e == "string" && (e = { path: e, caseSensitive: !1, end: !0 });
    let [n, r] = BR(e.path, e.caseSensitive, e.end),
      i = t.match(n);
    if (!i) return null;
    let o = i[0],
      s = o.replace(/(.)\/+$/, "$1"),
      a = i.slice(1);
    return {
      params: r.reduce((u, c, d) => {
        let { paramName: f, isOptional: h } = c;
        if (f === "*") {
          let g = a[d] || "";
          s = o.slice(0, o.length - g.length).replace(/(.)\/+$/, "$1");
        }
        const w = a[d];
        return (
          h && !w ? (u[f] = void 0) : (u[f] = (w || "").replace(/%2F/g, "/")), u
        );
      }, {}),
      pathname: o,
      pathnameBase: s,
      pattern: e,
    };
  }
  function BR(e, t, n) {
    t === void 0 && (t = !1),
      n === void 0 && (n = !0),
      sx(
        e === "*" || !e.endsWith("*") || e.endsWith("/*"),
        'Route path "' +
          e +
          '" will be treated as if it were ' +
          ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') +
          "always follow a `/` in the pattern. To get rid of this warning, " +
          ('please change the route path to "' + e.replace(/\*$/, "/*") + '".')
      );
    let r = [],
      i =
        "^" +
        e
          .replace(/\/*\*?$/, "")
          .replace(/^\/*/, "/")
          .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
          .replace(
            /\/:([\w-]+)(\?)?/g,
            (s, a, l) => (
              r.push({ paramName: a, isOptional: l != null }),
              l ? "/?([^\\/]+)?" : "/([^\\/]+)"
            )
          );
    return (
      e.endsWith("*")
        ? (r.push({ paramName: "*" }),
          (i += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
        : n
        ? (i += "\\/*$")
        : e !== "" && e !== "/" && (i += "(?:(?=\\/|$))"),
      [new RegExp(i, t ? void 0 : "i"), r]
    );
  }
  function zR(e) {
    try {
      return e
        .split("/")
        .map((t) => decodeURIComponent(t).replace(/\//g, "%2F"))
        .join("/");
    } catch (t) {
      return (
        sx(
          !1,
          'The URL path "' +
            e +
            '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' +
            ("encoding (" + t + ").")
        ),
        e
      );
    }
  }
  function cx(e, t) {
    if (t === "/") return e;
    if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
    let n = t.endsWith("/") ? t.length - 1 : t.length,
      r = e.charAt(n);
    return r && r !== "/" ? null : e.slice(n) || "/";
  }
  const Ai = (e) => e.join("/").replace(/\/\/+/g, "/"),
    $R = (e) => e.replace(/\/+$/, "").replace(/^\/*/, "/");
  function UR(e) {
    return (
      e != null &&
      typeof e.status == "number" &&
      typeof e.statusText == "string" &&
      typeof e.internal == "boolean" &&
      "data" in e
    );
  }
  const dx = ["post", "put", "patch", "delete"];
  new Set(dx);
  const WR = ["get", ...dx];
  new Set(WR);
  /**
   * React Router v6.30.1
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   */ function ll() {
    return (
      (ll = Object.assign
        ? Object.assign.bind()
        : function (e) {
            for (var t = 1; t < arguments.length; t++) {
              var n = arguments[t];
              for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
            }
            return e;
          }),
      ll.apply(this, arguments)
    );
  }
  const HR = x.createContext(null),
    KR = x.createContext(null),
    fx = x.createContext(null),
    Wl = x.createContext(null),
    Hl = x.createContext({ outlet: null, matches: [], isDataRoute: !1 }),
    hx = x.createContext(null);
  function Gf() {
    return x.useContext(Wl) != null;
  }
  function px() {
    return Gf() || pt(!1), x.useContext(Wl).location;
  }
  function YR(e, t) {
    return QR(e, t);
  }
  function QR(e, t, n, r) {
    Gf() || pt(!1);
    let { navigator: i } = x.useContext(fx),
      { matches: o } = x.useContext(Hl),
      s = o[o.length - 1],
      a = s ? s.params : {};
    s && s.pathname;
    let l = s ? s.pathnameBase : "/";
    s && s.route;
    let u = px(),
      c;
    if (t) {
      var d;
      let v = typeof t == "string" ? Ul(t) : t;
      l === "/" || ((d = v.pathname) != null && d.startsWith(l)) || pt(!1),
        (c = v);
    } else c = u;
    let f = c.pathname || "/",
      h = f;
    if (l !== "/") {
      let v = l.replace(/^\//, "").split("/");
      h = "/" + f.replace(/^\//, "").split("/").slice(v.length).join("/");
    }
    let w = RR(e, { pathname: h }),
      g = JR(
        w &&
          w.map((v) =>
            Object.assign({}, v, {
              params: Object.assign({}, a, v.params),
              pathname: Ai([
                l,
                i.encodeLocation
                  ? i.encodeLocation(v.pathname).pathname
                  : v.pathname,
              ]),
              pathnameBase:
                v.pathnameBase === "/"
                  ? l
                  : Ai([
                      l,
                      i.encodeLocation
                        ? i.encodeLocation(v.pathnameBase).pathname
                        : v.pathnameBase,
                    ]),
            })
          ),
        o,
        n,
        r
      );
    return t && g
      ? x.createElement(
          Wl.Provider,
          {
            value: {
              location: ll(
                {
                  pathname: "/",
                  search: "",
                  hash: "",
                  state: null,
                  key: "default",
                },
                c
              ),
              navigationType: tr.Pop,
            },
          },
          g
        )
      : g;
  }
  function GR() {
    let e = rA(),
      t = UR(e)
        ? e.status + " " + e.statusText
        : e instanceof Error
        ? e.message
        : JSON.stringify(e),
      n = e instanceof Error ? e.stack : null,
      i = { padding: "0.5rem", backgroundColor: "rgba(200,200,200, 0.5)" };
    return x.createElement(
      x.Fragment,
      null,
      x.createElement("h2", null, "Unexpected Application Error!"),
      x.createElement("h3", { style: { fontStyle: "italic" } }, t),
      n ? x.createElement("pre", { style: i }, n) : null,
      null
    );
  }
  const XR = x.createElement(GR, null);
  class qR extends x.Component {
    constructor(t) {
      super(t),
        (this.state = {
          location: t.location,
          revalidation: t.revalidation,
          error: t.error,
        });
    }
    static getDerivedStateFromError(t) {
      return { error: t };
    }
    static getDerivedStateFromProps(t, n) {
      return n.location !== t.location ||
        (n.revalidation !== "idle" && t.revalidation === "idle")
        ? { error: t.error, location: t.location, revalidation: t.revalidation }
        : {
            error: t.error !== void 0 ? t.error : n.error,
            location: n.location,
            revalidation: t.revalidation || n.revalidation,
          };
    }
    componentDidCatch(t, n) {
      console.error(
        "React Router caught the following error during render",
        t,
        n
      );
    }
    render() {
      return this.state.error !== void 0
        ? x.createElement(
            Hl.Provider,
            { value: this.props.routeContext },
            x.createElement(hx.Provider, {
              value: this.state.error,
              children: this.props.component,
            })
          )
        : this.props.children;
    }
  }
  function ZR(e) {
    let { routeContext: t, match: n, children: r } = e,
      i = x.useContext(HR);
    return (
      i &&
        i.static &&
        i.staticContext &&
        (n.route.errorElement || n.route.ErrorBoundary) &&
        (i.staticContext._deepestRenderedBoundaryId = n.route.id),
      x.createElement(Hl.Provider, { value: t }, r)
    );
  }
  function JR(e, t, n, r) {
    var i;
    if (
      (t === void 0 && (t = []),
      n === void 0 && (n = null),
      r === void 0 && (r = null),
      e == null)
    ) {
      var o;
      if (!n) return null;
      if (n.errors) e = n.matches;
      else if (
        (o = r) != null &&
        o.v7_partialHydration &&
        t.length === 0 &&
        !n.initialized &&
        n.matches.length > 0
      )
        e = n.matches;
      else return null;
    }
    let s = e,
      a = (i = n) == null ? void 0 : i.errors;
    if (a != null) {
      let c = s.findIndex(
        (d) => d.route.id && (a == null ? void 0 : a[d.route.id]) !== void 0
      );
      c >= 0 || pt(!1), (s = s.slice(0, Math.min(s.length, c + 1)));
    }
    let l = !1,
      u = -1;
    if (n && r && r.v7_partialHydration)
      for (let c = 0; c < s.length; c++) {
        let d = s[c];
        if (
          ((d.route.HydrateFallback || d.route.hydrateFallbackElement) &&
            (u = c),
          d.route.id)
        ) {
          let { loaderData: f, errors: h } = n,
            w =
              d.route.loader &&
              f[d.route.id] === void 0 &&
              (!h || h[d.route.id] === void 0);
          if (d.route.lazy || w) {
            (l = !0), u >= 0 ? (s = s.slice(0, u + 1)) : (s = [s[0]]);
            break;
          }
        }
      }
    return s.reduceRight((c, d, f) => {
      let h,
        w = !1,
        g = null,
        v = null;
      n &&
        ((h = a && d.route.id ? a[d.route.id] : void 0),
        (g = d.route.errorElement || XR),
        l &&
          (u < 0 && f === 0
            ? ((w = !0), (v = null))
            : u === f &&
              ((w = !0), (v = d.route.hydrateFallbackElement || null))));
      let p = t.concat(s.slice(0, f + 1)),
        m = () => {
          let y;
          return (
            h
              ? (y = g)
              : w
              ? (y = v)
              : d.route.Component
              ? (y = x.createElement(d.route.Component, null))
              : d.route.element
              ? (y = d.route.element)
              : (y = c),
            x.createElement(ZR, {
              match: d,
              routeContext: { outlet: c, matches: p, isDataRoute: n != null },
              children: y,
            })
          );
        };
      return n && (d.route.ErrorBoundary || d.route.errorElement || f === 0)
        ? x.createElement(qR, {
            location: n.location,
            revalidation: n.revalidation,
            component: g,
            error: h,
            children: m(),
            routeContext: { outlet: null, matches: p, isDataRoute: !0 },
          })
        : m();
    }, null);
  }
  var sd = (function (e) {
    return (
      (e.UseBlocker = "useBlocker"),
      (e.UseLoaderData = "useLoaderData"),
      (e.UseActionData = "useActionData"),
      (e.UseRouteError = "useRouteError"),
      (e.UseNavigation = "useNavigation"),
      (e.UseRouteLoaderData = "useRouteLoaderData"),
      (e.UseMatches = "useMatches"),
      (e.UseRevalidator = "useRevalidator"),
      (e.UseNavigateStable = "useNavigate"),
      (e.UseRouteId = "useRouteId"),
      e
    );
  })(sd || {});
  function eA(e) {
    let t = x.useContext(KR);
    return t || pt(!1), t;
  }
  function tA(e) {
    let t = x.useContext(Hl);
    return t || pt(!1), t;
  }
  function nA(e) {
    let t = tA(),
      n = t.matches[t.matches.length - 1];
    return n.route.id || pt(!1), n.route.id;
  }
  function rA() {
    var e;
    let t = x.useContext(hx),
      n = eA(sd.UseRouteError),
      r = nA(sd.UseRouteError);
    return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r];
  }
  function iA(e, t) {
    e == null || e.v7_startTransition, e == null || e.v7_relativeSplatPath;
  }
  function ad(e) {
    pt(!1);
  }
  function oA(e) {
    let {
      basename: t = "/",
      children: n = null,
      location: r,
      navigationType: i = tr.Pop,
      navigator: o,
      static: s = !1,
      future: a,
    } = e;
    Gf() && pt(!1);
    let l = t.replace(/^\/*/, "/"),
      u = x.useMemo(
        () => ({
          basename: l,
          navigator: o,
          static: s,
          future: ll({ v7_relativeSplatPath: !1 }, a),
        }),
        [l, a, o, s]
      );
    typeof r == "string" && (r = Ul(r));
    let {
        pathname: c = "/",
        search: d = "",
        hash: f = "",
        state: h = null,
        key: w = "default",
      } = r,
      g = x.useMemo(() => {
        let v = cx(c, l);
        return v == null
          ? null
          : {
              location: { pathname: v, search: d, hash: f, state: h, key: w },
              navigationType: i,
            };
      }, [l, c, d, f, h, w, i]);
    return g == null
      ? null
      : x.createElement(
          fx.Provider,
          { value: u },
          x.createElement(Wl.Provider, { children: n, value: g })
        );
  }
  function sA(e) {
    let { children: t, location: n } = e;
    return YR(ld(t), n);
  }
  new Promise(() => {});
  function ld(e, t) {
    t === void 0 && (t = []);
    let n = [];
    return (
      x.Children.forEach(e, (r, i) => {
        if (!x.isValidElement(r)) return;
        let o = [...t, i];
        if (r.type === x.Fragment) {
          n.push.apply(n, ld(r.props.children, o));
          return;
        }
        r.type !== ad && pt(!1), !r.props.index || !r.props.children || pt(!1);
        let s = {
          id: r.props.id || o.join("-"),
          caseSensitive: r.props.caseSensitive,
          element: r.props.element,
          Component: r.props.Component,
          index: r.props.index,
          path: r.props.path,
          loader: r.props.loader,
          action: r.props.action,
          errorElement: r.props.errorElement,
          ErrorBoundary: r.props.ErrorBoundary,
          hasErrorBoundary:
            r.props.ErrorBoundary != null || r.props.errorElement != null,
          shouldRevalidate: r.props.shouldRevalidate,
          handle: r.props.handle,
          lazy: r.props.lazy,
        };
        r.props.children && (s.children = ld(r.props.children, o)), n.push(s);
      }),
      n
    );
  }
  /**
   * React Router DOM v6.30.1
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   */ const aA = "6";
  try {
    window.__reactRouterVersion = aA;
  } catch {}
  const lA = "startTransition",
    Rm = Ly[lA];
  function uA(e) {
    let { basename: t, children: n, future: r, window: i } = e,
      o = x.useRef();
    o.current == null && (o.current = CR({ window: i, v5Compat: !0 }));
    let s = o.current,
      [a, l] = x.useState({ action: s.action, location: s.location }),
      { v7_startTransition: u } = r || {},
      c = x.useCallback(
        (d) => {
          u && Rm ? Rm(() => l(d)) : l(d);
        },
        [l, u]
      );
    return (
      x.useLayoutEffect(() => s.listen(c), [s, c]),
      x.useEffect(() => iA(r), [r]),
      x.createElement(oA, {
        basename: t,
        children: n,
        location: a.location,
        navigationType: a.action,
        navigator: s,
        future: r,
      })
    );
  }
  var Am;
  (function (e) {
    (e.UseScrollRestoration = "useScrollRestoration"),
      (e.UseSubmit = "useSubmit"),
      (e.UseSubmitFetcher = "useSubmitFetcher"),
      (e.UseFetcher = "useFetcher"),
      (e.useViewTransitionState = "useViewTransitionState");
  })(Am || (Am = {}));
  var Mm;
  (function (e) {
    (e.UseFetcher = "useFetcher"),
      (e.UseFetchers = "useFetchers"),
      (e.UseScrollRestoration = "useScrollRestoration");
  })(Mm || (Mm = {}));
  const mx = "/assets/patriots_logo-BomJfTX_.webp",
    Nm = [
      { label: "About", href: "#about" },
      { label: "Tokenomics", href: "#tokenomics" },
      { label: "How to Buy", href: "#howtobuy" },
      { label: "Community", href: "#community" },
    ],
    cA = () => {
      const [e, t] = x.useState(!1),
        [n, r] = x.useState(""),
        [i, o] = x.useState(!1);
      x.useEffect(() => {
        const a = () => t(window.scrollY > 80);
        return (
          window.addEventListener("scroll", a),
          () => window.removeEventListener("scroll", a)
        );
      }, []),
        x.useEffect(() => {
          const a = ["about", "tokenomics", "howtobuy", "community"],
            l = [];
          return (
            a.forEach((u) => {
              const c = document.getElementById(u);
              if (!c) return;
              const d = new IntersectionObserver(
                ([f]) => {
                  f.isIntersecting && r(u);
                },
                { rootMargin: "-40% 0px -55% 0px" }
              );
              d.observe(c), l.push(d);
            }),
            () => l.forEach((u) => u.disconnect())
          );
        }, []);
      const s = x.useCallback((a) => {
        o(!1);
        const l = document.querySelector(a);
        l == null || l.scrollIntoView({ behavior: "smooth" });
      }, []);
      return b.jsxs("nav", {
        className: `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          e ? "glass-strong shadow-2xl" : "bg-transparent"
        }`,
        children: [
          b.jsxs("div", {
            className:
              "container mx-auto flex items-center justify-between px-4 py-3 md:px-8",
            children: [
              b.jsx("a", {
                href: "#",
                className: "flex items-center",
                children: b.jsx("img", {
                  src: mx,
                  alt: "Patriots LX Logo",
                  className: "h-14 w-14 object-contain",
                }),
              }),
              b.jsx("div", {
                className: "hidden items-center gap-8 md:flex",
                children: Nm.map((a) =>
                  b.jsx(
                    "button",
                    {
                      onClick: () => s(a.href),
                      className: `text-sm font-semibold uppercase tracking-wider transition-colors ${
                        n === a.href.slice(1)
                          ? "text-primary"
                          : e
                          ? "text-silver hover:text-foreground"
                          : "text-navy/70 hover:text-navy"
                      }`,
                      children: a.label,
                    },
                    a.href
                  )
                ),
              }),
              b.jsxs("div", {
                className: "flex items-center gap-3",
                children: [
                  b.jsx("a", {
                    href: "https://app.uniswap.org/swap?inputCurrency=NATIVE&outputCurrency=0xcomingsoon",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className:
                      "gleam hidden rounded-lg bg-primary px-5 py-2.5 text-sm font-bold uppercase tracking-wider text-primary-foreground transition-transform hover:scale-105 md:inline-flex",
                    children: "Buy $PATRIOTS",
                  }),
                  b.jsxs("button", {
                    onClick: () => o(!i),
                    className: "flex flex-col gap-1.5 md:hidden",
                    "aria-label": "Toggle menu",
                    children: [
                      b.jsx("span", {
                        className: `block h-0.5 w-6 transition-all duration-300 ${
                          e ? "bg-foreground" : "bg-navy"
                        } ${i ? "translate-y-2 rotate-45" : ""}`,
                      }),
                      b.jsx("span", {
                        className: `block h-0.5 w-6 transition-all duration-300 ${
                          e ? "bg-foreground" : "bg-navy"
                        } ${i ? "opacity-0" : ""}`,
                      }),
                      b.jsx("span", {
                        className: `block h-0.5 w-6 transition-all duration-300 ${
                          e ? "bg-foreground" : "bg-navy"
                        } ${i ? "-translate-y-2 -rotate-45" : ""}`,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          i &&
            b.jsx("div", {
              className: "glass-strong border-t border-silver/10 md:hidden",
              children: b.jsxs("div", {
                className: "container mx-auto flex flex-col gap-4 px-4 py-6",
                children: [
                  Nm.map((a) =>
                    b.jsx(
                      "button",
                      {
                        onClick: () => s(a.href),
                        className: `text-left text-lg font-semibold uppercase tracking-wider transition-colors ${
                          n === a.href.slice(1)
                            ? "text-primary"
                            : "text-silver hover:text-foreground"
                        }`,
                        children: a.label,
                      },
                      a.href
                    )
                  ),
                  b.jsx("a", {
                    href: "https://app.uniswap.org/swap?inputCurrency=NATIVE&outputCurrency=0xcomingsoon",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className:
                      "gleam mt-2 block rounded-lg bg-primary px-5 py-3 text-center text-lg font-bold uppercase tracking-wider text-primary-foreground transition-transform hover:scale-105",
                    children: "Buy $PATRIOTS",
                  }),
                ],
              }),
            }),
        ],
      });
    },
    gx = x.createContext({});
  function Qi(e) {
    const t = x.useRef(null);
    return t.current === null && (t.current = e()), t.current;
  }
  const yx = typeof window < "u",
    Xf = yx ? x.useLayoutEffect : x.useEffect,
    qf = x.createContext(null);
  function Zf(e, t) {
    e.indexOf(t) === -1 && e.push(t);
  }
  function Jf(e, t) {
    const n = e.indexOf(t);
    n > -1 && e.splice(n, 1);
  }
  const tn = (e, t, n) => (n > t ? t : n < e ? e : n);
  let Kl = () => {},
    yr = () => {};
  const On = {},
    vx = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);
  function wx(e) {
    return typeof e == "object" && e !== null;
  }
  const xx = (e) => /^0[^.\s]+$/u.test(e);
  function eh(e) {
    let t;
    return () => (t === void 0 && (t = e()), t);
  }
  const ht = (e) => e,
    dA = (e, t) => (n) => t(e(n)),
    Cs = (...e) => e.reduce(dA),
    Gi = (e, t, n) => {
      const r = t - e;
      return r === 0 ? 1 : (n - e) / r;
    };
  class th {
    constructor() {
      this.subscriptions = [];
    }
    add(t) {
      return Zf(this.subscriptions, t), () => Jf(this.subscriptions, t);
    }
    notify(t, n, r) {
      const i = this.subscriptions.length;
      if (i)
        if (i === 1) this.subscriptions[0](t, n, r);
        else
          for (let o = 0; o < i; o++) {
            const s = this.subscriptions[o];
            s && s(t, n, r);
          }
    }
    getSize() {
      return this.subscriptions.length;
    }
    clear() {
      this.subscriptions.length = 0;
    }
  }
  const Xt = (e) => e * 1e3,
    At = (e) => e / 1e3;
  function nh(e, t) {
    return t ? e * (1e3 / t) : 0;
  }
  const Sx = (e, t, n) =>
      (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e,
    fA = 1e-7,
    hA = 12;
  function pA(e, t, n, r, i) {
    let o,
      s,
      a = 0;
    do (s = t + (n - t) / 2), (o = Sx(s, r, i) - e), o > 0 ? (n = s) : (t = s);
    while (Math.abs(o) > fA && ++a < hA);
    return s;
  }
  function Ps(e, t, n, r) {
    if (e === t && n === r) return ht;
    const i = (o) => pA(o, 0, 1, e, n);
    return (o) => (o === 0 || o === 1 ? o : Sx(i(o), t, r));
  }
  const Tx = (e) => (t) => t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2,
    bx = (e) => (t) => 1 - e(1 - t),
    Ex = Ps(0.33, 1.53, 0.69, 0.99),
    rh = bx(Ex),
    Cx = Tx(rh),
    Px = (e) =>
      (e *= 2) < 1 ? 0.5 * rh(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1))),
    ih = (e) => 1 - Math.sin(Math.acos(e)),
    kx = bx(ih),
    Rx = Tx(ih),
    mA = Ps(0.42, 0, 1, 1),
    gA = Ps(0, 0, 0.58, 1),
    Ax = Ps(0.42, 0, 0.58, 1),
    yA = (e) => Array.isArray(e) && typeof e[0] != "number",
    Mx = (e) => Array.isArray(e) && typeof e[0] == "number",
    Om = {
      linear: ht,
      easeIn: mA,
      easeInOut: Ax,
      easeOut: gA,
      circIn: ih,
      circInOut: Rx,
      circOut: kx,
      backIn: rh,
      backInOut: Cx,
      backOut: Ex,
      anticipate: Px,
    },
    vA = (e) => typeof e == "string",
    Lm = (e) => {
      if (Mx(e)) {
        yr(
          e.length === 4,
          "Cubic bezier arrays must contain four numerical values.",
          "cubic-bezier-length"
        );
        const [t, n, r, i] = e;
        return Ps(t, n, r, i);
      } else if (vA(e))
        return (
          yr(
            Om[e] !== void 0,
            `Invalid easing type '${e}'`,
            "invalid-easing-type"
          ),
          Om[e]
        );
      return e;
    },
    ra = [
      "setup",
      "read",
      "resolveKeyframes",
      "preUpdate",
      "update",
      "preRender",
      "render",
      "postRender",
    ],
    Dm = { value: null, addProjectionMetrics: null };
  function wA(e, t) {
    let n = new Set(),
      r = new Set(),
      i = !1,
      o = !1;
    const s = new WeakSet();
    let a = { delta: 0, timestamp: 0, isProcessing: !1 },
      l = 0;
    function u(d) {
      s.has(d) && (c.schedule(d), e()), l++, d(a);
    }
    const c = {
      schedule: (d, f = !1, h = !1) => {
        const g = h && i ? n : r;
        return f && s.add(d), g.has(d) || g.add(d), d;
      },
      cancel: (d) => {
        r.delete(d), s.delete(d);
      },
      process: (d) => {
        if (((a = d), i)) {
          o = !0;
          return;
        }
        (i = !0),
          ([n, r] = [r, n]),
          n.forEach(u),
          t && Dm.value && Dm.value.frameloop[t].push(l),
          (l = 0),
          n.clear(),
          (i = !1),
          o && ((o = !1), c.process(d));
      },
    };
    return c;
  }
  const xA = 40;
  function Nx(e, t) {
    let n = !1,
      r = !0;
    const i = { delta: 0, timestamp: 0, isProcessing: !1 },
      o = () => (n = !0),
      s = ra.reduce((y, S) => ((y[S] = wA(o, t ? S : void 0)), y), {}),
      {
        setup: a,
        read: l,
        resolveKeyframes: u,
        preUpdate: c,
        update: d,
        preRender: f,
        render: h,
        postRender: w,
      } = s,
      g = () => {
        const y = On.useManualTiming ? i.timestamp : performance.now();
        (n = !1),
          On.useManualTiming ||
            (i.delta = r
              ? 1e3 / 60
              : Math.max(Math.min(y - i.timestamp, xA), 1)),
          (i.timestamp = y),
          (i.isProcessing = !0),
          a.process(i),
          l.process(i),
          u.process(i),
          c.process(i),
          d.process(i),
          f.process(i),
          h.process(i),
          w.process(i),
          (i.isProcessing = !1),
          n && t && ((r = !1), e(g));
      },
      v = () => {
        (n = !0), (r = !0), i.isProcessing || e(g);
      };
    return {
      schedule: ra.reduce((y, S) => {
        const C = s[S];
        return (
          (y[S] = (P, k = !1, R = !1) => (n || v(), C.schedule(P, k, R))), y
        );
      }, {}),
      cancel: (y) => {
        for (let S = 0; S < ra.length; S++) s[ra[S]].cancel(y);
      },
      state: i,
      steps: s,
    };
  }
  const {
    schedule: ae,
    cancel: Lt,
    state: Ie,
    steps: Du,
  } = Nx(typeof requestAnimationFrame < "u" ? requestAnimationFrame : ht, !0);
  let ba;
  function SA() {
    ba = void 0;
  }
  const tt = {
      now: () => (
        ba === void 0 &&
          tt.set(
            Ie.isProcessing || On.useManualTiming
              ? Ie.timestamp
              : performance.now()
          ),
        ba
      ),
      set: (e) => {
        (ba = e), queueMicrotask(SA);
      },
    },
    Ox = (e) => (t) => typeof t == "string" && t.startsWith(e),
    Lx = Ox("--"),
    TA = Ox("var(--"),
    oh = (e) => (TA(e) ? bA.test(e.split("/*")[0].trim()) : !1),
    bA =
      /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
  function Im(e) {
    return typeof e != "string" ? !1 : e.split("/*")[0].includes("var(--");
  }
  const ro = {
      test: (e) => typeof e == "number",
      parse: parseFloat,
      transform: (e) => e,
    },
    cs = { ...ro, transform: (e) => tn(0, 1, e) },
    ia = { ...ro, default: 1 },
    Fo = (e) => Math.round(e * 1e5) / 1e5,
    sh = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
  function EA(e) {
    return e == null;
  }
  const CA =
      /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
    ah = (e, t) => (n) =>
      !!(
        (typeof n == "string" && CA.test(n) && n.startsWith(e)) ||
        (t && !EA(n) && Object.prototype.hasOwnProperty.call(n, t))
      ),
    Dx = (e, t, n) => (r) => {
      if (typeof r != "string") return r;
      const [i, o, s, a] = r.match(sh);
      return {
        [e]: parseFloat(i),
        [t]: parseFloat(o),
        [n]: parseFloat(s),
        alpha: a !== void 0 ? parseFloat(a) : 1,
      };
    },
    PA = (e) => tn(0, 255, e),
    Iu = { ...ro, transform: (e) => Math.round(PA(e)) },
    Lr = {
      test: ah("rgb", "red"),
      parse: Dx("red", "green", "blue"),
      transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) =>
        "rgba(" +
        Iu.transform(e) +
        ", " +
        Iu.transform(t) +
        ", " +
        Iu.transform(n) +
        ", " +
        Fo(cs.transform(r)) +
        ")",
    };
  function kA(e) {
    let t = "",
      n = "",
      r = "",
      i = "";
    return (
      e.length > 5
        ? ((t = e.substring(1, 3)),
          (n = e.substring(3, 5)),
          (r = e.substring(5, 7)),
          (i = e.substring(7, 9)))
        : ((t = e.substring(1, 2)),
          (n = e.substring(2, 3)),
          (r = e.substring(3, 4)),
          (i = e.substring(4, 5)),
          (t += t),
          (n += n),
          (r += r),
          (i += i)),
      {
        red: parseInt(t, 16),
        green: parseInt(n, 16),
        blue: parseInt(r, 16),
        alpha: i ? parseInt(i, 16) / 255 : 1,
      }
    );
  }
  const ud = { test: ah("#"), parse: kA, transform: Lr.transform },
    ks = (e) => ({
      test: (t) =>
        typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
      parse: parseFloat,
      transform: (t) => `${t}${e}`,
    }),
    $n = ks("deg"),
    pn = ks("%"),
    U = ks("px"),
    RA = ks("vh"),
    AA = ks("vw"),
    jm = {
      ...pn,
      parse: (e) => pn.parse(e) / 100,
      transform: (e) => pn.transform(e * 100),
    },
    gi = {
      test: ah("hsl", "hue"),
      parse: Dx("hue", "saturation", "lightness"),
      transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) =>
        "hsla(" +
        Math.round(e) +
        ", " +
        pn.transform(Fo(t)) +
        ", " +
        pn.transform(Fo(n)) +
        ", " +
        Fo(cs.transform(r)) +
        ")",
    },
    Re = {
      test: (e) => Lr.test(e) || ud.test(e) || gi.test(e),
      parse: (e) =>
        Lr.test(e) ? Lr.parse(e) : gi.test(e) ? gi.parse(e) : ud.parse(e),
      transform: (e) =>
        typeof e == "string"
          ? e
          : e.hasOwnProperty("red")
          ? Lr.transform(e)
          : gi.transform(e),
      getAnimatableNone: (e) => {
        const t = Re.parse(e);
        return (t.alpha = 0), Re.transform(t);
      },
    },
    MA =
      /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
  function NA(e) {
    var t, n;
    return (
      isNaN(e) &&
      typeof e == "string" &&
      (((t = e.match(sh)) == null ? void 0 : t.length) || 0) +
        (((n = e.match(MA)) == null ? void 0 : n.length) || 0) >
        0
    );
  }
  const Ix = "number",
    jx = "color",
    OA = "var",
    LA = "var(",
    Fm = "${}",
    DA =
      /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
  function ds(e) {
    const t = e.toString(),
      n = [],
      r = { color: [], number: [], var: [] },
      i = [];
    let o = 0;
    const a = t
      .replace(
        DA,
        (l) => (
          Re.test(l)
            ? (r.color.push(o), i.push(jx), n.push(Re.parse(l)))
            : l.startsWith(LA)
            ? (r.var.push(o), i.push(OA), n.push(l))
            : (r.number.push(o), i.push(Ix), n.push(parseFloat(l))),
          ++o,
          Fm
        )
      )
      .split(Fm);
    return { values: n, split: a, indexes: r, types: i };
  }
  function Fx(e) {
    return ds(e).values;
  }
  function Vx(e) {
    const { split: t, types: n } = ds(e),
      r = t.length;
    return (i) => {
      let o = "";
      for (let s = 0; s < r; s++)
        if (((o += t[s]), i[s] !== void 0)) {
          const a = n[s];
          a === Ix
            ? (o += Fo(i[s]))
            : a === jx
            ? (o += Re.transform(i[s]))
            : (o += i[s]);
        }
      return o;
    };
  }
  const IA = (e) =>
    typeof e == "number" ? 0 : Re.test(e) ? Re.getAnimatableNone(e) : e;
  function jA(e) {
    const t = Fx(e);
    return Vx(e)(t.map(IA));
  }
  const vr = {
    test: NA,
    parse: Fx,
    createTransformer: Vx,
    getAnimatableNone: jA,
  };
  function ju(e, t, n) {
    return (
      n < 0 && (n += 1),
      n > 1 && (n -= 1),
      n < 1 / 6
        ? e + (t - e) * 6 * n
        : n < 1 / 2
        ? t
        : n < 2 / 3
        ? e + (t - e) * (2 / 3 - n) * 6
        : e
    );
  }
  function FA({ hue: e, saturation: t, lightness: n, alpha: r }) {
    (e /= 360), (t /= 100), (n /= 100);
    let i = 0,
      o = 0,
      s = 0;
    if (!t) i = o = s = n;
    else {
      const a = n < 0.5 ? n * (1 + t) : n + t - n * t,
        l = 2 * n - a;
      (i = ju(l, a, e + 1 / 3)), (o = ju(l, a, e)), (s = ju(l, a, e - 1 / 3));
    }
    return {
      red: Math.round(i * 255),
      green: Math.round(o * 255),
      blue: Math.round(s * 255),
      alpha: r,
    };
  }
  function ul(e, t) {
    return (n) => (n > 0 ? t : e);
  }
  const Te = (e, t, n) => e + (t - e) * n,
    Fu = (e, t, n) => {
      const r = e * e,
        i = n * (t * t - r) + r;
      return i < 0 ? 0 : Math.sqrt(i);
    },
    VA = [ud, Lr, gi],
    _A = (e) => VA.find((t) => t.test(e));
  function Vm(e) {
    const t = _A(e);
    if (
      (Kl(
        !!t,
        `'${e}' is not an animatable color. Use the equivalent color code instead.`,
        "color-not-animatable"
      ),
      !t)
    )
      return !1;
    let n = t.parse(e);
    return t === gi && (n = FA(n)), n;
  }
  const _m = (e, t) => {
      const n = Vm(e),
        r = Vm(t);
      if (!n || !r) return ul(e, t);
      const i = { ...n };
      return (o) => (
        (i.red = Fu(n.red, r.red, o)),
        (i.green = Fu(n.green, r.green, o)),
        (i.blue = Fu(n.blue, r.blue, o)),
        (i.alpha = Te(n.alpha, r.alpha, o)),
        Lr.transform(i)
      );
    },
    cd = new Set(["none", "hidden"]);
  function BA(e, t) {
    return cd.has(e) ? (n) => (n <= 0 ? e : t) : (n) => (n >= 1 ? t : e);
  }
  function zA(e, t) {
    return (n) => Te(e, t, n);
  }
  function lh(e) {
    return typeof e == "number"
      ? zA
      : typeof e == "string"
      ? oh(e)
        ? ul
        : Re.test(e)
        ? _m
        : WA
      : Array.isArray(e)
      ? _x
      : typeof e == "object"
      ? Re.test(e)
        ? _m
        : $A
      : ul;
  }
  function _x(e, t) {
    const n = [...e],
      r = n.length,
      i = e.map((o, s) => lh(o)(o, t[s]));
    return (o) => {
      for (let s = 0; s < r; s++) n[s] = i[s](o);
      return n;
    };
  }
  function $A(e, t) {
    const n = { ...e, ...t },
      r = {};
    for (const i in n)
      e[i] !== void 0 && t[i] !== void 0 && (r[i] = lh(e[i])(e[i], t[i]));
    return (i) => {
      for (const o in r) n[o] = r[o](i);
      return n;
    };
  }
  function UA(e, t) {
    const n = [],
      r = { color: 0, var: 0, number: 0 };
    for (let i = 0; i < t.values.length; i++) {
      const o = t.types[i],
        s = e.indexes[o][r[o]],
        a = e.values[s] ?? 0;
      (n[i] = a), r[o]++;
    }
    return n;
  }
  const WA = (e, t) => {
    const n = vr.createTransformer(t),
      r = ds(e),
      i = ds(t);
    return r.indexes.var.length === i.indexes.var.length &&
      r.indexes.color.length === i.indexes.color.length &&
      r.indexes.number.length >= i.indexes.number.length
      ? (cd.has(e) && !i.values.length) || (cd.has(t) && !r.values.length)
        ? BA(e, t)
        : Cs(_x(UA(r, i), i.values), n)
      : (Kl(
          !0,
          `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`,
          "complex-values-different"
        ),
        ul(e, t));
  };
  function Bx(e, t, n) {
    return typeof e == "number" && typeof t == "number" && typeof n == "number"
      ? Te(e, t, n)
      : lh(e)(e, t);
  }
  const HA = (e) => {
      const t = ({ timestamp: n }) => e(n);
      return {
        start: (n = !0) => ae.update(t, n),
        stop: () => Lt(t),
        now: () => (Ie.isProcessing ? Ie.timestamp : tt.now()),
      };
    },
    zx = (e, t, n = 10) => {
      let r = "";
      const i = Math.max(Math.round(t / n), 2);
      for (let o = 0; o < i; o++)
        r += Math.round(e(o / (i - 1)) * 1e4) / 1e4 + ", ";
      return `linear(${r.substring(0, r.length - 2)})`;
    },
    cl = 2e4;
  function uh(e) {
    let t = 0;
    const n = 50;
    let r = e.next(t);
    for (; !r.done && t < cl; ) (t += n), (r = e.next(t));
    return t >= cl ? 1 / 0 : t;
  }
  function KA(e, t = 100, n) {
    const r = n({ ...e, keyframes: [0, t] }),
      i = Math.min(uh(r), cl);
    return {
      type: "keyframes",
      ease: (o) => r.next(i * o).value / t,
      duration: At(i),
    };
  }
  const YA = 5;
  function $x(e, t, n) {
    const r = Math.max(t - YA, 0);
    return nh(n - e(r), t - r);
  }
  const we = {
      stiffness: 100,
      damping: 10,
      mass: 1,
      velocity: 0,
      duration: 800,
      bounce: 0.3,
      visualDuration: 0.3,
      restSpeed: { granular: 0.01, default: 2 },
      restDelta: { granular: 0.005, default: 0.5 },
      minDuration: 0.01,
      maxDuration: 10,
      minDamping: 0.05,
      maxDamping: 1,
    },
    Vu = 0.001;
  function QA({
    duration: e = we.duration,
    bounce: t = we.bounce,
    velocity: n = we.velocity,
    mass: r = we.mass,
  }) {
    let i, o;
    Kl(
      e <= Xt(we.maxDuration),
      "Spring duration must be 10 seconds or less",
      "spring-duration-limit"
    );
    let s = 1 - t;
    (s = tn(we.minDamping, we.maxDamping, s)),
      (e = tn(we.minDuration, we.maxDuration, At(e))),
      s < 1
        ? ((i = (u) => {
            const c = u * s,
              d = c * e,
              f = c - n,
              h = dd(u, s),
              w = Math.exp(-d);
            return Vu - (f / h) * w;
          }),
          (o = (u) => {
            const d = u * s * e,
              f = d * n + n,
              h = Math.pow(s, 2) * Math.pow(u, 2) * e,
              w = Math.exp(-d),
              g = dd(Math.pow(u, 2), s);
            return ((-i(u) + Vu > 0 ? -1 : 1) * ((f - h) * w)) / g;
          }))
        : ((i = (u) => {
            const c = Math.exp(-u * e),
              d = (u - n) * e + 1;
            return -Vu + c * d;
          }),
          (o = (u) => {
            const c = Math.exp(-u * e),
              d = (n - u) * (e * e);
            return c * d;
          }));
    const a = 5 / e,
      l = XA(i, o, a);
    if (((e = Xt(e)), isNaN(l)))
      return { stiffness: we.stiffness, damping: we.damping, duration: e };
    {
      const u = Math.pow(l, 2) * r;
      return { stiffness: u, damping: s * 2 * Math.sqrt(r * u), duration: e };
    }
  }
  const GA = 12;
  function XA(e, t, n) {
    let r = n;
    for (let i = 1; i < GA; i++) r = r - e(r) / t(r);
    return r;
  }
  function dd(e, t) {
    return e * Math.sqrt(1 - t * t);
  }
  const qA = ["duration", "bounce"],
    ZA = ["stiffness", "damping", "mass"];
  function Bm(e, t) {
    return t.some((n) => e[n] !== void 0);
  }
  function JA(e) {
    let t = {
      velocity: we.velocity,
      stiffness: we.stiffness,
      damping: we.damping,
      mass: we.mass,
      isResolvedFromDuration: !1,
      ...e,
    };
    if (!Bm(e, ZA) && Bm(e, qA))
      if (e.visualDuration) {
        const n = e.visualDuration,
          r = (2 * Math.PI) / (n * 1.2),
          i = r * r,
          o = 2 * tn(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
        t = { ...t, mass: we.mass, stiffness: i, damping: o };
      } else {
        const n = QA(e);
        (t = { ...t, ...n, mass: we.mass }), (t.isResolvedFromDuration = !0);
      }
    return t;
  }
  function dl(e = we.visualDuration, t = we.bounce) {
    const n =
      typeof e != "object"
        ? { visualDuration: e, keyframes: [0, 1], bounce: t }
        : e;
    let { restSpeed: r, restDelta: i } = n;
    const o = n.keyframes[0],
      s = n.keyframes[n.keyframes.length - 1],
      a = { done: !1, value: o },
      {
        stiffness: l,
        damping: u,
        mass: c,
        duration: d,
        velocity: f,
        isResolvedFromDuration: h,
      } = JA({ ...n, velocity: -At(n.velocity || 0) }),
      w = f || 0,
      g = u / (2 * Math.sqrt(l * c)),
      v = s - o,
      p = At(Math.sqrt(l / c)),
      m = Math.abs(v) < 5;
    r || (r = m ? we.restSpeed.granular : we.restSpeed.default),
      i || (i = m ? we.restDelta.granular : we.restDelta.default);
    let y;
    if (g < 1) {
      const C = dd(p, g);
      y = (P) => {
        const k = Math.exp(-g * p * P);
        return (
          s -
          k * (((w + g * p * v) / C) * Math.sin(C * P) + v * Math.cos(C * P))
        );
      };
    } else if (g === 1) y = (C) => s - Math.exp(-p * C) * (v + (w + p * v) * C);
    else {
      const C = p * Math.sqrt(g * g - 1);
      y = (P) => {
        const k = Math.exp(-g * p * P),
          R = Math.min(C * P, 300);
        return (
          s - (k * ((w + g * p * v) * Math.sinh(R) + C * v * Math.cosh(R))) / C
        );
      };
    }
    const S = {
      calculatedDuration: (h && d) || null,
      next: (C) => {
        const P = y(C);
        if (h) a.done = C >= d;
        else {
          let k = C === 0 ? w : 0;
          g < 1 && (k = C === 0 ? Xt(w) : $x(y, C, P));
          const R = Math.abs(k) <= r,
            D = Math.abs(s - P) <= i;
          a.done = R && D;
        }
        return (a.value = a.done ? s : P), a;
      },
      toString: () => {
        const C = Math.min(uh(S), cl),
          P = zx((k) => S.next(C * k).value, C, 30);
        return C + "ms " + P;
      },
      toTransition: () => {},
    };
    return S;
  }
  dl.applyToOptions = (e) => {
    const t = KA(e, 100, dl);
    return (
      (e.ease = t.ease),
      (e.duration = Xt(t.duration)),
      (e.type = "keyframes"),
      e
    );
  };
  function fd({
    keyframes: e,
    velocity: t = 0,
    power: n = 0.8,
    timeConstant: r = 325,
    bounceDamping: i = 10,
    bounceStiffness: o = 500,
    modifyTarget: s,
    min: a,
    max: l,
    restDelta: u = 0.5,
    restSpeed: c,
  }) {
    const d = e[0],
      f = { done: !1, value: d },
      h = (R) => (a !== void 0 && R < a) || (l !== void 0 && R > l),
      w = (R) =>
        a === void 0
          ? l
          : l === void 0 || Math.abs(a - R) < Math.abs(l - R)
          ? a
          : l;
    let g = n * t;
    const v = d + g,
      p = s === void 0 ? v : s(v);
    p !== v && (g = p - d);
    const m = (R) => -g * Math.exp(-R / r),
      y = (R) => p + m(R),
      S = (R) => {
        const D = m(R),
          L = y(R);
        (f.done = Math.abs(D) <= u), (f.value = f.done ? p : L);
      };
    let C, P;
    const k = (R) => {
      h(f.value) &&
        ((C = R),
        (P = dl({
          keyframes: [f.value, w(f.value)],
          velocity: $x(y, R, f.value),
          damping: i,
          stiffness: o,
          restDelta: u,
          restSpeed: c,
        })));
    };
    return (
      k(0),
      {
        calculatedDuration: null,
        next: (R) => {
          let D = !1;
          return (
            !P && C === void 0 && ((D = !0), S(R), k(R)),
            C !== void 0 && R >= C ? P.next(R - C) : (!D && S(R), f)
          );
        },
      }
    );
  }
  function eM(e, t, n) {
    const r = [],
      i = n || On.mix || Bx,
      o = e.length - 1;
    for (let s = 0; s < o; s++) {
      let a = i(e[s], e[s + 1]);
      if (t) {
        const l = Array.isArray(t) ? t[s] || ht : t;
        a = Cs(l, a);
      }
      r.push(a);
    }
    return r;
  }
  function ch(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
    const o = e.length;
    if (
      (yr(
        o === t.length,
        "Both input and output ranges must be the same length",
        "range-length"
      ),
      o === 1)
    )
      return () => t[0];
    if (o === 2 && t[0] === t[1]) return () => t[1];
    const s = e[0] === e[1];
    e[0] > e[o - 1] && ((e = [...e].reverse()), (t = [...t].reverse()));
    const a = eM(t, r, i),
      l = a.length,
      u = (c) => {
        if (s && c < e[0]) return t[0];
        let d = 0;
        if (l > 1) for (; d < e.length - 2 && !(c < e[d + 1]); d++);
        const f = Gi(e[d], e[d + 1], c);
        return a[d](f);
      };
    return n ? (c) => u(tn(e[0], e[o - 1], c)) : u;
  }
  function tM(e, t) {
    const n = e[e.length - 1];
    for (let r = 1; r <= t; r++) {
      const i = Gi(0, t, r);
      e.push(Te(n, 1, i));
    }
  }
  function Ux(e) {
    const t = [0];
    return tM(t, e.length - 1), t;
  }
  function nM(e, t) {
    return e.map((n) => n * t);
  }
  function rM(e, t) {
    return e.map(() => t || Ax).splice(0, e.length - 1);
  }
  function Vo({
    duration: e = 300,
    keyframes: t,
    times: n,
    ease: r = "easeInOut",
  }) {
    const i = yA(r) ? r.map(Lm) : Lm(r),
      o = { done: !1, value: t[0] },
      s = nM(n && n.length === t.length ? n : Ux(t), e),
      a = ch(s, t, { ease: Array.isArray(i) ? i : rM(t, i) });
    return {
      calculatedDuration: e,
      next: (l) => ((o.value = a(l)), (o.done = l >= e), o),
    };
  }
  const iM = (e) => e !== null;
  function dh(e, { repeat: t, repeatType: n = "loop" }, r, i = 1) {
    const o = e.filter(iM),
      a = i < 0 || (t && n !== "loop" && t % 2 === 1) ? 0 : o.length - 1;
    return !a || r === void 0 ? o[a] : r;
  }
  const oM = { decay: fd, inertia: fd, tween: Vo, keyframes: Vo, spring: dl };
  function Wx(e) {
    typeof e.type == "string" && (e.type = oM[e.type]);
  }
  class fh {
    constructor() {
      this.updateFinished();
    }
    get finished() {
      return this._finished;
    }
    updateFinished() {
      this._finished = new Promise((t) => {
        this.resolve = t;
      });
    }
    notifyFinished() {
      this.resolve();
    }
    then(t, n) {
      return this.finished.then(t, n);
    }
  }
  const sM = (e) => e / 100;
  class hh extends fh {
    constructor(t) {
      super(),
        (this.state = "idle"),
        (this.startTime = null),
        (this.isStopped = !1),
        (this.currentTime = 0),
        (this.holdTime = null),
        (this.playbackSpeed = 1),
        (this.stop = () => {
          var r, i;
          const { motionValue: n } = this.options;
          n && n.updatedAt !== tt.now() && this.tick(tt.now()),
            (this.isStopped = !0),
            this.state !== "idle" &&
              (this.teardown(),
              (i = (r = this.options).onStop) == null || i.call(r));
        }),
        (this.options = t),
        this.initAnimation(),
        this.play(),
        t.autoplay === !1 && this.pause();
    }
    initAnimation() {
      const { options: t } = this;
      Wx(t);
      const {
        type: n = Vo,
        repeat: r = 0,
        repeatDelay: i = 0,
        repeatType: o,
        velocity: s = 0,
      } = t;
      let { keyframes: a } = t;
      const l = n || Vo;
      l !== Vo &&
        typeof a[0] != "number" &&
        ((this.mixKeyframes = Cs(sM, Bx(a[0], a[1]))), (a = [0, 100]));
      const u = l({ ...t, keyframes: a });
      o === "mirror" &&
        (this.mirroredGenerator = l({
          ...t,
          keyframes: [...a].reverse(),
          velocity: -s,
        })),
        u.calculatedDuration === null && (u.calculatedDuration = uh(u));
      const { calculatedDuration: c } = u;
      (this.calculatedDuration = c),
        (this.resolvedDuration = c + i),
        (this.totalDuration = this.resolvedDuration * (r + 1) - i),
        (this.generator = u);
    }
    updateTime(t) {
      const n = Math.round(t - this.startTime) * this.playbackSpeed;
      this.holdTime !== null
        ? (this.currentTime = this.holdTime)
        : (this.currentTime = n);
    }
    tick(t, n = !1) {
      const {
        generator: r,
        totalDuration: i,
        mixKeyframes: o,
        mirroredGenerator: s,
        resolvedDuration: a,
        calculatedDuration: l,
      } = this;
      if (this.startTime === null) return r.next(0);
      const {
        delay: u = 0,
        keyframes: c,
        repeat: d,
        repeatType: f,
        repeatDelay: h,
        type: w,
        onUpdate: g,
        finalKeyframe: v,
      } = this.options;
      this.speed > 0
        ? (this.startTime = Math.min(this.startTime, t))
        : this.speed < 0 &&
          (this.startTime = Math.min(t - i / this.speed, this.startTime)),
        n ? (this.currentTime = t) : this.updateTime(t);
      const p = this.currentTime - u * (this.playbackSpeed >= 0 ? 1 : -1),
        m = this.playbackSpeed >= 0 ? p < 0 : p > i;
      (this.currentTime = Math.max(p, 0)),
        this.state === "finished" &&
          this.holdTime === null &&
          (this.currentTime = i);
      let y = this.currentTime,
        S = r;
      if (d) {
        const R = Math.min(this.currentTime, i) / a;
        let D = Math.floor(R),
          L = R % 1;
        !L && R >= 1 && (L = 1),
          L === 1 && D--,
          (D = Math.min(D, d + 1)),
          !!(D % 2) &&
            (f === "reverse"
              ? ((L = 1 - L), h && (L -= h / a))
              : f === "mirror" && (S = s)),
          (y = tn(0, 1, L) * a);
      }
      const C = m ? { done: !1, value: c[0] } : S.next(y);
      o && (C.value = o(C.value));
      let { done: P } = C;
      !m &&
        l !== null &&
        (P =
          this.playbackSpeed >= 0
            ? this.currentTime >= i
            : this.currentTime <= 0);
      const k =
        this.holdTime === null &&
        (this.state === "finished" || (this.state === "running" && P));
      return (
        k && w !== fd && (C.value = dh(c, this.options, v, this.speed)),
        g && g(C.value),
        k && this.finish(),
        C
      );
    }
    then(t, n) {
      return this.finished.then(t, n);
    }
    get duration() {
      return At(this.calculatedDuration);
    }
    get iterationDuration() {
      const { delay: t = 0 } = this.options || {};
      return this.duration + At(t);
    }
    get time() {
      return At(this.currentTime);
    }
    set time(t) {
      var n;
      (t = Xt(t)),
        (this.currentTime = t),
        this.startTime === null ||
        this.holdTime !== null ||
        this.playbackSpeed === 0
          ? (this.holdTime = t)
          : this.driver &&
            (this.startTime = this.driver.now() - t / this.playbackSpeed),
        (n = this.driver) == null || n.start(!1);
    }
    get speed() {
      return this.playbackSpeed;
    }
    set speed(t) {
      this.updateTime(tt.now());
      const n = this.playbackSpeed !== t;
      (this.playbackSpeed = t), n && (this.time = At(this.currentTime));
    }
    play() {
      var i, o;
      if (this.isStopped) return;
      const { driver: t = HA, startTime: n } = this.options;
      this.driver || (this.driver = t((s) => this.tick(s))),
        (o = (i = this.options).onPlay) == null || o.call(i);
      const r = this.driver.now();
      this.state === "finished"
        ? (this.updateFinished(), (this.startTime = r))
        : this.holdTime !== null
        ? (this.startTime = r - this.holdTime)
        : this.startTime || (this.startTime = n ?? r),
        this.state === "finished" &&
          this.speed < 0 &&
          (this.startTime += this.calculatedDuration),
        (this.holdTime = null),
        (this.state = "running"),
        this.driver.start();
    }
    pause() {
      (this.state = "paused"),
        this.updateTime(tt.now()),
        (this.holdTime = this.currentTime);
    }
    complete() {
      this.state !== "running" && this.play(),
        (this.state = "finished"),
        (this.holdTime = null);
    }
    finish() {
      var t, n;
      this.notifyFinished(),
        this.teardown(),
        (this.state = "finished"),
        (n = (t = this.options).onComplete) == null || n.call(t);
    }
    cancel() {
      var t, n;
      (this.holdTime = null),
        (this.startTime = 0),
        this.tick(0),
        this.teardown(),
        (n = (t = this.options).onCancel) == null || n.call(t);
    }
    teardown() {
      (this.state = "idle"),
        this.stopDriver(),
        (this.startTime = this.holdTime = null);
    }
    stopDriver() {
      this.driver && (this.driver.stop(), (this.driver = void 0));
    }
    sample(t) {
      return (this.startTime = 0), this.tick(t, !0);
    }
    attachTimeline(t) {
      var n;
      return (
        this.options.allowFlatten &&
          ((this.options.type = "keyframes"),
          (this.options.ease = "linear"),
          this.initAnimation()),
        (n = this.driver) == null || n.stop(),
        t.observe(this)
      );
    }
  }
  function aM(e) {
    for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
  }
  const Dr = (e) => (e * 180) / Math.PI,
    hd = (e) => {
      const t = Dr(Math.atan2(e[1], e[0]));
      return pd(t);
    },
    lM = {
      x: 4,
      y: 5,
      translateX: 4,
      translateY: 5,
      scaleX: 0,
      scaleY: 3,
      scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
      rotate: hd,
      rotateZ: hd,
      skewX: (e) => Dr(Math.atan(e[1])),
      skewY: (e) => Dr(Math.atan(e[2])),
      skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2,
    },
    pd = (e) => ((e = e % 360), e < 0 && (e += 360), e),
    zm = hd,
    $m = (e) => Math.sqrt(e[0] * e[0] + e[1] * e[1]),
    Um = (e) => Math.sqrt(e[4] * e[4] + e[5] * e[5]),
    uM = {
      x: 12,
      y: 13,
      z: 14,
      translateX: 12,
      translateY: 13,
      translateZ: 14,
      scaleX: $m,
      scaleY: Um,
      scale: (e) => ($m(e) + Um(e)) / 2,
      rotateX: (e) => pd(Dr(Math.atan2(e[6], e[5]))),
      rotateY: (e) => pd(Dr(Math.atan2(-e[2], e[0]))),
      rotateZ: zm,
      rotate: zm,
      skewX: (e) => Dr(Math.atan(e[4])),
      skewY: (e) => Dr(Math.atan(e[1])),
      skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2,
    };
  function md(e) {
    return e.includes("scale") ? 1 : 0;
  }
  function gd(e, t) {
    if (!e || e === "none") return md(t);
    const n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
    let r, i;
    if (n) (r = uM), (i = n);
    else {
      const a = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
      (r = lM), (i = a);
    }
    if (!i) return md(t);
    const o = r[t],
      s = i[1].split(",").map(dM);
    return typeof o == "function" ? o(s) : s[o];
  }
  const cM = (e, t) => {
    const { transform: n = "none" } = getComputedStyle(e);
    return gd(n, t);
  };
  function dM(e) {
    return parseFloat(e.trim());
  }
  const io = [
      "transformPerspective",
      "x",
      "y",
      "z",
      "translateX",
      "translateY",
      "translateZ",
      "scale",
      "scaleX",
      "scaleY",
      "rotate",
      "rotateX",
      "rotateY",
      "rotateZ",
      "skew",
      "skewX",
      "skewY",
    ],
    oo = new Set(io),
    Wm = (e) => e === ro || e === U,
    fM = new Set(["x", "y", "z"]),
    hM = io.filter((e) => !fM.has(e));
  function pM(e) {
    const t = [];
    return (
      hM.forEach((n) => {
        const r = e.getValue(n);
        r !== void 0 &&
          (t.push([n, r.get()]), r.set(n.startsWith("scale") ? 1 : 0));
      }),
      t
    );
  }
  const nr = {
    width: ({ x: e }, { paddingLeft: t = "0", paddingRight: n = "0" }) =>
      e.max - e.min - parseFloat(t) - parseFloat(n),
    height: ({ y: e }, { paddingTop: t = "0", paddingBottom: n = "0" }) =>
      e.max - e.min - parseFloat(t) - parseFloat(n),
    top: (e, { top: t }) => parseFloat(t),
    left: (e, { left: t }) => parseFloat(t),
    bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min),
    right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min),
    x: (e, { transform: t }) => gd(t, "x"),
    y: (e, { transform: t }) => gd(t, "y"),
  };
  nr.translateX = nr.x;
  nr.translateY = nr.y;
  const Ur = new Set();
  let yd = !1,
    vd = !1,
    wd = !1;
  function Hx() {
    if (vd) {
      const e = Array.from(Ur).filter((r) => r.needsMeasurement),
        t = new Set(e.map((r) => r.element)),
        n = new Map();
      t.forEach((r) => {
        const i = pM(r);
        i.length && (n.set(r, i), r.render());
      }),
        e.forEach((r) => r.measureInitialState()),
        t.forEach((r) => {
          r.render();
          const i = n.get(r);
          i &&
            i.forEach(([o, s]) => {
              var a;
              (a = r.getValue(o)) == null || a.set(s);
            });
        }),
        e.forEach((r) => r.measureEndState()),
        e.forEach((r) => {
          r.suspendedScrollY !== void 0 &&
            window.scrollTo(0, r.suspendedScrollY);
        });
    }
    (vd = !1), (yd = !1), Ur.forEach((e) => e.complete(wd)), Ur.clear();
  }
  function Kx() {
    Ur.forEach((e) => {
      e.readKeyframes(), e.needsMeasurement && (vd = !0);
    });
  }
  function mM() {
    (wd = !0), Kx(), Hx(), (wd = !1);
  }
  class ph {
    constructor(t, n, r, i, o, s = !1) {
      (this.state = "pending"),
        (this.isAsync = !1),
        (this.needsMeasurement = !1),
        (this.unresolvedKeyframes = [...t]),
        (this.onComplete = n),
        (this.name = r),
        (this.motionValue = i),
        (this.element = o),
        (this.isAsync = s);
    }
    scheduleResolve() {
      (this.state = "scheduled"),
        this.isAsync
          ? (Ur.add(this),
            yd || ((yd = !0), ae.read(Kx), ae.resolveKeyframes(Hx)))
          : (this.readKeyframes(), this.complete());
    }
    readKeyframes() {
      const {
        unresolvedKeyframes: t,
        name: n,
        element: r,
        motionValue: i,
      } = this;
      if (t[0] === null) {
        const o = i == null ? void 0 : i.get(),
          s = t[t.length - 1];
        if (o !== void 0) t[0] = o;
        else if (r && n) {
          const a = r.readValue(n, s);
          a != null && (t[0] = a);
        }
        t[0] === void 0 && (t[0] = s), i && o === void 0 && i.set(t[0]);
      }
      aM(t);
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete(t = !1) {
      (this.state = "complete"),
        this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t),
        Ur.delete(this);
    }
    cancel() {
      this.state === "scheduled" && (Ur.delete(this), (this.state = "pending"));
    }
    resume() {
      this.state === "pending" && this.scheduleResolve();
    }
  }
  const gM = (e) => e.startsWith("--");
  function yM(e, t, n) {
    gM(t) ? e.style.setProperty(t, n) : (e.style[t] = n);
  }
  const Yx = eh(() => window.ScrollTimeline !== void 0),
    vM = {};
  function wM(e, t) {
    const n = eh(e);
    return () => vM[t] ?? n();
  }
  const Qx = wM(() => {
      try {
        document
          .createElement("div")
          .animate({ opacity: 0 }, { easing: "linear(0, 1)" });
      } catch {
        return !1;
      }
      return !0;
    }, "linearEasing"),
    Po = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`,
    Hm = {
      linear: "linear",
      ease: "ease",
      easeIn: "ease-in",
      easeOut: "ease-out",
      easeInOut: "ease-in-out",
      circIn: Po([0, 0.65, 0.55, 1]),
      circOut: Po([0.55, 0, 1, 0.45]),
      backIn: Po([0.31, 0.01, 0.66, -0.59]),
      backOut: Po([0.33, 1.53, 0.69, 0.99]),
    };
  function Gx(e, t) {
    if (e)
      return typeof e == "function"
        ? Qx()
          ? zx(e, t)
          : "ease-out"
        : Mx(e)
        ? Po(e)
        : Array.isArray(e)
        ? e.map((n) => Gx(n, t) || Hm.easeOut)
        : Hm[e];
  }
  function xM(
    e,
    t,
    n,
    {
      delay: r = 0,
      duration: i = 300,
      repeat: o = 0,
      repeatType: s = "loop",
      ease: a = "easeOut",
      times: l,
    } = {},
    u = void 0
  ) {
    const c = { [t]: n };
    l && (c.offset = l);
    const d = Gx(a, i);
    Array.isArray(d) && (c.easing = d);
    const f = {
      delay: r,
      duration: i,
      easing: Array.isArray(d) ? "linear" : d,
      fill: "both",
      iterations: o + 1,
      direction: s === "reverse" ? "alternate" : "normal",
    };
    return u && (f.pseudoElement = u), e.animate(c, f);
  }
  function Xx(e) {
    return typeof e == "function" && "applyToOptions" in e;
  }
  function SM({ type: e, ...t }) {
    return Xx(e) && Qx()
      ? e.applyToOptions(t)
      : (t.duration ?? (t.duration = 300), t.ease ?? (t.ease = "easeOut"), t);
  }
  class TM extends fh {
    constructor(t) {
      if (
        (super(),
        (this.finishedTime = null),
        (this.isStopped = !1),
        (this.manualStartTime = null),
        !t)
      )
        return;
      const {
        element: n,
        name: r,
        keyframes: i,
        pseudoElement: o,
        allowFlatten: s = !1,
        finalKeyframe: a,
        onComplete: l,
      } = t;
      (this.isPseudoElement = !!o),
        (this.allowFlatten = s),
        (this.options = t),
        yr(
          typeof t.type != "string",
          `Mini animate() doesn't support "type" as a string.`,
          "mini-spring"
        );
      const u = SM(t);
      (this.animation = xM(n, r, i, u, o)),
        u.autoplay === !1 && this.animation.pause(),
        (this.animation.onfinish = () => {
          if (((this.finishedTime = this.time), !o)) {
            const c = dh(i, this.options, a, this.speed);
            this.updateMotionValue ? this.updateMotionValue(c) : yM(n, r, c),
              this.animation.cancel();
          }
          l == null || l(), this.notifyFinished();
        });
    }
    play() {
      this.isStopped ||
        ((this.manualStartTime = null),
        this.animation.play(),
        this.state === "finished" && this.updateFinished());
    }
    pause() {
      this.animation.pause();
    }
    complete() {
      var t, n;
      (n = (t = this.animation).finish) == null || n.call(t);
    }
    cancel() {
      try {
        this.animation.cancel();
      } catch {}
    }
    stop() {
      if (this.isStopped) return;
      this.isStopped = !0;
      const { state: t } = this;
      t === "idle" ||
        t === "finished" ||
        (this.updateMotionValue
          ? this.updateMotionValue()
          : this.commitStyles(),
        this.isPseudoElement || this.cancel());
    }
    commitStyles() {
      var n, r, i;
      const t = (n = this.options) == null ? void 0 : n.element;
      !this.isPseudoElement &&
        t != null &&
        t.isConnected &&
        ((i = (r = this.animation).commitStyles) == null || i.call(r));
    }
    get duration() {
      var n, r;
      const t =
        ((r =
          (n = this.animation.effect) == null ? void 0 : n.getComputedTiming) ==
        null
          ? void 0
          : r.call(n).duration) || 0;
      return At(Number(t));
    }
    get iterationDuration() {
      const { delay: t = 0 } = this.options || {};
      return this.duration + At(t);
    }
    get time() {
      return At(Number(this.animation.currentTime) || 0);
    }
    set time(t) {
      (this.manualStartTime = null),
        (this.finishedTime = null),
        (this.animation.currentTime = Xt(t));
    }
    get speed() {
      return this.animation.playbackRate;
    }
    set speed(t) {
      t < 0 && (this.finishedTime = null), (this.animation.playbackRate = t);
    }
    get state() {
      return this.finishedTime !== null ? "finished" : this.animation.playState;
    }
    get startTime() {
      return this.manualStartTime ?? Number(this.animation.startTime);
    }
    set startTime(t) {
      this.manualStartTime = this.animation.startTime = t;
    }
    attachTimeline({ timeline: t, observe: n }) {
      var r;
      return (
        this.allowFlatten &&
          ((r = this.animation.effect) == null ||
            r.updateTiming({ easing: "linear" })),
        (this.animation.onfinish = null),
        t && Yx() ? ((this.animation.timeline = t), ht) : n(this)
      );
    }
  }
  const qx = { anticipate: Px, backInOut: Cx, circInOut: Rx };
  function bM(e) {
    return e in qx;
  }
  function EM(e) {
    typeof e.ease == "string" && bM(e.ease) && (e.ease = qx[e.ease]);
  }
  const _u = 10;
  class CM extends TM {
    constructor(t) {
      EM(t),
        Wx(t),
        super(t),
        t.startTime !== void 0 && (this.startTime = t.startTime),
        (this.options = t);
    }
    updateMotionValue(t) {
      const {
        motionValue: n,
        onUpdate: r,
        onComplete: i,
        element: o,
        ...s
      } = this.options;
      if (!n) return;
      if (t !== void 0) {
        n.set(t);
        return;
      }
      const a = new hh({ ...s, autoplay: !1 }),
        l = Math.max(_u, tt.now() - this.startTime),
        u = tn(0, _u, l - _u);
      n.setWithVelocity(
        a.sample(Math.max(0, l - u)).value,
        a.sample(l).value,
        u
      ),
        a.stop();
    }
  }
  const Km = (e, t) =>
    t === "zIndex"
      ? !1
      : !!(
          typeof e == "number" ||
          Array.isArray(e) ||
          (typeof e == "string" &&
            (vr.test(e) || e === "0") &&
            !e.startsWith("url("))
        );
  function PM(e) {
    const t = e[0];
    if (e.length === 1) return !0;
    for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
  }
  function kM(e, t, n, r) {
    const i = e[0];
    if (i === null) return !1;
    if (t === "display" || t === "visibility") return !0;
    const o = e[e.length - 1],
      s = Km(i, t),
      a = Km(o, t);
    return (
      Kl(
        s === a,
        `You are trying to animate ${t} from "${i}" to "${o}". "${
          s ? o : i
        }" is not an animatable value.`,
        "value-not-animatable"
      ),
      !s || !a ? !1 : PM(e) || ((n === "spring" || Xx(n)) && r)
    );
  }
  function xd(e) {
    (e.duration = 0), (e.type = "keyframes");
  }
  const RM = new Set(["opacity", "clipPath", "filter", "transform"]),
    AM = eh(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
  function MM(e) {
    var c;
    const {
      motionValue: t,
      name: n,
      repeatDelay: r,
      repeatType: i,
      damping: o,
      type: s,
    } = e;
    if (
      !(
        ((c = t == null ? void 0 : t.owner) == null
          ? void 0
          : c.current) instanceof HTMLElement
      )
    )
      return !1;
    const { onUpdate: l, transformTemplate: u } = t.owner.getProps();
    return (
      AM() &&
      n &&
      RM.has(n) &&
      (n !== "transform" || !u) &&
      !l &&
      !r &&
      i !== "mirror" &&
      o !== 0 &&
      s !== "inertia"
    );
  }
  const NM = 40;
  class OM extends fh {
    constructor({
      autoplay: t = !0,
      delay: n = 0,
      type: r = "keyframes",
      repeat: i = 0,
      repeatDelay: o = 0,
      repeatType: s = "loop",
      keyframes: a,
      name: l,
      motionValue: u,
      element: c,
      ...d
    }) {
      var w;
      super(),
        (this.stop = () => {
          var g, v;
          this._animation &&
            (this._animation.stop(),
            (g = this.stopTimeline) == null || g.call(this)),
            (v = this.keyframeResolver) == null || v.cancel();
        }),
        (this.createdAt = tt.now());
      const f = {
          autoplay: t,
          delay: n,
          type: r,
          repeat: i,
          repeatDelay: o,
          repeatType: s,
          name: l,
          motionValue: u,
          element: c,
          ...d,
        },
        h = (c == null ? void 0 : c.KeyframeResolver) || ph;
      (this.keyframeResolver = new h(
        a,
        (g, v, p) => this.onKeyframesResolved(g, v, f, !p),
        l,
        u,
        c
      )),
        (w = this.keyframeResolver) == null || w.scheduleResolve();
    }
    onKeyframesResolved(t, n, r, i) {
      var v, p;
      this.keyframeResolver = void 0;
      const {
        name: o,
        type: s,
        velocity: a,
        delay: l,
        isHandoff: u,
        onUpdate: c,
      } = r;
      (this.resolvedAt = tt.now()),
        kM(t, o, s, a) ||
          ((On.instantAnimations || !l) && (c == null || c(dh(t, r, n))),
          (t[0] = t[t.length - 1]),
          xd(r),
          (r.repeat = 0));
      const f = {
          startTime: i
            ? this.resolvedAt
              ? this.resolvedAt - this.createdAt > NM
                ? this.resolvedAt
                : this.createdAt
              : this.createdAt
            : void 0,
          finalKeyframe: n,
          ...r,
          keyframes: t,
        },
        h = !u && MM(f),
        w =
          (p = (v = f.motionValue) == null ? void 0 : v.owner) == null
            ? void 0
            : p.current,
        g = h ? new CM({ ...f, element: w }) : new hh(f);
      g.finished
        .then(() => {
          this.notifyFinished();
        })
        .catch(ht),
        this.pendingTimeline &&
          ((this.stopTimeline = g.attachTimeline(this.pendingTimeline)),
          (this.pendingTimeline = void 0)),
        (this._animation = g);
    }
    get finished() {
      return this._animation ? this.animation.finished : this._finished;
    }
    then(t, n) {
      return this.finished.finally(t).then(() => {});
    }
    get animation() {
      var t;
      return (
        this._animation ||
          ((t = this.keyframeResolver) == null || t.resume(), mM()),
        this._animation
      );
    }
    get duration() {
      return this.animation.duration;
    }
    get iterationDuration() {
      return this.animation.iterationDuration;
    }
    get time() {
      return this.animation.time;
    }
    set time(t) {
      this.animation.time = t;
    }
    get speed() {
      return this.animation.speed;
    }
    get state() {
      return this.animation.state;
    }
    set speed(t) {
      this.animation.speed = t;
    }
    get startTime() {
      return this.animation.startTime;
    }
    attachTimeline(t) {
      return (
        this._animation
          ? (this.stopTimeline = this.animation.attachTimeline(t))
          : (this.pendingTimeline = t),
        () => this.stop()
      );
    }
    play() {
      this.animation.play();
    }
    pause() {
      this.animation.pause();
    }
    complete() {
      this.animation.complete();
    }
    cancel() {
      var t;
      this._animation && this.animation.cancel(),
        (t = this.keyframeResolver) == null || t.cancel();
    }
  }
  function Zx(e, t, n, r = 0, i = 1) {
    const o = Array.from(e)
        .sort((u, c) => u.sortNodePosition(c))
        .indexOf(t),
      s = e.size,
      a = (s - 1) * r;
    return typeof n == "function" ? n(o, s) : i === 1 ? o * r : a - o * r;
  }
  const LM = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
  function DM(e) {
    const t = LM.exec(e);
    if (!t) return [,];
    const [, n, r, i] = t;
    return [`--${n ?? r}`, i];
  }
  const IM = 4;
  function Jx(e, t, n = 1) {
    yr(
      n <= IM,
      `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`,
      "max-css-var-depth"
    );
    const [r, i] = DM(e);
    if (!r) return;
    const o = window.getComputedStyle(t).getPropertyValue(r);
    if (o) {
      const s = o.trim();
      return vx(s) ? parseFloat(s) : s;
    }
    return oh(i) ? Jx(i, t, n + 1) : i;
  }
  const jM = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
    FM = (e) => ({
      type: "spring",
      stiffness: 550,
      damping: e === 0 ? 2 * Math.sqrt(550) : 30,
      restSpeed: 10,
    }),
    VM = { type: "keyframes", duration: 0.8 },
    _M = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
    BM = (e, { keyframes: t }) =>
      t.length > 2
        ? VM
        : oo.has(e)
        ? e.startsWith("scale")
          ? FM(t[1])
          : jM
        : _M,
    zM = (e) => e !== null;
  function $M(e, { repeat: t, repeatType: n = "loop" }, r) {
    const i = e.filter(zM),
      o = t && n !== "loop" && t % 2 === 1 ? 0 : i.length - 1;
    return !o || r === void 0 ? i[o] : r;
  }
  function e1(e, t) {
    if (e != null && e.inherit && t) {
      const { inherit: n, ...r } = e;
      return { ...t, ...r };
    }
    return e;
  }
  function mh(e, t) {
    const n =
      (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.default) ?? e;
    return n !== e ? e1(n, e) : n;
  }
  function UM({
    when: e,
    delay: t,
    delayChildren: n,
    staggerChildren: r,
    staggerDirection: i,
    repeat: o,
    repeatType: s,
    repeatDelay: a,
    from: l,
    elapsed: u,
    ...c
  }) {
    return !!Object.keys(c).length;
  }
  const gh =
    (e, t, n, r = {}, i, o) =>
    (s) => {
      const a = mh(r, e) || {},
        l = a.delay || r.delay || 0;
      let { elapsed: u = 0 } = r;
      u = u - Xt(l);
      const c = {
        keyframes: Array.isArray(n) ? n : [null, n],
        ease: "easeOut",
        velocity: t.getVelocity(),
        ...a,
        delay: -u,
        onUpdate: (f) => {
          t.set(f), a.onUpdate && a.onUpdate(f);
        },
        onComplete: () => {
          s(), a.onComplete && a.onComplete();
        },
        name: e,
        motionValue: t,
        element: o ? void 0 : i,
      };
      UM(a) || Object.assign(c, BM(e, c)),
        c.duration && (c.duration = Xt(c.duration)),
        c.repeatDelay && (c.repeatDelay = Xt(c.repeatDelay)),
        c.from !== void 0 && (c.keyframes[0] = c.from);
      let d = !1;
      if (
        ((c.type === !1 || (c.duration === 0 && !c.repeatDelay)) &&
          (xd(c), c.delay === 0 && (d = !0)),
        (On.instantAnimations ||
          On.skipAnimations ||
          (i != null && i.shouldSkipAnimations)) &&
          ((d = !0), xd(c), (c.delay = 0)),
        (c.allowFlatten = !a.type && !a.ease),
        d && !o && t.get() !== void 0)
      ) {
        const f = $M(c.keyframes, a);
        if (f !== void 0) {
          ae.update(() => {
            c.onUpdate(f), c.onComplete();
          });
          return;
        }
      }
      return a.isSync ? new hh(c) : new OM(c);
    };
  function Ym(e) {
    const t = [{}, {}];
    return (
      e == null ||
        e.values.forEach((n, r) => {
          (t[0][r] = n.get()), (t[1][r] = n.getVelocity());
        }),
      t
    );
  }
  function yh(e, t, n, r) {
    if (typeof t == "function") {
      const [i, o] = Ym(r);
      t = t(n !== void 0 ? n : e.custom, i, o);
    }
    if (
      (typeof t == "string" && (t = e.variants && e.variants[t]),
      typeof t == "function")
    ) {
      const [i, o] = Ym(r);
      t = t(n !== void 0 ? n : e.custom, i, o);
    }
    return t;
  }
  function Mi(e, t, n) {
    const r = e.getProps();
    return yh(r, t, n !== void 0 ? n : r.custom, e);
  }
  const t1 = new Set([
      "width",
      "height",
      "top",
      "left",
      "right",
      "bottom",
      ...io,
    ]),
    Qm = 30,
    WM = (e) => !isNaN(parseFloat(e)),
    _o = { current: void 0 };
  class HM {
    constructor(t, n = {}) {
      (this.canTrackVelocity = null),
        (this.events = {}),
        (this.updateAndNotify = (r) => {
          var o;
          const i = tt.now();
          if (
            (this.updatedAt !== i && this.setPrevFrameValue(),
            (this.prev = this.current),
            this.setCurrent(r),
            this.current !== this.prev &&
              ((o = this.events.change) == null || o.notify(this.current),
              this.dependents))
          )
            for (const s of this.dependents) s.dirty();
        }),
        (this.hasAnimated = !1),
        this.setCurrent(t),
        (this.owner = n.owner);
    }
    setCurrent(t) {
      (this.current = t),
        (this.updatedAt = tt.now()),
        this.canTrackVelocity === null &&
          t !== void 0 &&
          (this.canTrackVelocity = WM(this.current));
    }
    setPrevFrameValue(t = this.current) {
      (this.prevFrameValue = t), (this.prevUpdatedAt = this.updatedAt);
    }
    onChange(t) {
      return this.on("change", t);
    }
    on(t, n) {
      this.events[t] || (this.events[t] = new th());
      const r = this.events[t].add(n);
      return t === "change"
        ? () => {
            r(),
              ae.read(() => {
                this.events.change.getSize() || this.stop();
              });
          }
        : r;
    }
    clearListeners() {
      for (const t in this.events) this.events[t].clear();
    }
    attach(t, n) {
      (this.passiveEffect = t), (this.stopPassiveEffect = n);
    }
    set(t) {
      this.passiveEffect
        ? this.passiveEffect(t, this.updateAndNotify)
        : this.updateAndNotify(t);
    }
    setWithVelocity(t, n, r) {
      this.set(n),
        (this.prev = void 0),
        (this.prevFrameValue = t),
        (this.prevUpdatedAt = this.updatedAt - r);
    }
    jump(t, n = !0) {
      this.updateAndNotify(t),
        (this.prev = t),
        (this.prevUpdatedAt = this.prevFrameValue = void 0),
        n && this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect();
    }
    dirty() {
      var t;
      (t = this.events.change) == null || t.notify(this.current);
    }
    addDependent(t) {
      this.dependents || (this.dependents = new Set()), this.dependents.add(t);
    }
    removeDependent(t) {
      this.dependents && this.dependents.delete(t);
    }
    get() {
      return _o.current && _o.current.push(this), this.current;
    }
    getPrevious() {
      return this.prev;
    }
    getVelocity() {
      const t = tt.now();
      if (
        !this.canTrackVelocity ||
        this.prevFrameValue === void 0 ||
        t - this.updatedAt > Qm
      )
        return 0;
      const n = Math.min(this.updatedAt - this.prevUpdatedAt, Qm);
      return nh(parseFloat(this.current) - parseFloat(this.prevFrameValue), n);
    }
    start(t) {
      return (
        this.stop(),
        new Promise((n) => {
          (this.hasAnimated = !0),
            (this.animation = t(n)),
            this.events.animationStart && this.events.animationStart.notify();
        }).then(() => {
          this.events.animationComplete &&
            this.events.animationComplete.notify(),
            this.clearAnimation();
        })
      );
    }
    stop() {
      this.animation &&
        (this.animation.stop(),
        this.events.animationCancel && this.events.animationCancel.notify()),
        this.clearAnimation();
    }
    isAnimating() {
      return !!this.animation;
    }
    clearAnimation() {
      delete this.animation;
    }
    destroy() {
      var t, n;
      (t = this.dependents) == null || t.clear(),
        (n = this.events.destroy) == null || n.notify(),
        this.clearListeners(),
        this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect();
    }
  }
  function Yt(e, t) {
    return new HM(e, t);
  }
  const Sd = (e) => Array.isArray(e);
  function KM(e, t, n) {
    e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, Yt(n));
  }
  function YM(e) {
    return Sd(e) ? e[e.length - 1] || 0 : e;
  }
  function QM(e, t) {
    const n = Mi(e, t);
    let { transitionEnd: r = {}, transition: i = {}, ...o } = n || {};
    o = { ...o, ...r };
    for (const s in o) {
      const a = YM(o[s]);
      KM(e, s, a);
    }
  }
  const Ye = (e) => !!(e && e.getVelocity);
  function GM(e) {
    return !!(Ye(e) && e.add);
  }
  function Td(e, t) {
    const n = e.getValue("willChange");
    if (GM(n)) return n.add(t);
    if (!n && On.WillChange) {
      const r = new On.WillChange("auto");
      e.addValue("willChange", r), r.add(t);
    }
  }
  function vh(e) {
    return e.replace(/([A-Z])/g, (t) => `-${t.toLowerCase()}`);
  }
  const XM = "framerAppearId",
    n1 = "data-" + vh(XM);
  function r1(e) {
    return e.props[n1];
  }
  function qM({ protectedKeys: e, needsAnimating: t }, n) {
    const r = e.hasOwnProperty(n) && t[n] !== !0;
    return (t[n] = !1), r;
  }
  function i1(e, t, { delay: n = 0, transitionOverride: r, type: i } = {}) {
    let { transition: o, transitionEnd: s, ...a } = t;
    const l = e.getDefaultTransition();
    o = o ? e1(o, l) : l;
    const u = o == null ? void 0 : o.reduceMotion;
    r && (o = r);
    const c = [],
      d = i && e.animationState && e.animationState.getState()[i];
    for (const f in a) {
      const h = e.getValue(f, e.latestValues[f] ?? null),
        w = a[f];
      if (w === void 0 || (d && qM(d, f))) continue;
      const g = { delay: n, ...mh(o || {}, f) },
        v = h.get();
      if (
        v !== void 0 &&
        !h.isAnimating &&
        !Array.isArray(w) &&
        w === v &&
        !g.velocity
      )
        continue;
      let p = !1;
      if (window.MotionHandoffAnimation) {
        const S = r1(e);
        if (S) {
          const C = window.MotionHandoffAnimation(S, f, ae);
          C !== null && ((g.startTime = C), (p = !0));
        }
      }
      Td(e, f);
      const m = u ?? e.shouldReduceMotion;
      h.start(gh(f, h, w, m && t1.has(f) ? { type: !1 } : g, e, p));
      const y = h.animation;
      y && c.push(y);
    }
    if (s) {
      const f = () =>
        ae.update(() => {
          s && QM(e, s);
        });
      c.length ? Promise.all(c).then(f) : f();
    }
    return c;
  }
  function bd(e, t, n = {}) {
    var l;
    const r = Mi(
      e,
      t,
      n.type === "exit"
        ? (l = e.presenceContext) == null
          ? void 0
          : l.custom
        : void 0
    );
    let { transition: i = e.getDefaultTransition() || {} } = r || {};
    n.transitionOverride && (i = n.transitionOverride);
    const o = r ? () => Promise.all(i1(e, r, n)) : () => Promise.resolve(),
      s =
        e.variantChildren && e.variantChildren.size
          ? (u = 0) => {
              const {
                delayChildren: c = 0,
                staggerChildren: d,
                staggerDirection: f,
              } = i;
              return ZM(e, t, u, c, d, f, n);
            }
          : () => Promise.resolve(),
      { when: a } = i;
    if (a) {
      const [u, c] = a === "beforeChildren" ? [o, s] : [s, o];
      return u().then(() => c());
    } else return Promise.all([o(), s(n.delay)]);
  }
  function ZM(e, t, n = 0, r = 0, i = 0, o = 1, s) {
    const a = [];
    for (const l of e.variantChildren)
      l.notify("AnimationStart", t),
        a.push(
          bd(l, t, {
            ...s,
            delay:
              n +
              (typeof r == "function" ? 0 : r) +
              Zx(e.variantChildren, l, r, i, o),
          }).then(() => l.notify("AnimationComplete", t))
        );
    return Promise.all(a);
  }
  function JM(e, t, n = {}) {
    e.notify("AnimationStart", t);
    let r;
    if (Array.isArray(t)) {
      const i = t.map((o) => bd(e, o, n));
      r = Promise.all(i);
    } else if (typeof t == "string") r = bd(e, t, n);
    else {
      const i = typeof t == "function" ? Mi(e, t, n.custom) : t;
      r = Promise.all(i1(e, i, n));
    }
    return r.then(() => {
      e.notify("AnimationComplete", t);
    });
  }
  const e2 = { test: (e) => e === "auto", parse: (e) => e },
    o1 = (e) => (t) => t.test(e),
    s1 = [ro, U, pn, $n, AA, RA, e2],
    Gm = (e) => s1.find(o1(e));
  function t2(e) {
    return typeof e == "number"
      ? e === 0
      : e !== null
      ? e === "none" || e === "0" || xx(e)
      : !0;
  }
  const n2 = new Set(["brightness", "contrast", "saturate", "opacity"]);
  function r2(e) {
    const [t, n] = e.slice(0, -1).split("(");
    if (t === "drop-shadow") return e;
    const [r] = n.match(sh) || [];
    if (!r) return e;
    const i = n.replace(r, "");
    let o = n2.has(t) ? 1 : 0;
    return r !== n && (o *= 100), t + "(" + o + i + ")";
  }
  const i2 = /\b([a-z-]*)\(.*?\)/gu,
    Ed = {
      ...vr,
      getAnimatableNone: (e) => {
        const t = e.match(i2);
        return t ? t.map(r2).join(" ") : e;
      },
    },
    Xm = { ...ro, transform: Math.round },
    o2 = {
      rotate: $n,
      rotateX: $n,
      rotateY: $n,
      rotateZ: $n,
      scale: ia,
      scaleX: ia,
      scaleY: ia,
      scaleZ: ia,
      skew: $n,
      skewX: $n,
      skewY: $n,
      distance: U,
      translateX: U,
      translateY: U,
      translateZ: U,
      x: U,
      y: U,
      z: U,
      perspective: U,
      transformPerspective: U,
      opacity: cs,
      originX: jm,
      originY: jm,
      originZ: U,
    },
    wh = {
      borderWidth: U,
      borderTopWidth: U,
      borderRightWidth: U,
      borderBottomWidth: U,
      borderLeftWidth: U,
      borderRadius: U,
      borderTopLeftRadius: U,
      borderTopRightRadius: U,
      borderBottomRightRadius: U,
      borderBottomLeftRadius: U,
      width: U,
      maxWidth: U,
      height: U,
      maxHeight: U,
      top: U,
      right: U,
      bottom: U,
      left: U,
      inset: U,
      insetBlock: U,
      insetBlockStart: U,
      insetBlockEnd: U,
      insetInline: U,
      insetInlineStart: U,
      insetInlineEnd: U,
      padding: U,
      paddingTop: U,
      paddingRight: U,
      paddingBottom: U,
      paddingLeft: U,
      paddingBlock: U,
      paddingBlockStart: U,
      paddingBlockEnd: U,
      paddingInline: U,
      paddingInlineStart: U,
      paddingInlineEnd: U,
      margin: U,
      marginTop: U,
      marginRight: U,
      marginBottom: U,
      marginLeft: U,
      marginBlock: U,
      marginBlockStart: U,
      marginBlockEnd: U,
      marginInline: U,
      marginInlineStart: U,
      marginInlineEnd: U,
      fontSize: U,
      backgroundPositionX: U,
      backgroundPositionY: U,
      ...o2,
      zIndex: Xm,
      fillOpacity: cs,
      strokeOpacity: cs,
      numOctaves: Xm,
    },
    s2 = {
      ...wh,
      color: Re,
      backgroundColor: Re,
      outlineColor: Re,
      fill: Re,
      stroke: Re,
      borderColor: Re,
      borderTopColor: Re,
      borderRightColor: Re,
      borderBottomColor: Re,
      borderLeftColor: Re,
      filter: Ed,
      WebkitFilter: Ed,
    },
    a1 = (e) => s2[e];
  function l1(e, t) {
    let n = a1(e);
    return (
      n !== Ed && (n = vr),
      n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
    );
  }
  const a2 = new Set(["auto", "none", "0"]);
  function l2(e, t, n) {
    let r = 0,
      i;
    for (; r < e.length && !i; ) {
      const o = e[r];
      typeof o == "string" && !a2.has(o) && ds(o).values.length && (i = e[r]),
        r++;
    }
    if (i && n) for (const o of t) e[o] = l1(n, i);
  }
  class u2 extends ph {
    constructor(t, n, r, i, o) {
      super(t, n, r, i, o, !0);
    }
    readKeyframes() {
      const { unresolvedKeyframes: t, element: n, name: r } = this;
      if (!n || !n.current) return;
      super.readKeyframes();
      for (let c = 0; c < t.length; c++) {
        let d = t[c];
        if (typeof d == "string" && ((d = d.trim()), oh(d))) {
          const f = Jx(d, n.current);
          f !== void 0 && (t[c] = f),
            c === t.length - 1 && (this.finalKeyframe = d);
        }
      }
      if ((this.resolveNoneKeyframes(), !t1.has(r) || t.length !== 2)) return;
      const [i, o] = t,
        s = Gm(i),
        a = Gm(o),
        l = Im(i),
        u = Im(o);
      if (l !== u && nr[r]) {
        this.needsMeasurement = !0;
        return;
      }
      if (s !== a)
        if (Wm(s) && Wm(a))
          for (let c = 0; c < t.length; c++) {
            const d = t[c];
            typeof d == "string" && (t[c] = parseFloat(d));
          }
        else nr[r] && (this.needsMeasurement = !0);
    }
    resolveNoneKeyframes() {
      const { unresolvedKeyframes: t, name: n } = this,
        r = [];
      for (let i = 0; i < t.length; i++)
        (t[i] === null || t2(t[i])) && r.push(i);
      r.length && l2(t, r, n);
    }
    measureInitialState() {
      const { element: t, unresolvedKeyframes: n, name: r } = this;
      if (!t || !t.current) return;
      r === "height" && (this.suspendedScrollY = window.pageYOffset),
        (this.measuredOrigin = nr[r](
          t.measureViewportBox(),
          window.getComputedStyle(t.current)
        )),
        (n[0] = this.measuredOrigin);
      const i = n[n.length - 1];
      i !== void 0 && t.getValue(r, i).jump(i, !1);
    }
    measureEndState() {
      var a;
      const { element: t, name: n, unresolvedKeyframes: r } = this;
      if (!t || !t.current) return;
      const i = t.getValue(n);
      i && i.jump(this.measuredOrigin, !1);
      const o = r.length - 1,
        s = r[o];
      (r[o] = nr[n](
        t.measureViewportBox(),
        window.getComputedStyle(t.current)
      )),
        s !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = s),
        (a = this.removedTransforms) != null &&
          a.length &&
          this.removedTransforms.forEach(([l, u]) => {
            t.getValue(l).set(u);
          }),
        this.resolveNoneKeyframes();
    }
  }
  function u1(e, t, n) {
    if (e == null) return [];
    if (e instanceof EventTarget) return [e];
    if (typeof e == "string") {
      const i = document.querySelectorAll(e);
      return i ? Array.from(i) : [];
    }
    return Array.from(e).filter((r) => r != null);
  }
  const c1 = (e, t) => (t && typeof e == "number" ? t.transform(e) : e);
  function d1(e) {
    return wx(e) && "offsetHeight" in e;
  }
  const { schedule: xh, cancel: QD } = Nx(queueMicrotask, !1),
    Bt = { x: !1, y: !1 };
  function f1() {
    return Bt.x || Bt.y;
  }
  function c2(e) {
    return e === "x" || e === "y"
      ? Bt[e]
        ? null
        : ((Bt[e] = !0),
          () => {
            Bt[e] = !1;
          })
      : Bt.x || Bt.y
      ? null
      : ((Bt.x = Bt.y = !0),
        () => {
          Bt.x = Bt.y = !1;
        });
  }
  function h1(e, t) {
    const n = u1(e),
      r = new AbortController(),
      i = { passive: !0, ...t, signal: r.signal };
    return [n, i, () => r.abort()];
  }
  function d2(e) {
    return !(e.pointerType === "touch" || f1());
  }
  function f2(e, t, n = {}) {
    const [r, i, o] = h1(e, n);
    return (
      r.forEach((s) => {
        let a = !1,
          l = !1,
          u;
        const c = () => {
            s.removeEventListener("pointerleave", w);
          },
          d = (v) => {
            u && (u(v), (u = void 0)), c();
          },
          f = (v) => {
            (a = !1),
              window.removeEventListener("pointerup", f),
              window.removeEventListener("pointercancel", f),
              l && ((l = !1), d(v));
          },
          h = () => {
            (a = !0),
              window.addEventListener("pointerup", f, i),
              window.addEventListener("pointercancel", f, i);
          },
          w = (v) => {
            if (v.pointerType !== "touch") {
              if (a) {
                l = !0;
                return;
              }
              d(v);
            }
          },
          g = (v) => {
            if (!d2(v)) return;
            l = !1;
            const p = t(s, v);
            typeof p == "function" &&
              ((u = p), s.addEventListener("pointerleave", w, i));
          };
        s.addEventListener("pointerenter", g, i),
          s.addEventListener("pointerdown", h, i);
      }),
      o
    );
  }
  const p1 = (e, t) => (t ? (e === t ? !0 : p1(e, t.parentElement)) : !1),
    Sh = (e) =>
      e.pointerType === "mouse"
        ? typeof e.button != "number" || e.button <= 0
        : e.isPrimary !== !1,
    h2 = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
  function p2(e) {
    return h2.has(e.tagName) || e.isContentEditable === !0;
  }
  const m2 = new Set(["INPUT", "SELECT", "TEXTAREA"]);
  function g2(e) {
    return m2.has(e.tagName) || e.isContentEditable === !0;
  }
  const Ea = new WeakSet();
  function qm(e) {
    return (t) => {
      t.key === "Enter" && e(t);
    };
  }
  function Bu(e, t) {
    e.dispatchEvent(
      new PointerEvent("pointer" + t, { isPrimary: !0, bubbles: !0 })
    );
  }
  const y2 = (e, t) => {
    const n = e.currentTarget;
    if (!n) return;
    const r = qm(() => {
      if (Ea.has(n)) return;
      Bu(n, "down");
      const i = qm(() => {
          Bu(n, "up");
        }),
        o = () => Bu(n, "cancel");
      n.addEventListener("keyup", i, t), n.addEventListener("blur", o, t);
    });
    n.addEventListener("keydown", r, t),
      n.addEventListener("blur", () => n.removeEventListener("keydown", r), t);
  };
  function Zm(e) {
    return Sh(e) && !f1();
  }
  const Jm = new WeakSet();
  function v2(e, t, n = {}) {
    const [r, i, o] = h1(e, n),
      s = (a) => {
        const l = a.currentTarget;
        if (!Zm(a) || Jm.has(a)) return;
        Ea.add(l), n.stopPropagation && Jm.add(a);
        const u = t(l, a),
          c = (h, w) => {
            window.removeEventListener("pointerup", d),
              window.removeEventListener("pointercancel", f),
              Ea.has(l) && Ea.delete(l),
              Zm(h) && typeof u == "function" && u(h, { success: w });
          },
          d = (h) => {
            c(
              h,
              l === window ||
                l === document ||
                n.useGlobalTarget ||
                p1(l, h.target)
            );
          },
          f = (h) => {
            c(h, !1);
          };
        window.addEventListener("pointerup", d, i),
          window.addEventListener("pointercancel", f, i);
      };
    return (
      r.forEach((a) => {
        (n.useGlobalTarget ? window : a).addEventListener("pointerdown", s, i),
          d1(a) &&
            (a.addEventListener("focus", (u) => y2(u, i)),
            !p2(a) && !a.hasAttribute("tabindex") && (a.tabIndex = 0));
      }),
      o
    );
  }
  function Th(e) {
    return wx(e) && "ownerSVGElement" in e;
  }
  const Ca = new WeakMap();
  let Un;
  const m1 = (e, t, n) => (r, i) =>
      i && i[0]
        ? i[0][e + "Size"]
        : Th(r) && "getBBox" in r
        ? r.getBBox()[t]
        : r[n],
    w2 = m1("inline", "width", "offsetWidth"),
    x2 = m1("block", "height", "offsetHeight");
  function S2({ target: e, borderBoxSize: t }) {
    var n;
    (n = Ca.get(e)) == null ||
      n.forEach((r) => {
        r(e, {
          get width() {
            return w2(e, t);
          },
          get height() {
            return x2(e, t);
          },
        });
      });
  }
  function T2(e) {
    e.forEach(S2);
  }
  function b2() {
    typeof ResizeObserver > "u" || (Un = new ResizeObserver(T2));
  }
  function E2(e, t) {
    Un || b2();
    const n = u1(e);
    return (
      n.forEach((r) => {
        let i = Ca.get(r);
        i || ((i = new Set()), Ca.set(r, i)),
          i.add(t),
          Un == null || Un.observe(r);
      }),
      () => {
        n.forEach((r) => {
          const i = Ca.get(r);
          i == null || i.delete(t),
            (i != null && i.size) || Un == null || Un.unobserve(r);
        });
      }
    );
  }
  const Pa = new Set();
  let yi;
  function C2() {
    (yi = () => {
      const e = {
        get width() {
          return window.innerWidth;
        },
        get height() {
          return window.innerHeight;
        },
      };
      Pa.forEach((t) => t(e));
    }),
      window.addEventListener("resize", yi);
  }
  function P2(e) {
    return (
      Pa.add(e),
      yi || C2(),
      () => {
        Pa.delete(e),
          !Pa.size &&
            typeof yi == "function" &&
            (window.removeEventListener("resize", yi), (yi = void 0));
      }
    );
  }
  function Cd(e, t) {
    return typeof e == "function" ? P2(e) : E2(e, t);
  }
  function g1(e, t) {
    let n;
    const r = () => {
      const { currentTime: i } = t,
        s = (i === null ? 0 : i.value) / 100;
      n !== s && e(s), (n = s);
    };
    return ae.preUpdate(r, !0), () => Lt(r);
  }
  function k2(e) {
    return Th(e) && e.tagName === "svg";
  }
  function R2(...e) {
    const t = !Array.isArray(e[0]),
      n = t ? 0 : -1,
      r = e[0 + n],
      i = e[1 + n],
      o = e[2 + n],
      s = e[3 + n],
      a = ch(i, o, s);
    return t ? a(r) : a;
  }
  const A2 = [...s1, Re, vr],
    M2 = (e) => A2.find(o1(e)),
    eg = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
    vi = () => ({ x: eg(), y: eg() }),
    tg = () => ({ min: 0, max: 0 }),
    Me = () => ({ x: tg(), y: tg() }),
    Pd = { current: null },
    y1 = { current: !1 },
    N2 = typeof window < "u";
  function O2() {
    if (((y1.current = !0), !!N2))
      if (window.matchMedia) {
        const e = window.matchMedia("(prefers-reduced-motion)"),
          t = () => (Pd.current = e.matches);
        e.addEventListener("change", t), t();
      } else Pd.current = !1;
  }
  const L2 = new WeakMap();
  function Yl(e) {
    return e !== null && typeof e == "object" && typeof e.start == "function";
  }
  function fs(e) {
    return typeof e == "string" || Array.isArray(e);
  }
  const bh = [
      "animate",
      "whileInView",
      "whileFocus",
      "whileHover",
      "whileTap",
      "whileDrag",
      "exit",
    ],
    Eh = ["initial", ...bh];
  function Ql(e) {
    return Yl(e.animate) || Eh.some((t) => fs(e[t]));
  }
  function v1(e) {
    return !!(Ql(e) || e.variants);
  }
  function D2(e, t, n) {
    for (const r in t) {
      const i = t[r],
        o = n[r];
      if (Ye(i)) e.addValue(r, i);
      else if (Ye(o)) e.addValue(r, Yt(i, { owner: e }));
      else if (o !== i)
        if (e.hasValue(r)) {
          const s = e.getValue(r);
          s.liveStyle === !0 ? s.jump(i) : s.hasAnimated || s.set(i);
        } else {
          const s = e.getStaticValue(r);
          e.addValue(r, Yt(s !== void 0 ? s : i, { owner: e }));
        }
    }
    for (const r in n) t[r] === void 0 && e.removeValue(r);
    return t;
  }
  const ng = [
    "AnimationStart",
    "AnimationComplete",
    "Update",
    "BeforeLayoutMeasure",
    "LayoutMeasure",
    "LayoutAnimationStart",
    "LayoutAnimationComplete",
  ];
  let fl = {};
  function w1(e) {
    fl = e;
  }
  function I2() {
    return fl;
  }
  class j2 {
    scrapeMotionValuesFromProps(t, n, r) {
      return {};
    }
    constructor(
      {
        parent: t,
        props: n,
        presenceContext: r,
        reducedMotionConfig: i,
        skipAnimations: o,
        blockInitialAnimation: s,
        visualState: a,
      },
      l = {}
    ) {
      (this.current = null),
        (this.children = new Set()),
        (this.isVariantNode = !1),
        (this.isControllingVariants = !1),
        (this.shouldReduceMotion = null),
        (this.shouldSkipAnimations = !1),
        (this.values = new Map()),
        (this.KeyframeResolver = ph),
        (this.features = {}),
        (this.valueSubscriptions = new Map()),
        (this.prevMotionValues = {}),
        (this.hasBeenMounted = !1),
        (this.events = {}),
        (this.propEventSubscriptions = {}),
        (this.notifyUpdate = () => this.notify("Update", this.latestValues)),
        (this.render = () => {
          this.current &&
            (this.triggerBuild(),
            this.renderInstance(
              this.current,
              this.renderState,
              this.props.style,
              this.projection
            ));
        }),
        (this.renderScheduledAt = 0),
        (this.scheduleRender = () => {
          const h = tt.now();
          this.renderScheduledAt < h &&
            ((this.renderScheduledAt = h), ae.render(this.render, !1, !0));
        });
      const { latestValues: u, renderState: c } = a;
      (this.latestValues = u),
        (this.baseTarget = { ...u }),
        (this.initialValues = n.initial ? { ...u } : {}),
        (this.renderState = c),
        (this.parent = t),
        (this.props = n),
        (this.presenceContext = r),
        (this.depth = t ? t.depth + 1 : 0),
        (this.reducedMotionConfig = i),
        (this.skipAnimationsConfig = o),
        (this.options = l),
        (this.blockInitialAnimation = !!s),
        (this.isControllingVariants = Ql(n)),
        (this.isVariantNode = v1(n)),
        this.isVariantNode && (this.variantChildren = new Set()),
        (this.manuallyAnimateOnMount = !!(t && t.current));
      const { willChange: d, ...f } = this.scrapeMotionValuesFromProps(
        n,
        {},
        this
      );
      for (const h in f) {
        const w = f[h];
        u[h] !== void 0 && Ye(w) && w.set(u[h]);
      }
    }
    mount(t) {
      var n, r;
      if (this.hasBeenMounted)
        for (const i in this.initialValues)
          (n = this.values.get(i)) == null || n.jump(this.initialValues[i]),
            (this.latestValues[i] = this.initialValues[i]);
      (this.current = t),
        L2.set(t, this),
        this.projection &&
          !this.projection.instance &&
          this.projection.mount(t),
        this.parent &&
          this.isVariantNode &&
          !this.isControllingVariants &&
          (this.removeFromVariantTree = this.parent.addVariantChild(this)),
        this.values.forEach((i, o) => this.bindToMotionValue(o, i)),
        this.reducedMotionConfig === "never"
          ? (this.shouldReduceMotion = !1)
          : this.reducedMotionConfig === "always"
          ? (this.shouldReduceMotion = !0)
          : (y1.current || O2(), (this.shouldReduceMotion = Pd.current)),
        (this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1),
        (r = this.parent) == null || r.addChild(this),
        this.update(this.props, this.presenceContext),
        (this.hasBeenMounted = !0);
    }
    unmount() {
      var t;
      this.projection && this.projection.unmount(),
        Lt(this.notifyUpdate),
        Lt(this.render),
        this.valueSubscriptions.forEach((n) => n()),
        this.valueSubscriptions.clear(),
        this.removeFromVariantTree && this.removeFromVariantTree(),
        (t = this.parent) == null || t.removeChild(this);
      for (const n in this.events) this.events[n].clear();
      for (const n in this.features) {
        const r = this.features[n];
        r && (r.unmount(), (r.isMounted = !1));
      }
      this.current = null;
    }
    addChild(t) {
      this.children.add(t),
        this.enteringChildren ?? (this.enteringChildren = new Set()),
        this.enteringChildren.add(t);
    }
    removeChild(t) {
      this.children.delete(t),
        this.enteringChildren && this.enteringChildren.delete(t);
    }
    bindToMotionValue(t, n) {
      this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)();
      const r = oo.has(t);
      r && this.onBindTransform && this.onBindTransform();
      const i = n.on("change", (s) => {
        (this.latestValues[t] = s),
          this.props.onUpdate && ae.preRender(this.notifyUpdate),
          r && this.projection && (this.projection.isTransformDirty = !0),
          this.scheduleRender();
      });
      let o;
      typeof window < "u" &&
        window.MotionCheckAppearSync &&
        (o = window.MotionCheckAppearSync(this, t, n)),
        this.valueSubscriptions.set(t, () => {
          i(), o && o(), n.owner && n.stop();
        });
    }
    sortNodePosition(t) {
      return !this.current ||
        !this.sortInstanceNodePosition ||
        this.type !== t.type
        ? 0
        : this.sortInstanceNodePosition(this.current, t.current);
    }
    updateFeatures() {
      let t = "animation";
      for (t in fl) {
        const n = fl[t];
        if (!n) continue;
        const { isEnabled: r, Feature: i } = n;
        if (
          (!this.features[t] &&
            i &&
            r(this.props) &&
            (this.features[t] = new i(this)),
          this.features[t])
        ) {
          const o = this.features[t];
          o.isMounted ? o.update() : (o.mount(), (o.isMounted = !0));
        }
      }
    }
    triggerBuild() {
      this.build(this.renderState, this.latestValues, this.props);
    }
    measureViewportBox() {
      return this.current
        ? this.measureInstanceViewportBox(this.current, this.props)
        : Me();
    }
    getStaticValue(t) {
      return this.latestValues[t];
    }
    setStaticValue(t, n) {
      this.latestValues[t] = n;
    }
    update(t, n) {
      (t.transformTemplate || this.props.transformTemplate) &&
        this.scheduleRender(),
        (this.prevProps = this.props),
        (this.props = t),
        (this.prevPresenceContext = this.presenceContext),
        (this.presenceContext = n);
      for (let r = 0; r < ng.length; r++) {
        const i = ng[r];
        this.propEventSubscriptions[i] &&
          (this.propEventSubscriptions[i](),
          delete this.propEventSubscriptions[i]);
        const o = "on" + i,
          s = t[o];
        s && (this.propEventSubscriptions[i] = this.on(i, s));
      }
      (this.prevMotionValues = D2(
        this,
        this.scrapeMotionValuesFromProps(t, this.prevProps || {}, this),
        this.prevMotionValues
      )),
        this.handleChildMotionValue && this.handleChildMotionValue();
    }
    getProps() {
      return this.props;
    }
    getVariant(t) {
      return this.props.variants ? this.props.variants[t] : void 0;
    }
    getDefaultTransition() {
      return this.props.transition;
    }
    getTransformPagePoint() {
      return this.props.transformPagePoint;
    }
    getClosestVariantNode() {
      return this.isVariantNode
        ? this
        : this.parent
        ? this.parent.getClosestVariantNode()
        : void 0;
    }
    addVariantChild(t) {
      const n = this.getClosestVariantNode();
      if (n)
        return (
          n.variantChildren && n.variantChildren.add(t),
          () => n.variantChildren.delete(t)
        );
    }
    addValue(t, n) {
      const r = this.values.get(t);
      n !== r &&
        (r && this.removeValue(t),
        this.bindToMotionValue(t, n),
        this.values.set(t, n),
        (this.latestValues[t] = n.get()));
    }
    removeValue(t) {
      this.values.delete(t);
      const n = this.valueSubscriptions.get(t);
      n && (n(), this.valueSubscriptions.delete(t)),
        delete this.latestValues[t],
        this.removeValueFromRenderState(t, this.renderState);
    }
    hasValue(t) {
      return this.values.has(t);
    }
    getValue(t, n) {
      if (this.props.values && this.props.values[t])
        return this.props.values[t];
      let r = this.values.get(t);
      return (
        r === void 0 &&
          n !== void 0 &&
          ((r = Yt(n === null ? void 0 : n, { owner: this })),
          this.addValue(t, r)),
        r
      );
    }
    readValue(t, n) {
      let r =
        this.latestValues[t] !== void 0 || !this.current
          ? this.latestValues[t]
          : this.getBaseTargetFromProps(this.props, t) ??
            this.readValueFromInstance(this.current, t, this.options);
      return (
        r != null &&
          (typeof r == "string" && (vx(r) || xx(r))
            ? (r = parseFloat(r))
            : !M2(r) && vr.test(n) && (r = l1(t, n)),
          this.setBaseTarget(t, Ye(r) ? r.get() : r)),
        Ye(r) ? r.get() : r
      );
    }
    setBaseTarget(t, n) {
      this.baseTarget[t] = n;
    }
    getBaseTarget(t) {
      var o;
      const { initial: n } = this.props;
      let r;
      if (typeof n == "string" || typeof n == "object") {
        const s = yh(
          this.props,
          n,
          (o = this.presenceContext) == null ? void 0 : o.custom
        );
        s && (r = s[t]);
      }
      if (n && r !== void 0) return r;
      const i = this.getBaseTargetFromProps(this.props, t);
      return i !== void 0 && !Ye(i)
        ? i
        : this.initialValues[t] !== void 0 && r === void 0
        ? void 0
        : this.baseTarget[t];
    }
    on(t, n) {
      return (
        this.events[t] || (this.events[t] = new th()), this.events[t].add(n)
      );
    }
    notify(t, ...n) {
      this.events[t] && this.events[t].notify(...n);
    }
    scheduleRenderMicrotask() {
      xh.render(this.render);
    }
  }
  class x1 extends j2 {
    constructor() {
      super(...arguments), (this.KeyframeResolver = u2);
    }
    sortInstanceNodePosition(t, n) {
      return t.compareDocumentPosition(n) & 2 ? 1 : -1;
    }
    getBaseTargetFromProps(t, n) {
      const r = t.style;
      return r ? r[n] : void 0;
    }
    removeValueFromRenderState(t, { vars: n, style: r }) {
      delete n[t], delete r[t];
    }
    handleChildMotionValue() {
      this.childSubscription &&
        (this.childSubscription(), delete this.childSubscription);
      const { children: t } = this.props;
      Ye(t) &&
        (this.childSubscription = t.on("change", (n) => {
          this.current && (this.current.textContent = `${n}`);
        }));
    }
  }
  class Tr {
    constructor(t) {
      (this.isMounted = !1), (this.node = t);
    }
    update() {}
  }
  function S1({ top: e, left: t, right: n, bottom: r }) {
    return { x: { min: t, max: n }, y: { min: e, max: r } };
  }
  function F2({ x: e, y: t }) {
    return { top: t.min, right: e.max, bottom: t.max, left: e.min };
  }
  function V2(e, t) {
    if (!t) return e;
    const n = t({ x: e.left, y: e.top }),
      r = t({ x: e.right, y: e.bottom });
    return { top: n.y, left: n.x, bottom: r.y, right: r.x };
  }
  function zu(e) {
    return e === void 0 || e === 1;
  }
  function kd({ scale: e, scaleX: t, scaleY: n }) {
    return !zu(e) || !zu(t) || !zu(n);
  }
  function Ar(e) {
    return (
      kd(e) ||
      T1(e) ||
      e.z ||
      e.rotate ||
      e.rotateX ||
      e.rotateY ||
      e.skewX ||
      e.skewY
    );
  }
  function T1(e) {
    return rg(e.x) || rg(e.y);
  }
  function rg(e) {
    return e && e !== "0%";
  }
  function hl(e, t, n) {
    const r = e - n,
      i = t * r;
    return n + i;
  }
  function ig(e, t, n, r, i) {
    return i !== void 0 && (e = hl(e, i, r)), hl(e, n, r) + t;
  }
  function Rd(e, t = 0, n = 1, r, i) {
    (e.min = ig(e.min, t, n, r, i)), (e.max = ig(e.max, t, n, r, i));
  }
  function b1(e, { x: t, y: n }) {
    Rd(e.x, t.translate, t.scale, t.originPoint),
      Rd(e.y, n.translate, n.scale, n.originPoint);
  }
  const og = 0.999999999999,
    sg = 1.0000000000001;
  function _2(e, t, n, r = !1) {
    const i = n.length;
    if (!i) return;
    t.x = t.y = 1;
    let o, s;
    for (let a = 0; a < i; a++) {
      (o = n[a]), (s = o.projectionDelta);
      const { visualElement: l } = o.options;
      (l && l.props.style && l.props.style.display === "contents") ||
        (r &&
          o.options.layoutScroll &&
          o.scroll &&
          o !== o.root &&
          xi(e, { x: -o.scroll.offset.x, y: -o.scroll.offset.y }),
        s && ((t.x *= s.x.scale), (t.y *= s.y.scale), b1(e, s)),
        r && Ar(o.latestValues) && xi(e, o.latestValues));
    }
    t.x < sg && t.x > og && (t.x = 1), t.y < sg && t.y > og && (t.y = 1);
  }
  function wi(e, t) {
    (e.min = e.min + t), (e.max = e.max + t);
  }
  function ag(e, t, n, r, i = 0.5) {
    const o = Te(e.min, e.max, i);
    Rd(e, t, n, o, r);
  }
  function xi(e, t) {
    ag(e.x, t.x, t.scaleX, t.scale, t.originX),
      ag(e.y, t.y, t.scaleY, t.scale, t.originY);
  }
  function E1(e, t) {
    return S1(V2(e.getBoundingClientRect(), t));
  }
  function B2(e, t, n) {
    const r = E1(e, n),
      { scroll: i } = t;
    return i && (wi(r.x, i.offset.x), wi(r.y, i.offset.y)), r;
  }
  const z2 = {
      x: "translateX",
      y: "translateY",
      z: "translateZ",
      transformPerspective: "perspective",
    },
    $2 = io.length;
  function U2(e, t, n) {
    let r = "",
      i = !0;
    for (let o = 0; o < $2; o++) {
      const s = io[o],
        a = e[s];
      if (a === void 0) continue;
      let l = !0;
      if (typeof a == "number") l = a === (s.startsWith("scale") ? 1 : 0);
      else {
        const u = parseFloat(a);
        l = s.startsWith("scale") ? u === 1 : u === 0;
      }
      if (!l || n) {
        const u = c1(a, wh[s]);
        if (!l) {
          i = !1;
          const c = z2[s] || s;
          r += `${c}(${u}) `;
        }
        n && (t[s] = u);
      }
    }
    return (r = r.trim()), n ? (r = n(t, i ? "" : r)) : i && (r = "none"), r;
  }
  function Ch(e, t, n) {
    const { style: r, vars: i, transformOrigin: o } = e;
    let s = !1,
      a = !1;
    for (const l in t) {
      const u = t[l];
      if (oo.has(l)) {
        s = !0;
        continue;
      } else if (Lx(l)) {
        i[l] = u;
        continue;
      } else {
        const c = c1(u, wh[l]);
        l.startsWith("origin") ? ((a = !0), (o[l] = c)) : (r[l] = c);
      }
    }
    if (
      (t.transform ||
        (s || n
          ? (r.transform = U2(t, e.transform, n))
          : r.transform && (r.transform = "none")),
      a)
    ) {
      const { originX: l = "50%", originY: u = "50%", originZ: c = 0 } = o;
      r.transformOrigin = `${l} ${u} ${c}`;
    }
  }
  function C1(e, { style: t, vars: n }, r, i) {
    const o = e.style;
    let s;
    for (s in t) o[s] = t[s];
    i == null || i.applyProjectionStyles(o, r);
    for (s in n) o.setProperty(s, n[s]);
  }
  function lg(e, t) {
    return t.max === t.min ? 0 : (e / (t.max - t.min)) * 100;
  }
  const wo = {
      correct: (e, t) => {
        if (!t.target) return e;
        if (typeof e == "string")
          if (U.test(e)) e = parseFloat(e);
          else return e;
        const n = lg(e, t.target.x),
          r = lg(e, t.target.y);
        return `${n}% ${r}%`;
      },
    },
    W2 = {
      correct: (e, { treeScale: t, projectionDelta: n }) => {
        const r = e,
          i = vr.parse(e);
        if (i.length > 5) return r;
        const o = vr.createTransformer(e),
          s = typeof i[0] != "number" ? 1 : 0,
          a = n.x.scale * t.x,
          l = n.y.scale * t.y;
        (i[0 + s] /= a), (i[1 + s] /= l);
        const u = Te(a, l, 0.5);
        return (
          typeof i[2 + s] == "number" && (i[2 + s] /= u),
          typeof i[3 + s] == "number" && (i[3 + s] /= u),
          o(i)
        );
      },
    },
    Ad = {
      borderRadius: {
        ...wo,
        applyTo: [
          "borderTopLeftRadius",
          "borderTopRightRadius",
          "borderBottomLeftRadius",
          "borderBottomRightRadius",
        ],
      },
      borderTopLeftRadius: wo,
      borderTopRightRadius: wo,
      borderBottomLeftRadius: wo,
      borderBottomRightRadius: wo,
      boxShadow: W2,
    };
  function P1(e, { layout: t, layoutId: n }) {
    return (
      oo.has(e) ||
      e.startsWith("origin") ||
      ((t || n !== void 0) && (!!Ad[e] || e === "opacity"))
    );
  }
  function Ph(e, t, n) {
    var s;
    const r = e.style,
      i = t == null ? void 0 : t.style,
      o = {};
    if (!r) return o;
    for (const a in r)
      (Ye(r[a]) ||
        (i && Ye(i[a])) ||
        P1(a, e) ||
        ((s = n == null ? void 0 : n.getValue(a)) == null
          ? void 0
          : s.liveStyle) !== void 0) &&
        (o[a] = r[a]);
    return o;
  }
  function H2(e) {
    return window.getComputedStyle(e);
  }
  class K2 extends x1 {
    constructor() {
      super(...arguments), (this.type = "html"), (this.renderInstance = C1);
    }
    readValueFromInstance(t, n) {
      var r;
      if (oo.has(n))
        return (r = this.projection) != null && r.isProjecting
          ? md(n)
          : cM(t, n);
      {
        const i = H2(t),
          o = (Lx(n) ? i.getPropertyValue(n) : i[n]) || 0;
        return typeof o == "string" ? o.trim() : o;
      }
    }
    measureInstanceViewportBox(t, { transformPagePoint: n }) {
      return E1(t, n);
    }
    build(t, n, r) {
      Ch(t, n, r.transformTemplate);
    }
    scrapeMotionValuesFromProps(t, n, r) {
      return Ph(t, n, r);
    }
  }
  const Y2 = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
    Q2 = { offset: "strokeDashoffset", array: "strokeDasharray" };
  function G2(e, t, n = 1, r = 0, i = !0) {
    e.pathLength = 1;
    const o = i ? Y2 : Q2;
    (e[o.offset] = `${-r}`), (e[o.array] = `${t} ${n}`);
  }
  const X2 = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
  function k1(
    e,
    {
      attrX: t,
      attrY: n,
      attrScale: r,
      pathLength: i,
      pathSpacing: o = 1,
      pathOffset: s = 0,
      ...a
    },
    l,
    u,
    c
  ) {
    if ((Ch(e, a, u), l)) {
      e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
      return;
    }
    (e.attrs = e.style), (e.style = {});
    const { attrs: d, style: f } = e;
    d.transform && ((f.transform = d.transform), delete d.transform),
      (f.transform || d.transformOrigin) &&
        ((f.transformOrigin = d.transformOrigin ?? "50% 50%"),
        delete d.transformOrigin),
      f.transform &&
        ((f.transformBox = (c == null ? void 0 : c.transformBox) ?? "fill-box"),
        delete d.transformBox);
    for (const h of X2) d[h] !== void 0 && ((f[h] = d[h]), delete d[h]);
    t !== void 0 && (d.x = t),
      n !== void 0 && (d.y = n),
      r !== void 0 && (d.scale = r),
      i !== void 0 && G2(d, i, o, s, !1);
  }
  const R1 = new Set([
      "baseFrequency",
      "diffuseConstant",
      "kernelMatrix",
      "kernelUnitLength",
      "keySplines",
      "keyTimes",
      "limitingConeAngle",
      "markerHeight",
      "markerWidth",
      "numOctaves",
      "targetX",
      "targetY",
      "surfaceScale",
      "specularConstant",
      "specularExponent",
      "stdDeviation",
      "tableValues",
      "viewBox",
      "gradientTransform",
      "pathLength",
      "startOffset",
      "textLength",
      "lengthAdjust",
    ]),
    A1 = (e) => typeof e == "string" && e.toLowerCase() === "svg";
  function q2(e, t, n, r) {
    C1(e, t, void 0, r);
    for (const i in t.attrs) e.setAttribute(R1.has(i) ? i : vh(i), t.attrs[i]);
  }
  function M1(e, t, n) {
    const r = Ph(e, t, n);
    for (const i in e)
      if (Ye(e[i]) || Ye(t[i])) {
        const o =
          io.indexOf(i) !== -1
            ? "attr" + i.charAt(0).toUpperCase() + i.substring(1)
            : i;
        r[o] = e[i];
      }
    return r;
  }
  class Z2 extends x1 {
    constructor() {
      super(...arguments),
        (this.type = "svg"),
        (this.isSVGTag = !1),
        (this.measureInstanceViewportBox = Me);
    }
    getBaseTargetFromProps(t, n) {
      return t[n];
    }
    readValueFromInstance(t, n) {
      if (oo.has(n)) {
        const r = a1(n);
        return (r && r.default) || 0;
      }
      return (n = R1.has(n) ? n : vh(n)), t.getAttribute(n);
    }
    scrapeMotionValuesFromProps(t, n, r) {
      return M1(t, n, r);
    }
    build(t, n, r) {
      k1(t, n, this.isSVGTag, r.transformTemplate, r.style);
    }
    renderInstance(t, n, r, i) {
      q2(t, n, r, i);
    }
    mount(t) {
      (this.isSVGTag = A1(t.tagName)), super.mount(t);
    }
  }
  const J2 = Eh.length;
  function N1(e) {
    if (!e) return;
    if (!e.isControllingVariants) {
      const n = e.parent ? N1(e.parent) || {} : {};
      return e.props.initial !== void 0 && (n.initial = e.props.initial), n;
    }
    const t = {};
    for (let n = 0; n < J2; n++) {
      const r = Eh[n],
        i = e.props[r];
      (fs(i) || i === !1) && (t[r] = i);
    }
    return t;
  }
  function O1(e, t) {
    if (!Array.isArray(t)) return !1;
    const n = t.length;
    if (n !== e.length) return !1;
    for (let r = 0; r < n; r++) if (t[r] !== e[r]) return !1;
    return !0;
  }
  const eN = [...bh].reverse(),
    tN = bh.length;
  function nN(e) {
    return (t) =>
      Promise.all(t.map(({ animation: n, options: r }) => JM(e, n, r)));
  }
  function rN(e) {
    let t = nN(e),
      n = ug(),
      r = !0;
    const i = (l) => (u, c) => {
      var f;
      const d = Mi(
        e,
        c,
        l === "exit"
          ? (f = e.presenceContext) == null
            ? void 0
            : f.custom
          : void 0
      );
      if (d) {
        const { transition: h, transitionEnd: w, ...g } = d;
        u = { ...u, ...g, ...w };
      }
      return u;
    };
    function o(l) {
      t = l(e);
    }
    function s(l) {
      const { props: u } = e,
        c = N1(e.parent) || {},
        d = [],
        f = new Set();
      let h = {},
        w = 1 / 0;
      for (let v = 0; v < tN; v++) {
        const p = eN[v],
          m = n[p],
          y = u[p] !== void 0 ? u[p] : c[p],
          S = fs(y),
          C = p === l ? m.isActive : null;
        C === !1 && (w = v);
        let P = y === c[p] && y !== u[p] && S;
        if (
          (P && r && e.manuallyAnimateOnMount && (P = !1),
          (m.protectedKeys = { ...h }),
          (!m.isActive && C === null) ||
            (!y && !m.prevProp) ||
            Yl(y) ||
            typeof y == "boolean")
        )
          continue;
        const k = iN(m.prevProp, y);
        let R = k || (p === l && m.isActive && !P && S) || (v > w && S),
          D = !1;
        const L = Array.isArray(y) ? y : [y];
        let K = L.reduce(i(p), {});
        C === !1 && (K = {});
        const { prevResolvedValues: z = {} } = m,
          J = { ...z, ...K },
          V = (W) => {
            (R = !0),
              f.has(W) && ((D = !0), f.delete(W)),
              (m.needsAnimating[W] = !0);
            const A = e.getValue(W);
            A && (A.liveStyle = !1);
          };
        for (const W in J) {
          const A = K[W],
            N = z[W];
          if (h.hasOwnProperty(W)) continue;
          let E = !1;
          Sd(A) && Sd(N) ? (E = !O1(A, N)) : (E = A !== N),
            E
              ? A != null
                ? V(W)
                : f.add(W)
              : A !== void 0 && f.has(W)
              ? V(W)
              : (m.protectedKeys[W] = !0);
        }
        (m.prevProp = y),
          (m.prevResolvedValues = K),
          m.isActive && (h = { ...h, ...K }),
          r && e.blockInitialAnimation && (R = !1);
        const G = P && k;
        R &&
          (!G || D) &&
          d.push(
            ...L.map((W) => {
              const A = { type: p };
              if (
                typeof W == "string" &&
                r &&
                !G &&
                e.manuallyAnimateOnMount &&
                e.parent
              ) {
                const { parent: N } = e,
                  E = Mi(N, W);
                if (N.enteringChildren && E) {
                  const { delayChildren: T } = E.transition || {};
                  A.delay = Zx(N.enteringChildren, e, T);
                }
              }
              return { animation: W, options: A };
            })
          );
      }
      if (f.size) {
        const v = {};
        if (typeof u.initial != "boolean") {
          const p = Mi(e, Array.isArray(u.initial) ? u.initial[0] : u.initial);
          p && p.transition && (v.transition = p.transition);
        }
        f.forEach((p) => {
          const m = e.getBaseTarget(p),
            y = e.getValue(p);
          y && (y.liveStyle = !0), (v[p] = m ?? null);
        }),
          d.push({ animation: v });
      }
      let g = !!d.length;
      return (
        r &&
          (u.initial === !1 || u.initial === u.animate) &&
          !e.manuallyAnimateOnMount &&
          (g = !1),
        (r = !1),
        g ? t(d) : Promise.resolve()
      );
    }
    function a(l, u) {
      var d;
      if (n[l].isActive === u) return Promise.resolve();
      (d = e.variantChildren) == null ||
        d.forEach((f) => {
          var h;
          return (h = f.animationState) == null ? void 0 : h.setActive(l, u);
        }),
        (n[l].isActive = u);
      const c = s(l);
      for (const f in n) n[f].protectedKeys = {};
      return c;
    }
    return {
      animateChanges: s,
      setActive: a,
      setAnimateFunction: o,
      getState: () => n,
      reset: () => {
        n = ug();
      },
    };
  }
  function iN(e, t) {
    return typeof t == "string" ? t !== e : Array.isArray(t) ? !O1(t, e) : !1;
  }
  function Pr(e = !1) {
    return {
      isActive: e,
      protectedKeys: {},
      needsAnimating: {},
      prevResolvedValues: {},
    };
  }
  function ug() {
    return {
      animate: Pr(!0),
      whileInView: Pr(),
      whileHover: Pr(),
      whileTap: Pr(),
      whileDrag: Pr(),
      whileFocus: Pr(),
      exit: Pr(),
    };
  }
  function cg(e, t) {
    (e.min = t.min), (e.max = t.max);
  }
  function _t(e, t) {
    cg(e.x, t.x), cg(e.y, t.y);
  }
  function dg(e, t) {
    (e.translate = t.translate),
      (e.scale = t.scale),
      (e.originPoint = t.originPoint),
      (e.origin = t.origin);
  }
  const L1 = 1e-4,
    oN = 1 - L1,
    sN = 1 + L1,
    D1 = 0.01,
    aN = 0 - D1,
    lN = 0 + D1;
  function nt(e) {
    return e.max - e.min;
  }
  function uN(e, t, n) {
    return Math.abs(e - t) <= n;
  }
  function fg(e, t, n, r = 0.5) {
    (e.origin = r),
      (e.originPoint = Te(t.min, t.max, e.origin)),
      (e.scale = nt(n) / nt(t)),
      (e.translate = Te(n.min, n.max, e.origin) - e.originPoint),
      ((e.scale >= oN && e.scale <= sN) || isNaN(e.scale)) && (e.scale = 1),
      ((e.translate >= aN && e.translate <= lN) || isNaN(e.translate)) &&
        (e.translate = 0);
  }
  function Bo(e, t, n, r) {
    fg(e.x, t.x, n.x, r ? r.originX : void 0),
      fg(e.y, t.y, n.y, r ? r.originY : void 0);
  }
  function hg(e, t, n) {
    (e.min = n.min + t.min), (e.max = e.min + nt(t));
  }
  function cN(e, t, n) {
    hg(e.x, t.x, n.x), hg(e.y, t.y, n.y);
  }
  function pg(e, t, n) {
    (e.min = t.min - n.min), (e.max = e.min + nt(t));
  }
  function pl(e, t, n) {
    pg(e.x, t.x, n.x), pg(e.y, t.y, n.y);
  }
  function mg(e, t, n, r, i) {
    return (
      (e -= t), (e = hl(e, 1 / n, r)), i !== void 0 && (e = hl(e, 1 / i, r)), e
    );
  }
  function dN(e, t = 0, n = 1, r = 0.5, i, o = e, s = e) {
    if (
      (pn.test(t) &&
        ((t = parseFloat(t)), (t = Te(s.min, s.max, t / 100) - s.min)),
      typeof t != "number")
    )
      return;
    let a = Te(o.min, o.max, r);
    e === o && (a -= t),
      (e.min = mg(e.min, t, n, a, i)),
      (e.max = mg(e.max, t, n, a, i));
  }
  function gg(e, t, [n, r, i], o, s) {
    dN(e, t[n], t[r], t[i], t.scale, o, s);
  }
  const fN = ["x", "scaleX", "originX"],
    hN = ["y", "scaleY", "originY"];
  function yg(e, t, n, r) {
    gg(e.x, t, fN, n ? n.x : void 0, r ? r.x : void 0),
      gg(e.y, t, hN, n ? n.y : void 0, r ? r.y : void 0);
  }
  function vg(e) {
    return e.translate === 0 && e.scale === 1;
  }
  function I1(e) {
    return vg(e.x) && vg(e.y);
  }
  function wg(e, t) {
    return e.min === t.min && e.max === t.max;
  }
  function pN(e, t) {
    return wg(e.x, t.x) && wg(e.y, t.y);
  }
  function xg(e, t) {
    return (
      Math.round(e.min) === Math.round(t.min) &&
      Math.round(e.max) === Math.round(t.max)
    );
  }
  function j1(e, t) {
    return xg(e.x, t.x) && xg(e.y, t.y);
  }
  function Sg(e) {
    return nt(e.x) / nt(e.y);
  }
  function Tg(e, t) {
    return (
      e.translate === t.translate &&
      e.scale === t.scale &&
      e.originPoint === t.originPoint
    );
  }
  function on(e) {
    return [e("x"), e("y")];
  }
  function mN(e, t, n) {
    let r = "";
    const i = e.x.translate / t.x,
      o = e.y.translate / t.y,
      s = (n == null ? void 0 : n.z) || 0;
    if (
      ((i || o || s) && (r = `translate3d(${i}px, ${o}px, ${s}px) `),
      (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
      n)
    ) {
      const {
        transformPerspective: u,
        rotate: c,
        rotateX: d,
        rotateY: f,
        skewX: h,
        skewY: w,
      } = n;
      u && (r = `perspective(${u}px) ${r}`),
        c && (r += `rotate(${c}deg) `),
        d && (r += `rotateX(${d}deg) `),
        f && (r += `rotateY(${f}deg) `),
        h && (r += `skewX(${h}deg) `),
        w && (r += `skewY(${w}deg) `);
    }
    const a = e.x.scale * t.x,
      l = e.y.scale * t.y;
    return (a !== 1 || l !== 1) && (r += `scale(${a}, ${l})`), r || "none";
  }
  const F1 = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
    gN = F1.length,
    bg = (e) => (typeof e == "string" ? parseFloat(e) : e),
    Eg = (e) => typeof e == "number" || U.test(e);
  function yN(e, t, n, r, i, o) {
    i
      ? ((e.opacity = Te(0, n.opacity ?? 1, vN(r))),
        (e.opacityExit = Te(t.opacity ?? 1, 0, wN(r))))
      : o && (e.opacity = Te(t.opacity ?? 1, n.opacity ?? 1, r));
    for (let s = 0; s < gN; s++) {
      const a = `border${F1[s]}Radius`;
      let l = Cg(t, a),
        u = Cg(n, a);
      if (l === void 0 && u === void 0) continue;
      l || (l = 0),
        u || (u = 0),
        l === 0 || u === 0 || Eg(l) === Eg(u)
          ? ((e[a] = Math.max(Te(bg(l), bg(u), r), 0)),
            (pn.test(u) || pn.test(l)) && (e[a] += "%"))
          : (e[a] = u);
    }
    (t.rotate || n.rotate) && (e.rotate = Te(t.rotate || 0, n.rotate || 0, r));
  }
  function Cg(e, t) {
    return e[t] !== void 0 ? e[t] : e.borderRadius;
  }
  const vN = V1(0, 0.5, kx),
    wN = V1(0.5, 0.95, ht);
  function V1(e, t, n) {
    return (r) => (r < e ? 0 : r > t ? 1 : n(Gi(e, t, r)));
  }
  function xN(e, t, n) {
    const r = Ye(e) ? e : Yt(e);
    return r.start(gh("", r, t, n)), r.animation;
  }
  function hs(e, t, n, r = { passive: !0 }) {
    return e.addEventListener(t, n, r), () => e.removeEventListener(t, n);
  }
  const SN = (e, t) => e.depth - t.depth;
  class TN {
    constructor() {
      (this.children = []), (this.isDirty = !1);
    }
    add(t) {
      Zf(this.children, t), (this.isDirty = !0);
    }
    remove(t) {
      Jf(this.children, t), (this.isDirty = !0);
    }
    forEach(t) {
      this.isDirty && this.children.sort(SN),
        (this.isDirty = !1),
        this.children.forEach(t);
    }
  }
  function bN(e, t) {
    const n = tt.now(),
      r = ({ timestamp: i }) => {
        const o = i - n;
        o >= t && (Lt(r), e(o - t));
      };
    return ae.setup(r, !0), () => Lt(r);
  }
  function ka(e) {
    return Ye(e) ? e.get() : e;
  }
  class EN {
    constructor() {
      this.members = [];
    }
    add(t) {
      Zf(this.members, t), t.scheduleRender();
    }
    remove(t) {
      if (
        (Jf(this.members, t),
        t === this.prevLead && (this.prevLead = void 0),
        t === this.lead)
      ) {
        const n = this.members[this.members.length - 1];
        n && this.promote(n);
      }
    }
    relegate(t) {
      const n = this.members.findIndex((i) => t === i);
      if (n === 0) return !1;
      let r;
      for (let i = n; i >= 0; i--) {
        const o = this.members[i];
        if (o.isPresent !== !1) {
          r = o;
          break;
        }
      }
      return r ? (this.promote(r), !0) : !1;
    }
    promote(t, n) {
      const r = this.lead;
      if (t !== r && ((this.prevLead = r), (this.lead = t), t.show(), r)) {
        r.instance && r.scheduleRender(), t.scheduleRender();
        const i = r.options.layoutDependency,
          o = t.options.layoutDependency;
        (i !== void 0 && o !== void 0 && i === o) ||
          ((t.resumeFrom = r),
          n && (t.resumeFrom.preserveOpacity = !0),
          r.snapshot &&
            ((t.snapshot = r.snapshot),
            (t.snapshot.latestValues = r.animationValues || r.latestValues)),
          t.root && t.root.isUpdating && (t.isLayoutDirty = !0));
        const { crossfade: a } = t.options;
        a === !1 && r.hide();
      }
    }
    exitAnimationComplete() {
      this.members.forEach((t) => {
        const { options: n, resumingFrom: r } = t;
        n.onExitComplete && n.onExitComplete(),
          r && r.options.onExitComplete && r.options.onExitComplete();
      });
    }
    scheduleRender() {
      this.members.forEach((t) => {
        t.instance && t.scheduleRender(!1);
      });
    }
    removeLeadSnapshot() {
      this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
    }
  }
  const Ra = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 },
    $u = ["", "X", "Y", "Z"],
    CN = 1e3;
  let PN = 0;
  function Uu(e, t, n, r) {
    const { latestValues: i } = t;
    i[e] && ((n[e] = i[e]), t.setStaticValue(e, 0), r && (r[e] = 0));
  }
  function _1(e) {
    if (((e.hasCheckedOptimisedAppear = !0), e.root === e)) return;
    const { visualElement: t } = e.options;
    if (!t) return;
    const n = r1(t);
    if (window.MotionHasOptimisedAnimation(n, "transform")) {
      const { layout: i, layoutId: o } = e.options;
      window.MotionCancelOptimisedAnimation(n, "transform", ae, !(i || o));
    }
    const { parent: r } = e;
    r && !r.hasCheckedOptimisedAppear && _1(r);
  }
  function B1({
    attachResizeListener: e,
    defaultParent: t,
    measureScroll: n,
    checkIsScrollRoot: r,
    resetTransform: i,
  }) {
    return class {
      constructor(s = {}, a = t == null ? void 0 : t()) {
        (this.id = PN++),
          (this.animationId = 0),
          (this.animationCommitId = 0),
          (this.children = new Set()),
          (this.options = {}),
          (this.isTreeAnimating = !1),
          (this.isAnimationBlocked = !1),
          (this.isLayoutDirty = !1),
          (this.isProjectionDirty = !1),
          (this.isSharedProjectionDirty = !1),
          (this.isTransformDirty = !1),
          (this.updateManuallyBlocked = !1),
          (this.updateBlockedByResize = !1),
          (this.isUpdating = !1),
          (this.isSVG = !1),
          (this.needsReset = !1),
          (this.shouldResetTransform = !1),
          (this.hasCheckedOptimisedAppear = !1),
          (this.treeScale = { x: 1, y: 1 }),
          (this.eventHandlers = new Map()),
          (this.hasTreeAnimated = !1),
          (this.layoutVersion = 0),
          (this.updateScheduled = !1),
          (this.scheduleUpdate = () => this.update()),
          (this.projectionUpdateScheduled = !1),
          (this.checkUpdateFailed = () => {
            this.isUpdating &&
              ((this.isUpdating = !1), this.clearAllSnapshots());
          }),
          (this.updateProjection = () => {
            (this.projectionUpdateScheduled = !1),
              this.nodes.forEach(AN),
              this.nodes.forEach(LN),
              this.nodes.forEach(DN),
              this.nodes.forEach(MN);
          }),
          (this.resolvedRelativeTargetAt = 0),
          (this.linkedParentVersion = 0),
          (this.hasProjected = !1),
          (this.isVisible = !0),
          (this.animationProgress = 0),
          (this.sharedNodes = new Map()),
          (this.latestValues = s),
          (this.root = a ? a.root || a : this),
          (this.path = a ? [...a.path, a] : []),
          (this.parent = a),
          (this.depth = a ? a.depth + 1 : 0);
        for (let l = 0; l < this.path.length; l++)
          this.path[l].shouldResetTransform = !0;
        this.root === this && (this.nodes = new TN());
      }
      addEventListener(s, a) {
        return (
          this.eventHandlers.has(s) || this.eventHandlers.set(s, new th()),
          this.eventHandlers.get(s).add(a)
        );
      }
      notifyListeners(s, ...a) {
        const l = this.eventHandlers.get(s);
        l && l.notify(...a);
      }
      hasListeners(s) {
        return this.eventHandlers.has(s);
      }
      mount(s) {
        if (this.instance) return;
        (this.isSVG = Th(s) && !k2(s)), (this.instance = s);
        const { layoutId: a, layout: l, visualElement: u } = this.options;
        if (
          (u && !u.current && u.mount(s),
          this.root.nodes.add(this),
          this.parent && this.parent.children.add(this),
          this.root.hasTreeAnimated && (l || a) && (this.isLayoutDirty = !0),
          e)
        ) {
          let c,
            d = 0;
          const f = () => (this.root.updateBlockedByResize = !1);
          ae.read(() => {
            d = window.innerWidth;
          }),
            e(s, () => {
              const h = window.innerWidth;
              h !== d &&
                ((d = h),
                (this.root.updateBlockedByResize = !0),
                c && c(),
                (c = bN(f, 250)),
                Ra.hasAnimatedSinceResize &&
                  ((Ra.hasAnimatedSinceResize = !1), this.nodes.forEach(Rg)));
            });
        }
        a && this.root.registerSharedNode(a, this),
          this.options.animate !== !1 &&
            u &&
            (a || l) &&
            this.addEventListener(
              "didUpdate",
              ({
                delta: c,
                hasLayoutChanged: d,
                hasRelativeLayoutChanged: f,
                layout: h,
              }) => {
                if (this.isTreeAnimationBlocked()) {
                  (this.target = void 0), (this.relativeTarget = void 0);
                  return;
                }
                const w =
                    this.options.transition || u.getDefaultTransition() || _N,
                  { onLayoutAnimationStart: g, onLayoutAnimationComplete: v } =
                    u.getProps(),
                  p = !this.targetLayout || !j1(this.targetLayout, h),
                  m = !d && f;
                if (
                  this.options.layoutRoot ||
                  this.resumeFrom ||
                  m ||
                  (d && (p || !this.currentAnimation))
                ) {
                  this.resumeFrom &&
                    ((this.resumingFrom = this.resumeFrom),
                    (this.resumingFrom.resumingFrom = void 0));
                  const y = { ...mh(w, "layout"), onPlay: g, onComplete: v };
                  (u.shouldReduceMotion || this.options.layoutRoot) &&
                    ((y.delay = 0), (y.type = !1)),
                    this.startAnimation(y),
                    this.setAnimationOrigin(c, m);
                } else
                  d || Rg(this),
                    this.isLead() &&
                      this.options.onExitComplete &&
                      this.options.onExitComplete();
                this.targetLayout = h;
              }
            );
      }
      unmount() {
        this.options.layoutId && this.willUpdate(),
          this.root.nodes.remove(this);
        const s = this.getStack();
        s && s.remove(this),
          this.parent && this.parent.children.delete(this),
          (this.instance = void 0),
          this.eventHandlers.clear(),
          Lt(this.updateProjection);
      }
      blockUpdate() {
        this.updateManuallyBlocked = !0;
      }
      unblockUpdate() {
        this.updateManuallyBlocked = !1;
      }
      isUpdateBlocked() {
        return this.updateManuallyBlocked || this.updateBlockedByResize;
      }
      isTreeAnimationBlocked() {
        return (
          this.isAnimationBlocked ||
          (this.parent && this.parent.isTreeAnimationBlocked()) ||
          !1
        );
      }
      startUpdate() {
        this.isUpdateBlocked() ||
          ((this.isUpdating = !0),
          this.nodes && this.nodes.forEach(IN),
          this.animationId++);
      }
      getTransformTemplate() {
        const { visualElement: s } = this.options;
        return s && s.getProps().transformTemplate;
      }
      willUpdate(s = !0) {
        if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
          this.options.onExitComplete && this.options.onExitComplete();
          return;
        }
        if (
          (window.MotionCancelOptimisedAnimation &&
            !this.hasCheckedOptimisedAppear &&
            _1(this),
          !this.root.isUpdating && this.root.startUpdate(),
          this.isLayoutDirty)
        )
          return;
        this.isLayoutDirty = !0;
        for (let c = 0; c < this.path.length; c++) {
          const d = this.path[c];
          (d.shouldResetTransform = !0),
            d.updateScroll("snapshot"),
            d.options.layoutRoot && d.willUpdate(!1);
        }
        const { layoutId: a, layout: l } = this.options;
        if (a === void 0 && !l) return;
        const u = this.getTransformTemplate();
        (this.prevTransformTemplateValue = u
          ? u(this.latestValues, "")
          : void 0),
          this.updateSnapshot(),
          s && this.notifyListeners("willUpdate");
      }
      update() {
        if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
          this.unblockUpdate(),
            this.clearAllSnapshots(),
            this.nodes.forEach(Pg);
          return;
        }
        if (this.animationId <= this.animationCommitId) {
          this.nodes.forEach(kg);
          return;
        }
        (this.animationCommitId = this.animationId),
          this.isUpdating
            ? ((this.isUpdating = !1),
              this.nodes.forEach(ON),
              this.nodes.forEach(kN),
              this.nodes.forEach(RN))
            : this.nodes.forEach(kg),
          this.clearAllSnapshots();
        const a = tt.now();
        (Ie.delta = tn(0, 1e3 / 60, a - Ie.timestamp)),
          (Ie.timestamp = a),
          (Ie.isProcessing = !0),
          Du.update.process(Ie),
          Du.preRender.process(Ie),
          Du.render.process(Ie),
          (Ie.isProcessing = !1);
      }
      didUpdate() {
        this.updateScheduled ||
          ((this.updateScheduled = !0), xh.read(this.scheduleUpdate));
      }
      clearAllSnapshots() {
        this.nodes.forEach(NN), this.sharedNodes.forEach(jN);
      }
      scheduleUpdateProjection() {
        this.projectionUpdateScheduled ||
          ((this.projectionUpdateScheduled = !0),
          ae.preRender(this.updateProjection, !1, !0));
      }
      scheduleCheckAfterUnmount() {
        ae.postRender(() => {
          this.isLayoutDirty
            ? this.root.didUpdate()
            : this.root.checkUpdateFailed();
        });
      }
      updateSnapshot() {
        this.snapshot ||
          !this.instance ||
          ((this.snapshot = this.measure()),
          this.snapshot &&
            !nt(this.snapshot.measuredBox.x) &&
            !nt(this.snapshot.measuredBox.y) &&
            (this.snapshot = void 0));
      }
      updateLayout() {
        if (
          !this.instance ||
          (this.updateScroll(),
          !(this.options.alwaysMeasureLayout && this.isLead()) &&
            !this.isLayoutDirty)
        )
          return;
        if (this.resumeFrom && !this.resumeFrom.instance)
          for (let l = 0; l < this.path.length; l++)
            this.path[l].updateScroll();
        const s = this.layout;
        (this.layout = this.measure(!1)),
          this.layoutVersion++,
          (this.layoutCorrected = Me()),
          (this.isLayoutDirty = !1),
          (this.projectionDelta = void 0),
          this.notifyListeners("measure", this.layout.layoutBox);
        const { visualElement: a } = this.options;
        a &&
          a.notify(
            "LayoutMeasure",
            this.layout.layoutBox,
            s ? s.layoutBox : void 0
          );
      }
      updateScroll(s = "measure") {
        let a = !!(this.options.layoutScroll && this.instance);
        if (
          (this.scroll &&
            this.scroll.animationId === this.root.animationId &&
            this.scroll.phase === s &&
            (a = !1),
          a && this.instance)
        ) {
          const l = r(this.instance);
          this.scroll = {
            animationId: this.root.animationId,
            phase: s,
            isRoot: l,
            offset: n(this.instance),
            wasRoot: this.scroll ? this.scroll.isRoot : l,
          };
        }
      }
      resetTransform() {
        if (!i) return;
        const s =
            this.isLayoutDirty ||
            this.shouldResetTransform ||
            this.options.alwaysMeasureLayout,
          a = this.projectionDelta && !I1(this.projectionDelta),
          l = this.getTransformTemplate(),
          u = l ? l(this.latestValues, "") : void 0,
          c = u !== this.prevTransformTemplateValue;
        s &&
          this.instance &&
          (a || Ar(this.latestValues) || c) &&
          (i(this.instance, u),
          (this.shouldResetTransform = !1),
          this.scheduleRender());
      }
      measure(s = !0) {
        const a = this.measurePageBox();
        let l = this.removeElementScroll(a);
        return (
          s && (l = this.removeTransform(l)),
          BN(l),
          {
            animationId: this.root.animationId,
            measuredBox: a,
            layoutBox: l,
            latestValues: {},
            source: this.id,
          }
        );
      }
      measurePageBox() {
        var u;
        const { visualElement: s } = this.options;
        if (!s) return Me();
        const a = s.measureViewportBox();
        if (
          !(
            ((u = this.scroll) == null ? void 0 : u.wasRoot) ||
            this.path.some(zN)
          )
        ) {
          const { scroll: c } = this.root;
          c && (wi(a.x, c.offset.x), wi(a.y, c.offset.y));
        }
        return a;
      }
      removeElementScroll(s) {
        var l;
        const a = Me();
        if ((_t(a, s), (l = this.scroll) != null && l.wasRoot)) return a;
        for (let u = 0; u < this.path.length; u++) {
          const c = this.path[u],
            { scroll: d, options: f } = c;
          c !== this.root &&
            d &&
            f.layoutScroll &&
            (d.wasRoot && _t(a, s), wi(a.x, d.offset.x), wi(a.y, d.offset.y));
        }
        return a;
      }
      applyTransform(s, a = !1) {
        const l = Me();
        _t(l, s);
        for (let u = 0; u < this.path.length; u++) {
          const c = this.path[u];
          !a &&
            c.options.layoutScroll &&
            c.scroll &&
            c !== c.root &&
            xi(l, { x: -c.scroll.offset.x, y: -c.scroll.offset.y }),
            Ar(c.latestValues) && xi(l, c.latestValues);
        }
        return Ar(this.latestValues) && xi(l, this.latestValues), l;
      }
      removeTransform(s) {
        const a = Me();
        _t(a, s);
        for (let l = 0; l < this.path.length; l++) {
          const u = this.path[l];
          if (!u.instance || !Ar(u.latestValues)) continue;
          kd(u.latestValues) && u.updateSnapshot();
          const c = Me(),
            d = u.measurePageBox();
          _t(c, d),
            yg(
              a,
              u.latestValues,
              u.snapshot ? u.snapshot.layoutBox : void 0,
              c
            );
        }
        return Ar(this.latestValues) && yg(a, this.latestValues), a;
      }
      setTargetDelta(s) {
        (this.targetDelta = s),
          this.root.scheduleUpdateProjection(),
          (this.isProjectionDirty = !0);
      }
      setOptions(s) {
        this.options = {
          ...this.options,
          ...s,
          crossfade: s.crossfade !== void 0 ? s.crossfade : !0,
        };
      }
      clearMeasurements() {
        (this.scroll = void 0),
          (this.layout = void 0),
          (this.snapshot = void 0),
          (this.prevTransformTemplateValue = void 0),
          (this.targetDelta = void 0),
          (this.target = void 0),
          (this.isLayoutDirty = !1);
      }
      forceRelativeParentToResolveTarget() {
        this.relativeParent &&
          this.relativeParent.resolvedRelativeTargetAt !== Ie.timestamp &&
          this.relativeParent.resolveTargetDelta(!0);
      }
      resolveTargetDelta(s = !1) {
        var h;
        const a = this.getLead();
        this.isProjectionDirty ||
          (this.isProjectionDirty = a.isProjectionDirty),
          this.isTransformDirty || (this.isTransformDirty = a.isTransformDirty),
          this.isSharedProjectionDirty ||
            (this.isSharedProjectionDirty = a.isSharedProjectionDirty);
        const l = !!this.resumingFrom || this !== a;
        if (
          !(
            s ||
            (l && this.isSharedProjectionDirty) ||
            this.isProjectionDirty ||
            ((h = this.parent) != null && h.isProjectionDirty) ||
            this.attemptToResolveRelativeTarget ||
            this.root.updateBlockedByResize
          )
        )
          return;
        const { layout: c, layoutId: d } = this.options;
        if (!this.layout || !(c || d)) return;
        this.resolvedRelativeTargetAt = Ie.timestamp;
        const f = this.getClosestProjectingParent();
        f &&
          this.linkedParentVersion !== f.layoutVersion &&
          !f.options.layoutRoot &&
          this.removeRelativeTarget(),
          !this.targetDelta &&
            !this.relativeTarget &&
            (f && f.layout
              ? this.createRelativeTarget(
                  f,
                  this.layout.layoutBox,
                  f.layout.layoutBox
                )
              : this.removeRelativeTarget()),
          !(!this.relativeTarget && !this.targetDelta) &&
            (this.target ||
              ((this.target = Me()), (this.targetWithTransforms = Me())),
            this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.relativeParent &&
            this.relativeParent.target
              ? (this.forceRelativeParentToResolveTarget(),
                cN(
                  this.target,
                  this.relativeTarget,
                  this.relativeParent.target
                ))
              : this.targetDelta
              ? (this.resumingFrom
                  ? (this.target = this.applyTransform(this.layout.layoutBox))
                  : _t(this.target, this.layout.layoutBox),
                b1(this.target, this.targetDelta))
              : _t(this.target, this.layout.layoutBox),
            this.attemptToResolveRelativeTarget &&
              ((this.attemptToResolveRelativeTarget = !1),
              f &&
              !!f.resumingFrom == !!this.resumingFrom &&
              !f.options.layoutScroll &&
              f.target &&
              this.animationProgress !== 1
                ? this.createRelativeTarget(f, this.target, f.target)
                : (this.relativeParent = this.relativeTarget = void 0)));
      }
      getClosestProjectingParent() {
        if (
          !(
            !this.parent ||
            kd(this.parent.latestValues) ||
            T1(this.parent.latestValues)
          )
        )
          return this.parent.isProjecting()
            ? this.parent
            : this.parent.getClosestProjectingParent();
      }
      isProjecting() {
        return !!(
          (this.relativeTarget ||
            this.targetDelta ||
            this.options.layoutRoot) &&
          this.layout
        );
      }
      createRelativeTarget(s, a, l) {
        (this.relativeParent = s),
          (this.linkedParentVersion = s.layoutVersion),
          this.forceRelativeParentToResolveTarget(),
          (this.relativeTarget = Me()),
          (this.relativeTargetOrigin = Me()),
          pl(this.relativeTargetOrigin, a, l),
          _t(this.relativeTarget, this.relativeTargetOrigin);
      }
      removeRelativeTarget() {
        this.relativeParent = this.relativeTarget = void 0;
      }
      calcProjection() {
        var w;
        const s = this.getLead(),
          a = !!this.resumingFrom || this !== s;
        let l = !0;
        if (
          ((this.isProjectionDirty ||
            ((w = this.parent) != null && w.isProjectionDirty)) &&
            (l = !1),
          a &&
            (this.isSharedProjectionDirty || this.isTransformDirty) &&
            (l = !1),
          this.resolvedRelativeTargetAt === Ie.timestamp && (l = !1),
          l)
        )
          return;
        const { layout: u, layoutId: c } = this.options;
        if (
          ((this.isTreeAnimating = !!(
            (this.parent && this.parent.isTreeAnimating) ||
            this.currentAnimation ||
            this.pendingAnimation
          )),
          this.isTreeAnimating ||
            (this.targetDelta = this.relativeTarget = void 0),
          !this.layout || !(u || c))
        )
          return;
        _t(this.layoutCorrected, this.layout.layoutBox);
        const d = this.treeScale.x,
          f = this.treeScale.y;
        _2(this.layoutCorrected, this.treeScale, this.path, a),
          s.layout &&
            !s.target &&
            (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
            ((s.target = s.layout.layoutBox), (s.targetWithTransforms = Me()));
        const { target: h } = s;
        if (!h) {
          this.prevProjectionDelta &&
            (this.createProjectionDeltas(), this.scheduleRender());
          return;
        }
        !this.projectionDelta || !this.prevProjectionDelta
          ? this.createProjectionDeltas()
          : (dg(this.prevProjectionDelta.x, this.projectionDelta.x),
            dg(this.prevProjectionDelta.y, this.projectionDelta.y)),
          Bo(this.projectionDelta, this.layoutCorrected, h, this.latestValues),
          (this.treeScale.x !== d ||
            this.treeScale.y !== f ||
            !Tg(this.projectionDelta.x, this.prevProjectionDelta.x) ||
            !Tg(this.projectionDelta.y, this.prevProjectionDelta.y)) &&
            ((this.hasProjected = !0),
            this.scheduleRender(),
            this.notifyListeners("projectionUpdate", h));
      }
      hide() {
        this.isVisible = !1;
      }
      show() {
        this.isVisible = !0;
      }
      scheduleRender(s = !0) {
        var a;
        if (
          ((a = this.options.visualElement) == null || a.scheduleRender(), s)
        ) {
          const l = this.getStack();
          l && l.scheduleRender();
        }
        this.resumingFrom &&
          !this.resumingFrom.instance &&
          (this.resumingFrom = void 0);
      }
      createProjectionDeltas() {
        (this.prevProjectionDelta = vi()),
          (this.projectionDelta = vi()),
          (this.projectionDeltaWithTransform = vi());
      }
      setAnimationOrigin(s, a = !1) {
        const l = this.snapshot,
          u = l ? l.latestValues : {},
          c = { ...this.latestValues },
          d = vi();
        (!this.relativeParent || !this.relativeParent.options.layoutRoot) &&
          (this.relativeTarget = this.relativeTargetOrigin = void 0),
          (this.attemptToResolveRelativeTarget = !a);
        const f = Me(),
          h = l ? l.source : void 0,
          w = this.layout ? this.layout.source : void 0,
          g = h !== w,
          v = this.getStack(),
          p = !v || v.members.length <= 1,
          m = !!(
            g &&
            !p &&
            this.options.crossfade === !0 &&
            !this.path.some(VN)
          );
        this.animationProgress = 0;
        let y;
        (this.mixTargetDelta = (S) => {
          const C = S / 1e3;
          Ag(d.x, s.x, C),
            Ag(d.y, s.y, C),
            this.setTargetDelta(d),
            this.relativeTarget &&
              this.relativeTargetOrigin &&
              this.layout &&
              this.relativeParent &&
              this.relativeParent.layout &&
              (pl(
                f,
                this.layout.layoutBox,
                this.relativeParent.layout.layoutBox
              ),
              FN(this.relativeTarget, this.relativeTargetOrigin, f, C),
              y && pN(this.relativeTarget, y) && (this.isProjectionDirty = !1),
              y || (y = Me()),
              _t(y, this.relativeTarget)),
            g &&
              ((this.animationValues = c),
              yN(c, u, this.latestValues, C, m, p)),
            this.root.scheduleUpdateProjection(),
            this.scheduleRender(),
            (this.animationProgress = C);
        }),
          this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
      }
      startAnimation(s) {
        var a, l, u;
        this.notifyListeners("animationStart"),
          (a = this.currentAnimation) == null || a.stop(),
          (u = (l = this.resumingFrom) == null ? void 0 : l.currentAnimation) ==
            null || u.stop(),
          this.pendingAnimation &&
            (Lt(this.pendingAnimation), (this.pendingAnimation = void 0)),
          (this.pendingAnimation = ae.update(() => {
            (Ra.hasAnimatedSinceResize = !0),
              this.motionValue || (this.motionValue = Yt(0)),
              (this.currentAnimation = xN(this.motionValue, [0, 1e3], {
                ...s,
                velocity: 0,
                isSync: !0,
                onUpdate: (c) => {
                  this.mixTargetDelta(c), s.onUpdate && s.onUpdate(c);
                },
                onStop: () => {},
                onComplete: () => {
                  s.onComplete && s.onComplete(), this.completeAnimation();
                },
              })),
              this.resumingFrom &&
                (this.resumingFrom.currentAnimation = this.currentAnimation),
              (this.pendingAnimation = void 0);
          }));
      }
      completeAnimation() {
        this.resumingFrom &&
          ((this.resumingFrom.currentAnimation = void 0),
          (this.resumingFrom.preserveOpacity = void 0));
        const s = this.getStack();
        s && s.exitAnimationComplete(),
          (this.resumingFrom =
            this.currentAnimation =
            this.animationValues =
              void 0),
          this.notifyListeners("animationComplete");
      }
      finishAnimation() {
        this.currentAnimation &&
          (this.mixTargetDelta && this.mixTargetDelta(CN),
          this.currentAnimation.stop()),
          this.completeAnimation();
      }
      applyTransformsToTarget() {
        const s = this.getLead();
        let {
          targetWithTransforms: a,
          target: l,
          layout: u,
          latestValues: c,
        } = s;
        if (!(!a || !l || !u)) {
          if (
            this !== s &&
            this.layout &&
            u &&
            z1(this.options.animationType, this.layout.layoutBox, u.layoutBox)
          ) {
            l = this.target || Me();
            const d = nt(this.layout.layoutBox.x);
            (l.x.min = s.target.x.min), (l.x.max = l.x.min + d);
            const f = nt(this.layout.layoutBox.y);
            (l.y.min = s.target.y.min), (l.y.max = l.y.min + f);
          }
          _t(a, l),
            xi(a, c),
            Bo(this.projectionDeltaWithTransform, this.layoutCorrected, a, c);
        }
      }
      registerSharedNode(s, a) {
        this.sharedNodes.has(s) || this.sharedNodes.set(s, new EN()),
          this.sharedNodes.get(s).add(a);
        const u = a.options.initialPromotionConfig;
        a.promote({
          transition: u ? u.transition : void 0,
          preserveFollowOpacity:
            u && u.shouldPreserveFollowOpacity
              ? u.shouldPreserveFollowOpacity(a)
              : void 0,
        });
      }
      isLead() {
        const s = this.getStack();
        return s ? s.lead === this : !0;
      }
      getLead() {
        var a;
        const { layoutId: s } = this.options;
        return s
          ? ((a = this.getStack()) == null ? void 0 : a.lead) || this
          : this;
      }
      getPrevLead() {
        var a;
        const { layoutId: s } = this.options;
        return s
          ? (a = this.getStack()) == null
            ? void 0
            : a.prevLead
          : void 0;
      }
      getStack() {
        const { layoutId: s } = this.options;
        if (s) return this.root.sharedNodes.get(s);
      }
      promote({ needsReset: s, transition: a, preserveFollowOpacity: l } = {}) {
        const u = this.getStack();
        u && u.promote(this, l),
          s && ((this.projectionDelta = void 0), (this.needsReset = !0)),
          a && this.setOptions({ transition: a });
      }
      relegate() {
        const s = this.getStack();
        return s ? s.relegate(this) : !1;
      }
      resetSkewAndRotation() {
        const { visualElement: s } = this.options;
        if (!s) return;
        let a = !1;
        const { latestValues: l } = s;
        if (
          ((l.z ||
            l.rotate ||
            l.rotateX ||
            l.rotateY ||
            l.rotateZ ||
            l.skewX ||
            l.skewY) &&
            (a = !0),
          !a)
        )
          return;
        const u = {};
        l.z && Uu("z", s, u, this.animationValues);
        for (let c = 0; c < $u.length; c++)
          Uu(`rotate${$u[c]}`, s, u, this.animationValues),
            Uu(`skew${$u[c]}`, s, u, this.animationValues);
        s.render();
        for (const c in u)
          s.setStaticValue(c, u[c]),
            this.animationValues && (this.animationValues[c] = u[c]);
        s.scheduleRender();
      }
      applyProjectionStyles(s, a) {
        if (!this.instance || this.isSVG) return;
        if (!this.isVisible) {
          s.visibility = "hidden";
          return;
        }
        const l = this.getTransformTemplate();
        if (this.needsReset) {
          (this.needsReset = !1),
            (s.visibility = ""),
            (s.opacity = ""),
            (s.pointerEvents = ka(a == null ? void 0 : a.pointerEvents) || ""),
            (s.transform = l ? l(this.latestValues, "") : "none");
          return;
        }
        const u = this.getLead();
        if (!this.projectionDelta || !this.layout || !u.target) {
          this.options.layoutId &&
            ((s.opacity =
              this.latestValues.opacity !== void 0
                ? this.latestValues.opacity
                : 1),
            (s.pointerEvents = ka(a == null ? void 0 : a.pointerEvents) || "")),
            this.hasProjected &&
              !Ar(this.latestValues) &&
              ((s.transform = l ? l({}, "") : "none"),
              (this.hasProjected = !1));
          return;
        }
        s.visibility = "";
        const c = u.animationValues || u.latestValues;
        this.applyTransformsToTarget();
        let d = mN(this.projectionDeltaWithTransform, this.treeScale, c);
        l && (d = l(c, d)), (s.transform = d);
        const { x: f, y: h } = this.projectionDelta;
        (s.transformOrigin = `${f.origin * 100}% ${h.origin * 100}% 0`),
          u.animationValues
            ? (s.opacity =
                u === this
                  ? c.opacity ?? this.latestValues.opacity ?? 1
                  : this.preserveOpacity
                  ? this.latestValues.opacity
                  : c.opacityExit)
            : (s.opacity =
                u === this
                  ? c.opacity !== void 0
                    ? c.opacity
                    : ""
                  : c.opacityExit !== void 0
                  ? c.opacityExit
                  : 0);
        for (const w in Ad) {
          if (c[w] === void 0) continue;
          const { correct: g, applyTo: v, isCSSVariable: p } = Ad[w],
            m = d === "none" ? c[w] : g(c[w], u);
          if (v) {
            const y = v.length;
            for (let S = 0; S < y; S++) s[v[S]] = m;
          } else
            p
              ? (this.options.visualElement.renderState.vars[w] = m)
              : (s[w] = m);
        }
        this.options.layoutId &&
          (s.pointerEvents =
            u === this
              ? ka(a == null ? void 0 : a.pointerEvents) || ""
              : "none");
      }
      clearSnapshot() {
        this.resumeFrom = this.snapshot = void 0;
      }
      resetTree() {
        this.root.nodes.forEach((s) => {
          var a;
          return (a = s.currentAnimation) == null ? void 0 : a.stop();
        }),
          this.root.nodes.forEach(Pg),
          this.root.sharedNodes.clear();
      }
    };
  }
  function kN(e) {
    e.updateLayout();
  }
  function RN(e) {
    var n;
    const t = ((n = e.resumeFrom) == null ? void 0 : n.snapshot) || e.snapshot;
    if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
      const { layoutBox: r, measuredBox: i } = e.layout,
        { animationType: o } = e.options,
        s = t.source !== e.layout.source;
      o === "size"
        ? on((d) => {
            const f = s ? t.measuredBox[d] : t.layoutBox[d],
              h = nt(f);
            (f.min = r[d].min), (f.max = f.min + h);
          })
        : z1(o, t.layoutBox, r) &&
          on((d) => {
            const f = s ? t.measuredBox[d] : t.layoutBox[d],
              h = nt(r[d]);
            (f.max = f.min + h),
              e.relativeTarget &&
                !e.currentAnimation &&
                ((e.isProjectionDirty = !0),
                (e.relativeTarget[d].max = e.relativeTarget[d].min + h));
          });
      const a = vi();
      Bo(a, r, t.layoutBox);
      const l = vi();
      s ? Bo(l, e.applyTransform(i, !0), t.measuredBox) : Bo(l, r, t.layoutBox);
      const u = !I1(a);
      let c = !1;
      if (!e.resumeFrom) {
        const d = e.getClosestProjectingParent();
        if (d && !d.resumeFrom) {
          const { snapshot: f, layout: h } = d;
          if (f && h) {
            const w = Me();
            pl(w, t.layoutBox, f.layoutBox);
            const g = Me();
            pl(g, r, h.layoutBox),
              j1(w, g) || (c = !0),
              d.options.layoutRoot &&
                ((e.relativeTarget = g),
                (e.relativeTargetOrigin = w),
                (e.relativeParent = d));
          }
        }
      }
      e.notifyListeners("didUpdate", {
        layout: r,
        snapshot: t,
        delta: l,
        layoutDelta: a,
        hasLayoutChanged: u,
        hasRelativeLayoutChanged: c,
      });
    } else if (e.isLead()) {
      const { onExitComplete: r } = e.options;
      r && r();
    }
    e.options.transition = void 0;
  }
  function AN(e) {
    e.parent &&
      (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
      e.isSharedProjectionDirty ||
        (e.isSharedProjectionDirty = !!(
          e.isProjectionDirty ||
          e.parent.isProjectionDirty ||
          e.parent.isSharedProjectionDirty
        )),
      e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty));
  }
  function MN(e) {
    e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
  }
  function NN(e) {
    e.clearSnapshot();
  }
  function Pg(e) {
    e.clearMeasurements();
  }
  function kg(e) {
    e.isLayoutDirty = !1;
  }
  function ON(e) {
    const { visualElement: t } = e.options;
    t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"),
      e.resetTransform();
  }
  function Rg(e) {
    e.finishAnimation(),
      (e.targetDelta = e.relativeTarget = e.target = void 0),
      (e.isProjectionDirty = !0);
  }
  function LN(e) {
    e.resolveTargetDelta();
  }
  function DN(e) {
    e.calcProjection();
  }
  function IN(e) {
    e.resetSkewAndRotation();
  }
  function jN(e) {
    e.removeLeadSnapshot();
  }
  function Ag(e, t, n) {
    (e.translate = Te(t.translate, 0, n)),
      (e.scale = Te(t.scale, 1, n)),
      (e.origin = t.origin),
      (e.originPoint = t.originPoint);
  }
  function Mg(e, t, n, r) {
    (e.min = Te(t.min, n.min, r)), (e.max = Te(t.max, n.max, r));
  }
  function FN(e, t, n, r) {
    Mg(e.x, t.x, n.x, r), Mg(e.y, t.y, n.y, r);
  }
  function VN(e) {
    return e.animationValues && e.animationValues.opacityExit !== void 0;
  }
  const _N = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
    Ng = (e) =>
      typeof navigator < "u" &&
      navigator.userAgent &&
      navigator.userAgent.toLowerCase().includes(e),
    Og = Ng("applewebkit/") && !Ng("chrome/") ? Math.round : ht;
  function Lg(e) {
    (e.min = Og(e.min)), (e.max = Og(e.max));
  }
  function BN(e) {
    Lg(e.x), Lg(e.y);
  }
  function z1(e, t, n) {
    return (
      e === "position" || (e === "preserve-aspect" && !uN(Sg(t), Sg(n), 0.2))
    );
  }
  function zN(e) {
    var t;
    return e !== e.root && ((t = e.scroll) == null ? void 0 : t.wasRoot);
  }
  const $N = B1({
      attachResizeListener: (e, t) => hs(e, "resize", t),
      measureScroll: () => {
        var e, t;
        return {
          x:
            document.documentElement.scrollLeft ||
            ((e = document.body) == null ? void 0 : e.scrollLeft) ||
            0,
          y:
            document.documentElement.scrollTop ||
            ((t = document.body) == null ? void 0 : t.scrollTop) ||
            0,
        };
      },
      checkIsScrollRoot: () => !0,
    }),
    Wu = { current: void 0 },
    $1 = B1({
      measureScroll: (e) => ({ x: e.scrollLeft, y: e.scrollTop }),
      defaultParent: () => {
        if (!Wu.current) {
          const e = new $N({});
          e.mount(window), e.setOptions({ layoutScroll: !0 }), (Wu.current = e);
        }
        return Wu.current;
      },
      resetTransform: (e, t) => {
        e.style.transform = t !== void 0 ? t : "none";
      },
      checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed",
    }),
    kh = x.createContext({
      transformPagePoint: (e) => e,
      isStatic: !1,
      reducedMotion: "never",
    });
  function UN(e = !0) {
    const t = x.useContext(qf);
    if (t === null) return [!0, null];
    const { isPresent: n, onExitComplete: r, register: i } = t,
      o = x.useId();
    x.useEffect(() => {
      if (e) return i(o);
    }, [e]);
    const s = x.useCallback(() => e && r && r(o), [o, r, e]);
    return !n && r ? [!1, s] : [!0];
  }
  const U1 = x.createContext({ strict: !1 }),
    Dg = {
      animation: [
        "animate",
        "variants",
        "whileHover",
        "whileTap",
        "exit",
        "whileInView",
        "whileFocus",
        "whileDrag",
      ],
      exit: ["exit"],
      drag: ["drag", "dragControls"],
      focus: ["whileFocus"],
      hover: ["whileHover", "onHoverStart", "onHoverEnd"],
      tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
      pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
      inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
      layout: ["layout", "layoutId"],
    };
  let Ig = !1;
  function WN() {
    if (Ig) return;
    const e = {};
    for (const t in Dg) e[t] = { isEnabled: (n) => Dg[t].some((r) => !!n[r]) };
    w1(e), (Ig = !0);
  }
  function W1() {
    return WN(), I2();
  }
  function HN(e) {
    const t = W1();
    for (const n in e) t[n] = { ...t[n], ...e[n] };
    w1(t);
  }
  const KN = new Set([
    "animate",
    "exit",
    "variants",
    "initial",
    "style",
    "values",
    "variants",
    "transition",
    "transformTemplate",
    "custom",
    "inherit",
    "onBeforeLayoutMeasure",
    "onAnimationStart",
    "onAnimationComplete",
    "onUpdate",
    "onDragStart",
    "onDrag",
    "onDragEnd",
    "onMeasureDragConstraints",
    "onDirectionLock",
    "onDragTransitionEnd",
    "_dragX",
    "_dragY",
    "onHoverStart",
    "onHoverEnd",
    "onViewportEnter",
    "onViewportLeave",
    "globalTapTarget",
    "propagate",
    "ignoreStrict",
    "viewport",
  ]);
  function ml(e) {
    return (
      e.startsWith("while") ||
      (e.startsWith("drag") && e !== "draggable") ||
      e.startsWith("layout") ||
      e.startsWith("onTap") ||
      e.startsWith("onPan") ||
      e.startsWith("onLayout") ||
      KN.has(e)
    );
  }
  let H1 = (e) => !ml(e);
  function YN(e) {
    typeof e == "function" &&
      (H1 = (t) => (t.startsWith("on") ? !ml(t) : e(t)));
  }
  try {
    YN(require("@emotion/is-prop-valid").default);
  } catch {}
  function QN(e, t, n) {
    const r = {};
    for (const i in e)
      (i === "values" && typeof e.values == "object") ||
        ((H1(i) ||
          (n === !0 && ml(i)) ||
          (!t && !ml(i)) ||
          (e.draggable && i.startsWith("onDrag"))) &&
          (r[i] = e[i]));
    return r;
  }
  const Gl = x.createContext({});
  function GN(e, t) {
    if (Ql(e)) {
      const { initial: n, animate: r } = e;
      return {
        initial: n === !1 || fs(n) ? n : void 0,
        animate: fs(r) ? r : void 0,
      };
    }
    return e.inherit !== !1 ? t : {};
  }
  function XN(e) {
    const { initial: t, animate: n } = GN(e, x.useContext(Gl));
    return x.useMemo(() => ({ initial: t, animate: n }), [jg(t), jg(n)]);
  }
  function jg(e) {
    return Array.isArray(e) ? e.join(" ") : e;
  }
  const Rh = () => ({
    style: {},
    transform: {},
    transformOrigin: {},
    vars: {},
  });
  function K1(e, t, n) {
    for (const r in t) !Ye(t[r]) && !P1(r, n) && (e[r] = t[r]);
  }
  function qN({ transformTemplate: e }, t) {
    return x.useMemo(() => {
      const n = Rh();
      return Ch(n, t, e), Object.assign({}, n.vars, n.style);
    }, [t]);
  }
  function ZN(e, t) {
    const n = e.style || {},
      r = {};
    return K1(r, n, e), Object.assign(r, qN(e, t)), r;
  }
  function JN(e, t) {
    const n = {},
      r = ZN(e, t);
    return (
      e.drag &&
        e.dragListener !== !1 &&
        ((n.draggable = !1),
        (r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none"),
        (r.touchAction =
          e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`)),
      e.tabIndex === void 0 &&
        (e.onTap || e.onTapStart || e.whileTap) &&
        (n.tabIndex = 0),
      (n.style = r),
      n
    );
  }
  const Y1 = () => ({ ...Rh(), attrs: {} });
  function eO(e, t, n, r) {
    const i = x.useMemo(() => {
      const o = Y1();
      return (
        k1(o, t, A1(r), e.transformTemplate, e.style),
        { ...o.attrs, style: { ...o.style } }
      );
    }, [t]);
    if (e.style) {
      const o = {};
      K1(o, e.style, e), (i.style = { ...o, ...i.style });
    }
    return i;
  }
  const tO = [
    "animate",
    "circle",
    "defs",
    "desc",
    "ellipse",
    "g",
    "image",
    "line",
    "filter",
    "marker",
    "mask",
    "metadata",
    "path",
    "pattern",
    "polygon",
    "polyline",
    "rect",
    "stop",
    "switch",
    "symbol",
    "svg",
    "text",
    "tspan",
    "use",
    "view",
  ];
  function Ah(e) {
    return typeof e != "string" || e.includes("-")
      ? !1
      : !!(tO.indexOf(e) > -1 || /[A-Z]/u.test(e));
  }
  function nO(e, t, n, { latestValues: r }, i, o = !1, s) {
    const l = (s ?? Ah(e) ? eO : JN)(t, r, i, e),
      u = QN(t, typeof e == "string", o),
      c = e !== x.Fragment ? { ...u, ...l, ref: n } : {},
      { children: d } = t,
      f = x.useMemo(() => (Ye(d) ? d.get() : d), [d]);
    return x.createElement(e, { ...c, children: f });
  }
  function rO(
    { scrapeMotionValuesFromProps: e, createRenderState: t },
    n,
    r,
    i
  ) {
    return { latestValues: iO(n, r, i, e), renderState: t() };
  }
  function iO(e, t, n, r) {
    const i = {},
      o = r(e, {});
    for (const f in o) i[f] = ka(o[f]);
    let { initial: s, animate: a } = e;
    const l = Ql(e),
      u = v1(e);
    t &&
      u &&
      !l &&
      e.inherit !== !1 &&
      (s === void 0 && (s = t.initial), a === void 0 && (a = t.animate));
    let c = n ? n.initial === !1 : !1;
    c = c || s === !1;
    const d = c ? a : s;
    if (d && typeof d != "boolean" && !Yl(d)) {
      const f = Array.isArray(d) ? d : [d];
      for (let h = 0; h < f.length; h++) {
        const w = yh(e, f[h]);
        if (w) {
          const { transitionEnd: g, transition: v, ...p } = w;
          for (const m in p) {
            let y = p[m];
            if (Array.isArray(y)) {
              const S = c ? y.length - 1 : 0;
              y = y[S];
            }
            y !== null && (i[m] = y);
          }
          for (const m in g) i[m] = g[m];
        }
      }
    }
    return i;
  }
  const Q1 = (e) => (t, n) => {
      const r = x.useContext(Gl),
        i = x.useContext(qf),
        o = () => rO(e, t, r, i);
      return n ? o() : Qi(o);
    },
    oO = Q1({ scrapeMotionValuesFromProps: Ph, createRenderState: Rh }),
    sO = Q1({ scrapeMotionValuesFromProps: M1, createRenderState: Y1 }),
    aO = Symbol.for("motionComponentSymbol");
  function lO(e, t, n) {
    const r = x.useRef(n);
    x.useInsertionEffect(() => {
      r.current = n;
    });
    const i = x.useRef(null);
    return x.useCallback(
      (o) => {
        var a;
        o && ((a = e.onMount) == null || a.call(e, o)),
          t && (o ? t.mount(o) : t.unmount());
        const s = r.current;
        if (typeof s == "function")
          if (o) {
            const l = s(o);
            typeof l == "function" && (i.current = l);
          } else i.current ? (i.current(), (i.current = null)) : s(o);
        else s && (s.current = o);
      },
      [t]
    );
  }
  const G1 = x.createContext({});
  function ri(e) {
    return (
      e &&
      typeof e == "object" &&
      Object.prototype.hasOwnProperty.call(e, "current")
    );
  }
  function uO(e, t, n, r, i, o) {
    var y, S;
    const { visualElement: s } = x.useContext(Gl),
      a = x.useContext(U1),
      l = x.useContext(qf),
      u = x.useContext(kh),
      c = u.reducedMotion,
      d = u.skipAnimations,
      f = x.useRef(null),
      h = x.useRef(!1);
    (r = r || a.renderer),
      !f.current &&
        r &&
        ((f.current = r(e, {
          visualState: t,
          parent: s,
          props: n,
          presenceContext: l,
          blockInitialAnimation: l ? l.initial === !1 : !1,
          reducedMotionConfig: c,
          skipAnimations: d,
          isSVG: o,
        })),
        h.current && f.current && (f.current.manuallyAnimateOnMount = !0));
    const w = f.current,
      g = x.useContext(G1);
    w &&
      !w.projection &&
      i &&
      (w.type === "html" || w.type === "svg") &&
      cO(f.current, n, i, g);
    const v = x.useRef(!1);
    x.useInsertionEffect(() => {
      w && v.current && w.update(n, l);
    });
    const p = n[n1],
      m = x.useRef(
        !!p &&
          !(
            (y = window.MotionHandoffIsComplete) != null && y.call(window, p)
          ) &&
          ((S = window.MotionHasOptimisedAnimation) == null
            ? void 0
            : S.call(window, p))
      );
    return (
      Xf(() => {
        (h.current = !0),
          w &&
            ((v.current = !0),
            (window.MotionIsMounted = !0),
            w.updateFeatures(),
            w.scheduleRenderMicrotask(),
            m.current && w.animationState && w.animationState.animateChanges());
      }),
      x.useEffect(() => {
        w &&
          (!m.current && w.animationState && w.animationState.animateChanges(),
          m.current &&
            (queueMicrotask(() => {
              var C;
              (C = window.MotionHandoffMarkAsComplete) == null ||
                C.call(window, p);
            }),
            (m.current = !1)),
          (w.enteringChildren = void 0));
      }),
      w
    );
  }
  function cO(e, t, n, r) {
    const {
      layoutId: i,
      layout: o,
      drag: s,
      dragConstraints: a,
      layoutScroll: l,
      layoutRoot: u,
      layoutCrossfade: c,
    } = t;
    (e.projection = new n(
      e.latestValues,
      t["data-framer-portal-id"] ? void 0 : X1(e.parent)
    )),
      e.projection.setOptions({
        layoutId: i,
        layout: o,
        alwaysMeasureLayout: !!s || (a && ri(a)),
        visualElement: e,
        animationType: typeof o == "string" ? o : "both",
        initialPromotionConfig: r,
        crossfade: c,
        layoutScroll: l,
        layoutRoot: u,
      });
  }
  function X1(e) {
    if (e)
      return e.options.allowProjection !== !1 ? e.projection : X1(e.parent);
  }
  function Hu(e, { forwardMotionProps: t = !1, type: n } = {}, r, i) {
    r && HN(r);
    const o = n ? n === "svg" : Ah(e),
      s = o ? sO : oO;
    function a(u, c) {
      let d;
      const f = { ...x.useContext(kh), ...u, layoutId: dO(u) },
        { isStatic: h } = f,
        w = XN(u),
        g = s(u, h);
      if (!h && yx) {
        fO();
        const v = hO(f);
        (d = v.MeasureLayout),
          (w.visualElement = uO(e, g, f, i, v.ProjectionNode, o));
      }
      return b.jsxs(Gl.Provider, {
        value: w,
        children: [
          d && w.visualElement
            ? b.jsx(d, { visualElement: w.visualElement, ...f })
            : null,
          nO(e, u, lO(g, w.visualElement, c), g, h, t, o),
        ],
      });
    }
    a.displayName = `motion.${
      typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`
    }`;
    const l = x.forwardRef(a);
    return (l[aO] = e), l;
  }
  function dO({ layoutId: e }) {
    const t = x.useContext(gx).id;
    return t && e !== void 0 ? t + "-" + e : e;
  }
  function fO(e, t) {
    x.useContext(U1).strict;
  }
  function hO(e) {
    const t = W1(),
      { drag: n, layout: r } = t;
    if (!n && !r) return {};
    const i = { ...n, ...r };
    return {
      MeasureLayout:
        (n != null && n.isEnabled(e)) || (r != null && r.isEnabled(e))
          ? i.MeasureLayout
          : void 0,
      ProjectionNode: i.ProjectionNode,
    };
  }
  function pO(e, t) {
    if (typeof Proxy > "u") return Hu;
    const n = new Map(),
      r = (o, s) => Hu(o, s, e, t),
      i = (o, s) => r(o, s);
    return new Proxy(i, {
      get: (o, s) =>
        s === "create"
          ? r
          : (n.has(s) || n.set(s, Hu(s, void 0, e, t)), n.get(s)),
    });
  }
  const mO = (e, t) =>
    t.isSVG ?? Ah(e)
      ? new Z2(t)
      : new K2(t, { allowProjection: e !== x.Fragment });
  class gO extends Tr {
    constructor(t) {
      super(t), t.animationState || (t.animationState = rN(t));
    }
    updateAnimationControlsSubscription() {
      const { animate: t } = this.node.getProps();
      Yl(t) && (this.unmountControls = t.subscribe(this.node));
    }
    mount() {
      this.updateAnimationControlsSubscription();
    }
    update() {
      const { animate: t } = this.node.getProps(),
        { animate: n } = this.node.prevProps || {};
      t !== n && this.updateAnimationControlsSubscription();
    }
    unmount() {
      var t;
      this.node.animationState.reset(),
        (t = this.unmountControls) == null || t.call(this);
    }
  }
  let yO = 0;
  class vO extends Tr {
    constructor() {
      super(...arguments), (this.id = yO++);
    }
    update() {
      if (!this.node.presenceContext) return;
      const { isPresent: t, onExitComplete: n } = this.node.presenceContext,
        { isPresent: r } = this.node.prevPresenceContext || {};
      if (!this.node.animationState || t === r) return;
      const i = this.node.animationState.setActive("exit", !t);
      n &&
        !t &&
        i.then(() => {
          n(this.id);
        });
    }
    mount() {
      const { register: t, onExitComplete: n } =
        this.node.presenceContext || {};
      n && n(this.id), t && (this.unmount = t(this.id));
    }
    unmount() {}
  }
  const wO = { animation: { Feature: gO }, exit: { Feature: vO } };
  function Rs(e) {
    return { point: { x: e.pageX, y: e.pageY } };
  }
  const xO = (e) => (t) => Sh(t) && e(t, Rs(t));
  function zo(e, t, n, r) {
    return hs(e, t, xO(n), r);
  }
  const q1 = ({ current: e }) => (e ? e.ownerDocument.defaultView : null),
    Fg = (e, t) => Math.abs(e - t);
  function SO(e, t) {
    const n = Fg(e.x, t.x),
      r = Fg(e.y, t.y);
    return Math.sqrt(n ** 2 + r ** 2);
  }
  const Vg = new Set(["auto", "scroll"]);
  class Z1 {
    constructor(
      t,
      n,
      {
        transformPagePoint: r,
        contextWindow: i = window,
        dragSnapToOrigin: o = !1,
        distanceThreshold: s = 3,
        element: a,
      } = {}
    ) {
      if (
        ((this.startEvent = null),
        (this.lastMoveEvent = null),
        (this.lastMoveEventInfo = null),
        (this.handlers = {}),
        (this.contextWindow = window),
        (this.scrollPositions = new Map()),
        (this.removeScrollListeners = null),
        (this.onElementScroll = (h) => {
          this.handleScroll(h.target);
        }),
        (this.onWindowScroll = () => {
          this.handleScroll(window);
        }),
        (this.updatePoint = () => {
          if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
          const h = Yu(this.lastMoveEventInfo, this.history),
            w = this.startEvent !== null,
            g = SO(h.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
          if (!w && !g) return;
          const { point: v } = h,
            { timestamp: p } = Ie;
          this.history.push({ ...v, timestamp: p });
          const { onStart: m, onMove: y } = this.handlers;
          w ||
            (m && m(this.lastMoveEvent, h),
            (this.startEvent = this.lastMoveEvent)),
            y && y(this.lastMoveEvent, h);
        }),
        (this.handlePointerMove = (h, w) => {
          (this.lastMoveEvent = h),
            (this.lastMoveEventInfo = Ku(w, this.transformPagePoint)),
            ae.update(this.updatePoint, !0);
        }),
        (this.handlePointerUp = (h, w) => {
          this.end();
          const {
            onEnd: g,
            onSessionEnd: v,
            resumeAnimation: p,
          } = this.handlers;
          if (
            ((this.dragSnapToOrigin || !this.startEvent) && p && p(),
            !(this.lastMoveEvent && this.lastMoveEventInfo))
          )
            return;
          const m = Yu(
            h.type === "pointercancel"
              ? this.lastMoveEventInfo
              : Ku(w, this.transformPagePoint),
            this.history
          );
          this.startEvent && g && g(h, m), v && v(h, m);
        }),
        !Sh(t))
      )
        return;
      (this.dragSnapToOrigin = o),
        (this.handlers = n),
        (this.transformPagePoint = r),
        (this.distanceThreshold = s),
        (this.contextWindow = i || window);
      const l = Rs(t),
        u = Ku(l, this.transformPagePoint),
        { point: c } = u,
        { timestamp: d } = Ie;
      this.history = [{ ...c, timestamp: d }];
      const { onSessionStart: f } = n;
      f && f(t, Yu(u, this.history)),
        (this.removeListeners = Cs(
          zo(this.contextWindow, "pointermove", this.handlePointerMove),
          zo(this.contextWindow, "pointerup", this.handlePointerUp),
          zo(this.contextWindow, "pointercancel", this.handlePointerUp)
        )),
        a && this.startScrollTracking(a);
    }
    startScrollTracking(t) {
      let n = t.parentElement;
      for (; n; ) {
        const r = getComputedStyle(n);
        (Vg.has(r.overflowX) || Vg.has(r.overflowY)) &&
          this.scrollPositions.set(n, { x: n.scrollLeft, y: n.scrollTop }),
          (n = n.parentElement);
      }
      this.scrollPositions.set(window, {
        x: window.scrollX,
        y: window.scrollY,
      }),
        window.addEventListener("scroll", this.onElementScroll, {
          capture: !0,
          passive: !0,
        }),
        window.addEventListener("scroll", this.onWindowScroll, { passive: !0 }),
        (this.removeScrollListeners = () => {
          window.removeEventListener("scroll", this.onElementScroll, {
            capture: !0,
          }),
            window.removeEventListener("scroll", this.onWindowScroll);
        });
    }
    handleScroll(t) {
      const n = this.scrollPositions.get(t);
      if (!n) return;
      const r = t === window,
        i = r
          ? { x: window.scrollX, y: window.scrollY }
          : { x: t.scrollLeft, y: t.scrollTop },
        o = { x: i.x - n.x, y: i.y - n.y };
      (o.x === 0 && o.y === 0) ||
        (r
          ? this.lastMoveEventInfo &&
            ((this.lastMoveEventInfo.point.x += o.x),
            (this.lastMoveEventInfo.point.y += o.y))
          : this.history.length > 0 &&
            ((this.history[0].x -= o.x), (this.history[0].y -= o.y)),
        this.scrollPositions.set(t, i),
        ae.update(this.updatePoint, !0));
    }
    updateHandlers(t) {
      this.handlers = t;
    }
    end() {
      this.removeListeners && this.removeListeners(),
        this.removeScrollListeners && this.removeScrollListeners(),
        this.scrollPositions.clear(),
        Lt(this.updatePoint);
    }
  }
  function Ku(e, t) {
    return t ? { point: t(e.point) } : e;
  }
  function _g(e, t) {
    return { x: e.x - t.x, y: e.y - t.y };
  }
  function Yu({ point: e }, t) {
    return {
      point: e,
      delta: _g(e, J1(t)),
      offset: _g(e, TO(t)),
      velocity: bO(t, 0.1),
    };
  }
  function TO(e) {
    return e[0];
  }
  function J1(e) {
    return e[e.length - 1];
  }
  function bO(e, t) {
    if (e.length < 2) return { x: 0, y: 0 };
    let n = e.length - 1,
      r = null;
    const i = J1(e);
    for (; n >= 0 && ((r = e[n]), !(i.timestamp - r.timestamp > Xt(t))); ) n--;
    if (!r) return { x: 0, y: 0 };
    r === e[0] &&
      e.length > 2 &&
      i.timestamp - r.timestamp > Xt(t) * 2 &&
      (r = e[1]);
    const o = At(i.timestamp - r.timestamp);
    if (o === 0) return { x: 0, y: 0 };
    const s = { x: (i.x - r.x) / o, y: (i.y - r.y) / o };
    return s.x === 1 / 0 && (s.x = 0), s.y === 1 / 0 && (s.y = 0), s;
  }
  function EO(e, { min: t, max: n }, r) {
    return (
      t !== void 0 && e < t
        ? (e = r ? Te(t, e, r.min) : Math.max(e, t))
        : n !== void 0 && e > n && (e = r ? Te(n, e, r.max) : Math.min(e, n)),
      e
    );
  }
  function Bg(e, t, n) {
    return {
      min: t !== void 0 ? e.min + t : void 0,
      max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0,
    };
  }
  function CO(e, { top: t, left: n, bottom: r, right: i }) {
    return { x: Bg(e.x, n, i), y: Bg(e.y, t, r) };
  }
  function zg(e, t) {
    let n = t.min - e.min,
      r = t.max - e.max;
    return (
      t.max - t.min < e.max - e.min && ([n, r] = [r, n]), { min: n, max: r }
    );
  }
  function PO(e, t) {
    return { x: zg(e.x, t.x), y: zg(e.y, t.y) };
  }
  function kO(e, t) {
    let n = 0.5;
    const r = nt(e),
      i = nt(t);
    return (
      i > r
        ? (n = Gi(t.min, t.max - r, e.min))
        : r > i && (n = Gi(e.min, e.max - i, t.min)),
      tn(0, 1, n)
    );
  }
  function RO(e, t) {
    const n = {};
    return (
      t.min !== void 0 && (n.min = t.min - e.min),
      t.max !== void 0 && (n.max = t.max - e.min),
      n
    );
  }
  const Md = 0.35;
  function AO(e = Md) {
    return (
      e === !1 ? (e = 0) : e === !0 && (e = Md),
      { x: $g(e, "left", "right"), y: $g(e, "top", "bottom") }
    );
  }
  function $g(e, t, n) {
    return { min: Ug(e, t), max: Ug(e, n) };
  }
  function Ug(e, t) {
    return typeof e == "number" ? e : e[t] || 0;
  }
  const MO = new WeakMap();
  class NO {
    constructor(t) {
      (this.openDragLock = null),
        (this.isDragging = !1),
        (this.currentDirection = null),
        (this.originPoint = { x: 0, y: 0 }),
        (this.constraints = !1),
        (this.hasMutatedConstraints = !1),
        (this.elastic = Me()),
        (this.latestPointerEvent = null),
        (this.latestPanInfo = null),
        (this.visualElement = t);
    }
    start(t, { snapToCursor: n = !1, distanceThreshold: r } = {}) {
      const { presenceContext: i } = this.visualElement;
      if (i && i.isPresent === !1) return;
      const o = (d) => {
          n && this.snapToCursor(Rs(d).point), this.stopAnimation();
        },
        s = (d, f) => {
          const {
            drag: h,
            dragPropagation: w,
            onDragStart: g,
          } = this.getProps();
          if (
            h &&
            !w &&
            (this.openDragLock && this.openDragLock(),
            (this.openDragLock = c2(h)),
            !this.openDragLock)
          )
            return;
          (this.latestPointerEvent = d),
            (this.latestPanInfo = f),
            (this.isDragging = !0),
            (this.currentDirection = null),
            this.resolveConstraints(),
            this.visualElement.projection &&
              ((this.visualElement.projection.isAnimationBlocked = !0),
              (this.visualElement.projection.target = void 0)),
            on((p) => {
              let m = this.getAxisMotionValue(p).get() || 0;
              if (pn.test(m)) {
                const { projection: y } = this.visualElement;
                if (y && y.layout) {
                  const S = y.layout.layoutBox[p];
                  S && (m = nt(S) * (parseFloat(m) / 100));
                }
              }
              this.originPoint[p] = m;
            }),
            g && ae.update(() => g(d, f), !1, !0),
            Td(this.visualElement, "transform");
          const { animationState: v } = this.visualElement;
          v && v.setActive("whileDrag", !0);
        },
        a = (d, f) => {
          (this.latestPointerEvent = d), (this.latestPanInfo = f);
          const {
            dragPropagation: h,
            dragDirectionLock: w,
            onDirectionLock: g,
            onDrag: v,
          } = this.getProps();
          if (!h && !this.openDragLock) return;
          const { offset: p } = f;
          if (w && this.currentDirection === null) {
            (this.currentDirection = LO(p)),
              this.currentDirection !== null && g && g(this.currentDirection);
            return;
          }
          this.updateAxis("x", f.point, p),
            this.updateAxis("y", f.point, p),
            this.visualElement.render(),
            v && ae.update(() => v(d, f), !1, !0);
        },
        l = (d, f) => {
          (this.latestPointerEvent = d),
            (this.latestPanInfo = f),
            this.stop(d, f),
            (this.latestPointerEvent = null),
            (this.latestPanInfo = null);
        },
        u = () => {
          const { dragSnapToOrigin: d } = this.getProps();
          (d || this.constraints) && this.startAnimation({ x: 0, y: 0 });
        },
        { dragSnapToOrigin: c } = this.getProps();
      this.panSession = new Z1(
        t,
        {
          onSessionStart: o,
          onStart: s,
          onMove: a,
          onSessionEnd: l,
          resumeAnimation: u,
        },
        {
          transformPagePoint: this.visualElement.getTransformPagePoint(),
          dragSnapToOrigin: c,
          distanceThreshold: r,
          contextWindow: q1(this.visualElement),
          element: this.visualElement.current,
        }
      );
    }
    stop(t, n) {
      const r = t || this.latestPointerEvent,
        i = n || this.latestPanInfo,
        o = this.isDragging;
      if ((this.cancel(), !o || !i || !r)) return;
      const { velocity: s } = i;
      this.startAnimation(s);
      const { onDragEnd: a } = this.getProps();
      a && ae.postRender(() => a(r, i));
    }
    cancel() {
      this.isDragging = !1;
      const { projection: t, animationState: n } = this.visualElement;
      t && (t.isAnimationBlocked = !1), this.endPanSession();
      const { dragPropagation: r } = this.getProps();
      !r &&
        this.openDragLock &&
        (this.openDragLock(), (this.openDragLock = null)),
        n && n.setActive("whileDrag", !1);
    }
    endPanSession() {
      this.panSession && this.panSession.end(), (this.panSession = void 0);
    }
    updateAxis(t, n, r) {
      const { drag: i } = this.getProps();
      if (!r || !oa(t, i, this.currentDirection)) return;
      const o = this.getAxisMotionValue(t);
      let s = this.originPoint[t] + r[t];
      this.constraints &&
        this.constraints[t] &&
        (s = EO(s, this.constraints[t], this.elastic[t])),
        o.set(s);
    }
    resolveConstraints() {
      var o;
      const { dragConstraints: t, dragElastic: n } = this.getProps(),
        r =
          this.visualElement.projection && !this.visualElement.projection.layout
            ? this.visualElement.projection.measure(!1)
            : (o = this.visualElement.projection) == null
            ? void 0
            : o.layout,
        i = this.constraints;
      t && ri(t)
        ? this.constraints || (this.constraints = this.resolveRefConstraints())
        : t && r
        ? (this.constraints = CO(r.layoutBox, t))
        : (this.constraints = !1),
        (this.elastic = AO(n)),
        i !== this.constraints &&
          !ri(t) &&
          r &&
          this.constraints &&
          !this.hasMutatedConstraints &&
          on((s) => {
            this.constraints !== !1 &&
              this.getAxisMotionValue(s) &&
              (this.constraints[s] = RO(r.layoutBox[s], this.constraints[s]));
          });
    }
    resolveRefConstraints() {
      const { dragConstraints: t, onMeasureDragConstraints: n } =
        this.getProps();
      if (!t || !ri(t)) return !1;
      const r = t.current;
      yr(
        r !== null,
        "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.",
        "drag-constraints-ref"
      );
      const { projection: i } = this.visualElement;
      if (!i || !i.layout) return !1;
      const o = B2(r, i.root, this.visualElement.getTransformPagePoint());
      let s = PO(i.layout.layoutBox, o);
      if (n) {
        const a = n(F2(s));
        (this.hasMutatedConstraints = !!a), a && (s = S1(a));
      }
      return s;
    }
    startAnimation(t) {
      const {
          drag: n,
          dragMomentum: r,
          dragElastic: i,
          dragTransition: o,
          dragSnapToOrigin: s,
          onDragTransitionEnd: a,
        } = this.getProps(),
        l = this.constraints || {},
        u = on((c) => {
          if (!oa(c, n, this.currentDirection)) return;
          let d = (l && l[c]) || {};
          s && (d = { min: 0, max: 0 });
          const f = i ? 200 : 1e6,
            h = i ? 40 : 1e7,
            w = {
              type: "inertia",
              velocity: r ? t[c] : 0,
              bounceStiffness: f,
              bounceDamping: h,
              timeConstant: 750,
              restDelta: 1,
              restSpeed: 10,
              ...o,
              ...d,
            };
          return this.startAxisValueAnimation(c, w);
        });
      return Promise.all(u).then(a);
    }
    startAxisValueAnimation(t, n) {
      const r = this.getAxisMotionValue(t);
      return (
        Td(this.visualElement, t),
        r.start(gh(t, r, 0, n, this.visualElement, !1))
      );
    }
    stopAnimation() {
      on((t) => this.getAxisMotionValue(t).stop());
    }
    getAxisMotionValue(t) {
      const n = `_drag${t.toUpperCase()}`,
        r = this.visualElement.getProps(),
        i = r[n];
      return (
        i ||
        this.visualElement.getValue(t, (r.initial ? r.initial[t] : void 0) || 0)
      );
    }
    snapToCursor(t) {
      on((n) => {
        const { drag: r } = this.getProps();
        if (!oa(n, r, this.currentDirection)) return;
        const { projection: i } = this.visualElement,
          o = this.getAxisMotionValue(n);
        if (i && i.layout) {
          const { min: s, max: a } = i.layout.layoutBox[n],
            l = o.get() || 0;
          o.set(t[n] - Te(s, a, 0.5) + l);
        }
      });
    }
    scalePositionWithinConstraints() {
      if (!this.visualElement.current) return;
      const { drag: t, dragConstraints: n } = this.getProps(),
        { projection: r } = this.visualElement;
      if (!ri(n) || !r || !this.constraints) return;
      this.stopAnimation();
      const i = { x: 0, y: 0 };
      on((s) => {
        const a = this.getAxisMotionValue(s);
        if (a && this.constraints !== !1) {
          const l = a.get();
          i[s] = kO({ min: l, max: l }, this.constraints[s]);
        }
      });
      const { transformTemplate: o } = this.visualElement.getProps();
      (this.visualElement.current.style.transform = o ? o({}, "") : "none"),
        r.root && r.root.updateScroll(),
        r.updateLayout(),
        (this.constraints = !1),
        this.resolveConstraints(),
        on((s) => {
          if (!oa(s, t, null)) return;
          const a = this.getAxisMotionValue(s),
            { min: l, max: u } = this.constraints[s];
          a.set(Te(l, u, i[s]));
        }),
        this.visualElement.render();
    }
    addListeners() {
      if (!this.visualElement.current) return;
      MO.set(this.visualElement, this);
      const t = this.visualElement.current,
        n = zo(t, "pointerdown", (u) => {
          const { drag: c, dragListener: d = !0 } = this.getProps(),
            f = u.target,
            h = f !== t && g2(f);
          c && d && !h && this.start(u);
        });
      let r;
      const i = () => {
          const { dragConstraints: u } = this.getProps();
          ri(u) &&
            u.current &&
            ((this.constraints = this.resolveRefConstraints()),
            r ||
              (r = OO(t, u.current, () =>
                this.scalePositionWithinConstraints()
              )));
        },
        { projection: o } = this.visualElement,
        s = o.addEventListener("measure", i);
      o && !o.layout && (o.root && o.root.updateScroll(), o.updateLayout()),
        ae.read(i);
      const a = hs(window, "resize", () =>
          this.scalePositionWithinConstraints()
        ),
        l = o.addEventListener(
          "didUpdate",
          ({ delta: u, hasLayoutChanged: c }) => {
            this.isDragging &&
              c &&
              (on((d) => {
                const f = this.getAxisMotionValue(d);
                f &&
                  ((this.originPoint[d] += u[d].translate),
                  f.set(f.get() + u[d].translate));
              }),
              this.visualElement.render());
          }
        );
      return () => {
        a(), n(), s(), l && l(), r && r();
      };
    }
    getProps() {
      const t = this.visualElement.getProps(),
        {
          drag: n = !1,
          dragDirectionLock: r = !1,
          dragPropagation: i = !1,
          dragConstraints: o = !1,
          dragElastic: s = Md,
          dragMomentum: a = !0,
        } = t;
      return {
        ...t,
        drag: n,
        dragDirectionLock: r,
        dragPropagation: i,
        dragConstraints: o,
        dragElastic: s,
        dragMomentum: a,
      };
    }
  }
  function Wg(e) {
    let t = !0;
    return () => {
      if (t) {
        t = !1;
        return;
      }
      e();
    };
  }
  function OO(e, t, n) {
    const r = Cd(e, Wg(n)),
      i = Cd(t, Wg(n));
    return () => {
      r(), i();
    };
  }
  function oa(e, t, n) {
    return (t === !0 || t === e) && (n === null || n === e);
  }
  function LO(e, t = 10) {
    let n = null;
    return Math.abs(e.y) > t ? (n = "y") : Math.abs(e.x) > t && (n = "x"), n;
  }
  class DO extends Tr {
    constructor(t) {
      super(t),
        (this.removeGroupControls = ht),
        (this.removeListeners = ht),
        (this.controls = new NO(t));
    }
    mount() {
      const { dragControls: t } = this.node.getProps();
      t && (this.removeGroupControls = t.subscribe(this.controls)),
        (this.removeListeners = this.controls.addListeners() || ht);
    }
    update() {
      const { dragControls: t } = this.node.getProps(),
        { dragControls: n } = this.node.prevProps || {};
      t !== n &&
        (this.removeGroupControls(),
        t && (this.removeGroupControls = t.subscribe(this.controls)));
    }
    unmount() {
      this.removeGroupControls(),
        this.removeListeners(),
        this.controls.isDragging || this.controls.endPanSession();
    }
  }
  const Qu = (e) => (t, n) => {
    e && ae.update(() => e(t, n), !1, !0);
  };
  class IO extends Tr {
    constructor() {
      super(...arguments), (this.removePointerDownListener = ht);
    }
    onPointerDown(t) {
      this.session = new Z1(t, this.createPanHandlers(), {
        transformPagePoint: this.node.getTransformPagePoint(),
        contextWindow: q1(this.node),
      });
    }
    createPanHandlers() {
      const {
        onPanSessionStart: t,
        onPanStart: n,
        onPan: r,
        onPanEnd: i,
      } = this.node.getProps();
      return {
        onSessionStart: Qu(t),
        onStart: Qu(n),
        onMove: Qu(r),
        onEnd: (o, s) => {
          delete this.session, i && ae.postRender(() => i(o, s));
        },
      };
    }
    mount() {
      this.removePointerDownListener = zo(
        this.node.current,
        "pointerdown",
        (t) => this.onPointerDown(t)
      );
    }
    update() {
      this.session && this.session.updateHandlers(this.createPanHandlers());
    }
    unmount() {
      this.removePointerDownListener(), this.session && this.session.end();
    }
  }
  let Gu = !1;
  class jO extends x.Component {
    componentDidMount() {
      const {
          visualElement: t,
          layoutGroup: n,
          switchLayoutGroup: r,
          layoutId: i,
        } = this.props,
        { projection: o } = t;
      o &&
        (n.group && n.group.add(o),
        r && r.register && i && r.register(o),
        Gu && o.root.didUpdate(),
        o.addEventListener("animationComplete", () => {
          this.safeToRemove();
        }),
        o.setOptions({
          ...o.options,
          layoutDependency: this.props.layoutDependency,
          onExitComplete: () => this.safeToRemove(),
        })),
        (Ra.hasEverUpdated = !0);
    }
    getSnapshotBeforeUpdate(t) {
      const {
          layoutDependency: n,
          visualElement: r,
          drag: i,
          isPresent: o,
        } = this.props,
        { projection: s } = r;
      return (
        s &&
          ((s.isPresent = o),
          t.layoutDependency !== n &&
            s.setOptions({ ...s.options, layoutDependency: n }),
          (Gu = !0),
          i || t.layoutDependency !== n || n === void 0 || t.isPresent !== o
            ? s.willUpdate()
            : this.safeToRemove(),
          t.isPresent !== o &&
            (o
              ? s.promote()
              : s.relegate() ||
                ae.postRender(() => {
                  const a = s.getStack();
                  (!a || !a.members.length) && this.safeToRemove();
                }))),
        null
      );
    }
    componentDidUpdate() {
      const { projection: t } = this.props.visualElement;
      t &&
        (t.root.didUpdate(),
        xh.postRender(() => {
          !t.currentAnimation && t.isLead() && this.safeToRemove();
        }));
    }
    componentWillUnmount() {
      const {
          visualElement: t,
          layoutGroup: n,
          switchLayoutGroup: r,
        } = this.props,
        { projection: i } = t;
      (Gu = !0),
        i &&
          (i.scheduleCheckAfterUnmount(),
          n && n.group && n.group.remove(i),
          r && r.deregister && r.deregister(i));
    }
    safeToRemove() {
      const { safeToRemove: t } = this.props;
      t && t();
    }
    render() {
      return null;
    }
  }
  function eS(e) {
    const [t, n] = UN(),
      r = x.useContext(gx);
    return b.jsx(jO, {
      ...e,
      layoutGroup: r,
      switchLayoutGroup: x.useContext(G1),
      isPresent: t,
      safeToRemove: n,
    });
  }
  const FO = {
    pan: { Feature: IO },
    drag: { Feature: DO, ProjectionNode: $1, MeasureLayout: eS },
  };
  function Hg(e, t, n) {
    const { props: r } = e;
    e.animationState &&
      r.whileHover &&
      e.animationState.setActive("whileHover", n === "Start");
    const i = "onHover" + n,
      o = r[i];
    o && ae.postRender(() => o(t, Rs(t)));
  }
  class VO extends Tr {
    mount() {
      const { current: t } = this.node;
      t &&
        (this.unmount = f2(
          t,
          (n, r) => (Hg(this.node, r, "Start"), (i) => Hg(this.node, i, "End"))
        ));
    }
    unmount() {}
  }
  class _O extends Tr {
    constructor() {
      super(...arguments), (this.isActive = !1);
    }
    onFocus() {
      let t = !1;
      try {
        t = this.node.current.matches(":focus-visible");
      } catch {
        t = !0;
      }
      !t ||
        !this.node.animationState ||
        (this.node.animationState.setActive("whileFocus", !0),
        (this.isActive = !0));
    }
    onBlur() {
      !this.isActive ||
        !this.node.animationState ||
        (this.node.animationState.setActive("whileFocus", !1),
        (this.isActive = !1));
    }
    mount() {
      this.unmount = Cs(
        hs(this.node.current, "focus", () => this.onFocus()),
        hs(this.node.current, "blur", () => this.onBlur())
      );
    }
    unmount() {}
  }
  function Kg(e, t, n) {
    const { props: r } = e;
    if (e.current instanceof HTMLButtonElement && e.current.disabled) return;
    e.animationState &&
      r.whileTap &&
      e.animationState.setActive("whileTap", n === "Start");
    const i = "onTap" + (n === "End" ? "" : n),
      o = r[i];
    o && ae.postRender(() => o(t, Rs(t)));
  }
  class BO extends Tr {
    mount() {
      const { current: t } = this.node;
      if (!t) return;
      const { globalTapTarget: n, propagate: r } = this.node.props;
      this.unmount = v2(
        t,
        (i, o) => (
          Kg(this.node, o, "Start"),
          (s, { success: a }) => Kg(this.node, s, a ? "End" : "Cancel")
        ),
        {
          useGlobalTarget: n,
          stopPropagation: (r == null ? void 0 : r.tap) === !1,
        }
      );
    }
    unmount() {}
  }
  const Nd = new WeakMap(),
    Xu = new WeakMap(),
    zO = (e) => {
      const t = Nd.get(e.target);
      t && t(e);
    },
    $O = (e) => {
      e.forEach(zO);
    };
  function UO({ root: e, ...t }) {
    const n = e || document;
    Xu.has(n) || Xu.set(n, {});
    const r = Xu.get(n),
      i = JSON.stringify(t);
    return (
      r[i] || (r[i] = new IntersectionObserver($O, { root: e, ...t })), r[i]
    );
  }
  function WO(e, t, n) {
    const r = UO(t);
    return (
      Nd.set(e, n),
      r.observe(e),
      () => {
        Nd.delete(e), r.unobserve(e);
      }
    );
  }
  const HO = { some: 0, all: 1 };
  class KO extends Tr {
    constructor() {
      super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1);
    }
    startObserver() {
      this.unmount();
      const { viewport: t = {} } = this.node.getProps(),
        { root: n, margin: r, amount: i = "some", once: o } = t,
        s = {
          root: n ? n.current : void 0,
          rootMargin: r,
          threshold: typeof i == "number" ? i : HO[i],
        },
        a = (l) => {
          const { isIntersecting: u } = l;
          if (
            this.isInView === u ||
            ((this.isInView = u), o && !u && this.hasEnteredView)
          )
            return;
          u && (this.hasEnteredView = !0),
            this.node.animationState &&
              this.node.animationState.setActive("whileInView", u);
          const { onViewportEnter: c, onViewportLeave: d } =
              this.node.getProps(),
            f = u ? c : d;
          f && f(l);
        };
      return WO(this.node.current, s, a);
    }
    mount() {
      this.startObserver();
    }
    update() {
      if (typeof IntersectionObserver > "u") return;
      const { props: t, prevProps: n } = this.node;
      ["amount", "margin", "root"].some(YO(t, n)) && this.startObserver();
    }
    unmount() {}
  }
  function YO({ viewport: e = {} }, { viewport: t = {} } = {}) {
    return (n) => e[n] !== t[n];
  }
  const QO = {
      inView: { Feature: KO },
      tap: { Feature: BO },
      focus: { Feature: _O },
      hover: { Feature: VO },
    },
    GO = { layout: { ProjectionNode: $1, MeasureLayout: eS } },
    XO = { ...wO, ...QO, ...FO, ...GO },
    Se = pO(XO, mO),
    qO = 50,
    Yg = () => ({
      current: 0,
      offset: [],
      progress: 0,
      scrollLength: 0,
      targetOffset: 0,
      targetLength: 0,
      containerLength: 0,
      velocity: 0,
    }),
    ZO = () => ({ time: 0, x: Yg(), y: Yg() }),
    JO = {
      x: { length: "Width", position: "Left" },
      y: { length: "Height", position: "Top" },
    };
  function Qg(e, t, n, r) {
    const i = n[t],
      { length: o, position: s } = JO[t],
      a = i.current,
      l = n.time;
    (i.current = e[`scroll${s}`]),
      (i.scrollLength = e[`scroll${o}`] - e[`client${o}`]),
      (i.offset.length = 0),
      (i.offset[0] = 0),
      (i.offset[1] = i.scrollLength),
      (i.progress = Gi(0, i.scrollLength, i.current));
    const u = r - l;
    i.velocity = u > qO ? 0 : nh(i.current - a, u);
  }
  function eL(e, t, n) {
    Qg(e, "x", t, n), Qg(e, "y", t, n), (t.time = n);
  }
  function tL(e, t) {
    const n = { x: 0, y: 0 };
    let r = e;
    for (; r && r !== t; )
      if (d1(r))
        (n.x += r.offsetLeft), (n.y += r.offsetTop), (r = r.offsetParent);
      else if (r.tagName === "svg") {
        const i = r.getBoundingClientRect();
        r = r.parentElement;
        const o = r.getBoundingClientRect();
        (n.x += i.left - o.left), (n.y += i.top - o.top);
      } else if (r instanceof SVGGraphicsElement) {
        const { x: i, y: o } = r.getBBox();
        (n.x += i), (n.y += o);
        let s = null,
          a = r.parentNode;
        for (; !s; ) a.tagName === "svg" && (s = a), (a = r.parentNode);
        r = s;
      } else break;
    return n;
  }
  const Od = { start: 0, center: 0.5, end: 1 };
  function Gg(e, t, n = 0) {
    let r = 0;
    if ((e in Od && (e = Od[e]), typeof e == "string")) {
      const i = parseFloat(e);
      e.endsWith("px")
        ? (r = i)
        : e.endsWith("%")
        ? (e = i / 100)
        : e.endsWith("vw")
        ? (r = (i / 100) * document.documentElement.clientWidth)
        : e.endsWith("vh")
        ? (r = (i / 100) * document.documentElement.clientHeight)
        : (e = i);
    }
    return typeof e == "number" && (r = t * e), n + r;
  }
  const nL = [0, 0];
  function rL(e, t, n, r) {
    let i = Array.isArray(e) ? e : nL,
      o = 0,
      s = 0;
    return (
      typeof e == "number"
        ? (i = [e, e])
        : typeof e == "string" &&
          ((e = e.trim()),
          e.includes(" ") ? (i = e.split(" ")) : (i = [e, Od[e] ? e : "0"])),
      (o = Gg(i[0], n, r)),
      (s = Gg(i[1], t)),
      o - s
    );
  }
  const iL = {
      Enter: [
        [0, 1],
        [1, 1],
      ],
      Exit: [
        [0, 0],
        [1, 0],
      ],
      Any: [
        [1, 0],
        [0, 1],
      ],
      All: [
        [0, 0],
        [1, 1],
      ],
    },
    oL = { x: 0, y: 0 };
  function sL(e) {
    return "getBBox" in e && e.tagName !== "svg"
      ? e.getBBox()
      : { width: e.clientWidth, height: e.clientHeight };
  }
  function aL(e, t, n) {
    const { offset: r = iL.All } = n,
      { target: i = e, axis: o = "y" } = n,
      s = o === "y" ? "height" : "width",
      a = i !== e ? tL(i, e) : oL,
      l = i === e ? { width: e.scrollWidth, height: e.scrollHeight } : sL(i),
      u = { width: e.clientWidth, height: e.clientHeight };
    t[o].offset.length = 0;
    let c = !t[o].interpolate;
    const d = r.length;
    for (let f = 0; f < d; f++) {
      const h = rL(r[f], u[s], l[s], a[o]);
      !c && h !== t[o].interpolatorOffsets[f] && (c = !0), (t[o].offset[f] = h);
    }
    c &&
      ((t[o].interpolate = ch(t[o].offset, Ux(r), { clamp: !1 })),
      (t[o].interpolatorOffsets = [...t[o].offset])),
      (t[o].progress = tn(0, 1, t[o].interpolate(t[o].current)));
  }
  function lL(e, t = e, n) {
    if (((n.x.targetOffset = 0), (n.y.targetOffset = 0), t !== e)) {
      let r = t;
      for (; r && r !== e; )
        (n.x.targetOffset += r.offsetLeft),
          (n.y.targetOffset += r.offsetTop),
          (r = r.offsetParent);
    }
    (n.x.targetLength = t === e ? t.scrollWidth : t.clientWidth),
      (n.y.targetLength = t === e ? t.scrollHeight : t.clientHeight),
      (n.x.containerLength = e.clientWidth),
      (n.y.containerLength = e.clientHeight);
  }
  function uL(e, t, n, r = {}) {
    return {
      measure: (i) => {
        lL(e, r.target, n), eL(e, n, i), (r.offset || r.target) && aL(e, n, r);
      },
      notify: () => t(n),
    };
  }
  const ni = new WeakMap(),
    Xg = new WeakMap(),
    qu = new WeakMap(),
    qg = new WeakMap(),
    sa = new WeakMap(),
    Zg = (e) => (e === document.scrollingElement ? window : e);
  function tS(
    e,
    {
      container: t = document.scrollingElement,
      trackContentSize: n = !1,
      ...r
    } = {}
  ) {
    if (!t) return ht;
    let i = qu.get(t);
    i || ((i = new Set()), qu.set(t, i));
    const o = ZO(),
      s = uL(t, e, o, r);
    if ((i.add(s), !ni.has(t))) {
      const l = () => {
          for (const f of i) f.measure(Ie.timestamp);
          ae.preUpdate(u);
        },
        u = () => {
          for (const f of i) f.notify();
        },
        c = () => ae.read(l);
      ni.set(t, c);
      const d = Zg(t);
      window.addEventListener("resize", c, { passive: !0 }),
        t !== document.documentElement && Xg.set(t, Cd(t, c)),
        d.addEventListener("scroll", c, { passive: !0 }),
        c();
    }
    if (n && !sa.has(t)) {
      const l = ni.get(t),
        u = { width: t.scrollWidth, height: t.scrollHeight };
      qg.set(t, u);
      const c = () => {
          const f = t.scrollWidth,
            h = t.scrollHeight;
          (u.width !== f || u.height !== h) &&
            (l(), (u.width = f), (u.height = h));
        },
        d = ae.read(c, !0);
      sa.set(t, d);
    }
    const a = ni.get(t);
    return (
      ae.read(a, !1, !0),
      () => {
        var d;
        Lt(a);
        const l = qu.get(t);
        if (!l || (l.delete(s), l.size)) return;
        const u = ni.get(t);
        ni.delete(t),
          u &&
            (Zg(t).removeEventListener("scroll", u),
            (d = Xg.get(t)) == null || d(),
            window.removeEventListener("resize", u));
        const c = sa.get(t);
        c && (Lt(c), sa.delete(t)), qg.delete(t);
      }
    );
  }
  const Jg = new Map();
  function cL(e) {
    const t = { value: 0 },
      n = tS((r) => {
        t.value = r[e.axis].progress * 100;
      }, e);
    return { currentTime: t, cancel: n };
  }
  function nS({ source: e, container: t, ...n }) {
    const { axis: r } = n;
    e && (t = e);
    const i = Jg.get(t) ?? new Map();
    Jg.set(t, i);
    const o = n.target ?? "self",
      s = i.get(o) ?? {},
      a = r + (n.offset ?? []).join(",");
    return (
      s[a] ||
        (s[a] =
          !n.target && Yx()
            ? new ScrollTimeline({ source: t, axis: r })
            : cL({ container: t, ...n })),
      s[a]
    );
  }
  function dL(e, t) {
    const n = nS(t);
    return e.attachTimeline({
      timeline: t.target ? void 0 : n,
      observe: (r) => (
        r.pause(),
        g1((i) => {
          r.time = r.iterationDuration * i;
        }, n)
      ),
    });
  }
  function fL(e) {
    return e.length === 2;
  }
  function hL(e, t) {
    return fL(e)
      ? tS((n) => {
          e(n[t.axis].progress, n);
        }, t)
      : g1(e, nS(t));
  }
  function pL(
    e,
    { axis: t = "y", container: n = document.scrollingElement, ...r } = {}
  ) {
    if (!n) return ht;
    const i = { axis: t, container: n, ...r };
    return typeof e == "function" ? hL(e, i) : dL(e, i);
  }
  const mL = () => ({
      scrollX: Yt(0),
      scrollY: Yt(0),
      scrollXProgress: Yt(0),
      scrollYProgress: Yt(0),
    }),
    aa = (e) => (e ? !e.current : !1);
  function gL({ container: e, target: t, ...n } = {}) {
    const r = Qi(mL),
      i = x.useRef(null),
      o = x.useRef(!1),
      s = x.useCallback(
        () => (
          (i.current = pL(
            (a, { x: l, y: u }) => {
              r.scrollX.set(l.current),
                r.scrollXProgress.set(l.progress),
                r.scrollY.set(u.current),
                r.scrollYProgress.set(u.progress);
            },
            {
              ...n,
              container: (e == null ? void 0 : e.current) || void 0,
              target: (t == null ? void 0 : t.current) || void 0,
            }
          )),
          () => {
            var a;
            (a = i.current) == null || a.call(i);
          }
        ),
        [e, t, JSON.stringify(n.offset)]
      );
    return (
      Xf(() => {
        if (((o.current = !1), aa(e) || aa(t))) {
          o.current = !0;
          return;
        } else return s();
      }, [s]),
      x.useEffect(() => {
        if (o.current)
          return (
            yr(
              !aa(e),
              "Container ref is defined but not hydrated",
              "use-scroll-ref"
            ),
            yr(
              !aa(t),
              "Target ref is defined but not hydrated",
              "use-scroll-ref"
            ),
            s()
          );
      }, [s]),
      r
    );
  }
  function yL(e) {
    const t = Qi(() => Yt(e)),
      { isStatic: n } = x.useContext(kh);
    if (n) {
      const [, r] = x.useState(e);
      x.useEffect(() => t.on("change", r), []);
    }
    return t;
  }
  function rS(e, t) {
    const n = yL(t()),
      r = () => n.set(t());
    return (
      r(),
      Xf(() => {
        const i = () => ae.preRender(r, !1, !0),
          o = e.map((s) => s.on("change", i));
        return () => {
          o.forEach((s) => s()), Lt(r);
        };
      }),
      n
    );
  }
  function vL(e) {
    (_o.current = []), e();
    const t = rS(_o.current, e);
    return (_o.current = void 0), t;
  }
  function iS(e, t, n, r) {
    if (typeof e == "function") return vL(e);
    if (n !== void 0 && !Array.isArray(n) && typeof t != "function")
      return wL(e, t, n, r);
    const s = typeof t == "function" ? t : R2(t, n, r);
    return Array.isArray(e) ? ey(e, s) : ey([e], ([a]) => s(a));
  }
  function ey(e, t) {
    const n = Qi(() => []);
    return rS(e, () => {
      n.length = 0;
      const r = e.length;
      for (let i = 0; i < r; i++) n[i] = e[i].get();
      return t(n);
    });
  }
  function wL(e, t, n, r) {
    const i = Qi(() => Object.keys(n)),
      o = Qi(() => ({}));
    for (const s of i) o[s] = iS(e, t, n[s], r);
    return o;
  }
  var As = {};
  (function e(t, n, r, i) {
    var o = !!(
        t.Worker &&
        t.Blob &&
        t.Promise &&
        t.OffscreenCanvas &&
        t.OffscreenCanvasRenderingContext2D &&
        t.HTMLCanvasElement &&
        t.HTMLCanvasElement.prototype.transferControlToOffscreen &&
        t.URL &&
        t.URL.createObjectURL
      ),
      s = typeof Path2D == "function" && typeof DOMMatrix == "function",
      a = (function () {
        if (!t.OffscreenCanvas) return !1;
        try {
          var E = new OffscreenCanvas(1, 1),
            T = E.getContext("2d");
          T.fillRect(0, 0, 1, 1);
          var O = E.transferToImageBitmap();
          T.createPattern(O, "no-repeat");
        } catch {
          return !1;
        }
        return !0;
      })();
    function l() {}
    function u(E) {
      var T = n.exports.Promise,
        O = T !== void 0 ? T : t.Promise;
      return typeof O == "function" ? new O(E) : (E(l, l), null);
    }
    var c = (function (E, T) {
        return {
          transform: function (O) {
            if (E) return O;
            if (T.has(O)) return T.get(O);
            var F = new OffscreenCanvas(O.width, O.height),
              B = F.getContext("2d");
            return B.drawImage(O, 0, 0), T.set(O, F), F;
          },
          clear: function () {
            T.clear();
          },
        };
      })(a, new Map()),
      d = (function () {
        var E = Math.floor(16.666666666666668),
          T,
          O,
          F = {},
          B = 0;
        return (
          typeof requestAnimationFrame == "function" &&
          typeof cancelAnimationFrame == "function"
            ? ((T = function (H) {
                var Y = Math.random();
                return (
                  (F[Y] = requestAnimationFrame(function _(X) {
                    B === X || B + E - 1 < X
                      ? ((B = X), delete F[Y], H())
                      : (F[Y] = requestAnimationFrame(_));
                  })),
                  Y
                );
              }),
              (O = function (H) {
                F[H] && cancelAnimationFrame(F[H]);
              }))
            : ((T = function (H) {
                return setTimeout(H, E);
              }),
              (O = function (H) {
                return clearTimeout(H);
              })),
          { frame: T, cancel: O }
        );
      })(),
      f = (function () {
        var E,
          T,
          O = {};
        function F(B) {
          function H(Y, _) {
            B.postMessage({ options: Y || {}, callback: _ });
          }
          (B.init = function (_) {
            var X = _.transferControlToOffscreen();
            B.postMessage({ canvas: X }, [X]);
          }),
            (B.fire = function (_, X, re) {
              if (T) return H(_, null), T;
              var le = Math.random().toString(36).slice(2);
              return (
                (T = u(function (ie) {
                  function ue(fe) {
                    fe.data.callback === le &&
                      (delete O[le],
                      B.removeEventListener("message", ue),
                      (T = null),
                      c.clear(),
                      re(),
                      ie());
                  }
                  B.addEventListener("message", ue),
                    H(_, le),
                    (O[le] = ue.bind(null, { data: { callback: le } }));
                })),
                T
              );
            }),
            (B.reset = function () {
              B.postMessage({ reset: !0 });
              for (var _ in O) O[_](), delete O[_];
            });
        }
        return function () {
          if (E) return E;
          if (!r && o) {
            var B = [
              "var CONFETTI, SIZE = {}, module = {};",
              "(" + e.toString() + ")(this, module, true, SIZE);",
              "onmessage = function(msg) {",
              "  if (msg.data.options) {",
              "    CONFETTI(msg.data.options).then(function () {",
              "      if (msg.data.callback) {",
              "        postMessage({ callback: msg.data.callback });",
              "      }",
              "    });",
              "  } else if (msg.data.reset) {",
              "    CONFETTI && CONFETTI.reset();",
              "  } else if (msg.data.resize) {",
              "    SIZE.width = msg.data.resize.width;",
              "    SIZE.height = msg.data.resize.height;",
              "  } else if (msg.data.canvas) {",
              "    SIZE.width = msg.data.canvas.width;",
              "    SIZE.height = msg.data.canvas.height;",
              "    CONFETTI = module.exports.create(msg.data.canvas);",
              "  }",
              "}",
            ].join(`
`);
            try {
              E = new Worker(URL.createObjectURL(new Blob([B])));
            } catch (H) {
              return (
                typeof console < "u" &&
                  typeof console.warn == "function" &&
                  console.warn("🎊 Could not load worker", H),
                null
              );
            }
            F(E);
          }
          return E;
        };
      })(),
      h = {
        particleCount: 50,
        angle: 90,
        spread: 45,
        startVelocity: 45,
        decay: 0.9,
        gravity: 1,
        drift: 0,
        ticks: 200,
        x: 0.5,
        y: 0.5,
        shapes: ["square", "circle"],
        zIndex: 100,
        colors: [
          "#26ccff",
          "#a25afd",
          "#ff5e7e",
          "#88ff5a",
          "#fcff42",
          "#ffa62d",
          "#ff36ff",
        ],
        disableForReducedMotion: !1,
        scalar: 1,
      };
    function w(E, T) {
      return T ? T(E) : E;
    }
    function g(E) {
      return E != null;
    }
    function v(E, T, O) {
      return w(E && g(E[T]) ? E[T] : h[T], O);
    }
    function p(E) {
      return E < 0 ? 0 : Math.floor(E);
    }
    function m(E, T) {
      return Math.floor(Math.random() * (T - E)) + E;
    }
    function y(E) {
      return parseInt(E, 16);
    }
    function S(E) {
      return E.map(C);
    }
    function C(E) {
      var T = String(E).replace(/[^0-9a-f]/gi, "");
      return (
        T.length < 6 && (T = T[0] + T[0] + T[1] + T[1] + T[2] + T[2]),
        {
          r: y(T.substring(0, 2)),
          g: y(T.substring(2, 4)),
          b: y(T.substring(4, 6)),
        }
      );
    }
    function P(E) {
      var T = v(E, "origin", Object);
      return (T.x = v(T, "x", Number)), (T.y = v(T, "y", Number)), T;
    }
    function k(E) {
      (E.width = document.documentElement.clientWidth),
        (E.height = document.documentElement.clientHeight);
    }
    function R(E) {
      var T = E.getBoundingClientRect();
      (E.width = T.width), (E.height = T.height);
    }
    function D(E) {
      var T = document.createElement("canvas");
      return (
        (T.style.position = "fixed"),
        (T.style.top = "0px"),
        (T.style.left = "0px"),
        (T.style.pointerEvents = "none"),
        (T.style.zIndex = E),
        T
      );
    }
    function L(E, T, O, F, B, H, Y, _, X) {
      E.save(),
        E.translate(T, O),
        E.rotate(H),
        E.scale(F, B),
        E.arc(0, 0, 1, Y, _, X),
        E.restore();
    }
    function K(E) {
      var T = E.angle * (Math.PI / 180),
        O = E.spread * (Math.PI / 180);
      return {
        x: E.x,
        y: E.y,
        wobble: Math.random() * 10,
        wobbleSpeed: Math.min(0.11, Math.random() * 0.1 + 0.05),
        velocity: E.startVelocity * 0.5 + Math.random() * E.startVelocity,
        angle2D: -T + (0.5 * O - Math.random() * O),
        tiltAngle: (Math.random() * (0.75 - 0.25) + 0.25) * Math.PI,
        color: E.color,
        shape: E.shape,
        tick: 0,
        totalTicks: E.ticks,
        decay: E.decay,
        drift: E.drift,
        random: Math.random() + 2,
        tiltSin: 0,
        tiltCos: 0,
        wobbleX: 0,
        wobbleY: 0,
        gravity: E.gravity * 3,
        ovalScalar: 0.6,
        scalar: E.scalar,
        flat: E.flat,
      };
    }
    function z(E, T) {
      (T.x += Math.cos(T.angle2D) * T.velocity + T.drift),
        (T.y += Math.sin(T.angle2D) * T.velocity + T.gravity),
        (T.velocity *= T.decay),
        T.flat
          ? ((T.wobble = 0),
            (T.wobbleX = T.x + 10 * T.scalar),
            (T.wobbleY = T.y + 10 * T.scalar),
            (T.tiltSin = 0),
            (T.tiltCos = 0),
            (T.random = 1))
          : ((T.wobble += T.wobbleSpeed),
            (T.wobbleX = T.x + 10 * T.scalar * Math.cos(T.wobble)),
            (T.wobbleY = T.y + 10 * T.scalar * Math.sin(T.wobble)),
            (T.tiltAngle += 0.1),
            (T.tiltSin = Math.sin(T.tiltAngle)),
            (T.tiltCos = Math.cos(T.tiltAngle)),
            (T.random = Math.random() + 2));
      var O = T.tick++ / T.totalTicks,
        F = T.x + T.random * T.tiltCos,
        B = T.y + T.random * T.tiltSin,
        H = T.wobbleX + T.random * T.tiltCos,
        Y = T.wobbleY + T.random * T.tiltSin;
      if (
        ((E.fillStyle =
          "rgba(" +
          T.color.r +
          ", " +
          T.color.g +
          ", " +
          T.color.b +
          ", " +
          (1 - O) +
          ")"),
        E.beginPath(),
        s &&
          T.shape.type === "path" &&
          typeof T.shape.path == "string" &&
          Array.isArray(T.shape.matrix))
      )
        E.fill(
          W(
            T.shape.path,
            T.shape.matrix,
            T.x,
            T.y,
            Math.abs(H - F) * 0.1,
            Math.abs(Y - B) * 0.1,
            (Math.PI / 10) * T.wobble
          )
        );
      else if (T.shape.type === "bitmap") {
        var _ = (Math.PI / 10) * T.wobble,
          X = Math.abs(H - F) * 0.1,
          re = Math.abs(Y - B) * 0.1,
          le = T.shape.bitmap.width * T.scalar,
          ie = T.shape.bitmap.height * T.scalar,
          ue = new DOMMatrix([
            Math.cos(_) * X,
            Math.sin(_) * X,
            -Math.sin(_) * re,
            Math.cos(_) * re,
            T.x,
            T.y,
          ]);
        ue.multiplySelf(new DOMMatrix(T.shape.matrix));
        var fe = E.createPattern(c.transform(T.shape.bitmap), "no-repeat");
        fe.setTransform(ue),
          (E.globalAlpha = 1 - O),
          (E.fillStyle = fe),
          E.fillRect(T.x - le / 2, T.y - ie / 2, le, ie),
          (E.globalAlpha = 1);
      } else if (T.shape === "circle")
        E.ellipse
          ? E.ellipse(
              T.x,
              T.y,
              Math.abs(H - F) * T.ovalScalar,
              Math.abs(Y - B) * T.ovalScalar,
              (Math.PI / 10) * T.wobble,
              0,
              2 * Math.PI
            )
          : L(
              E,
              T.x,
              T.y,
              Math.abs(H - F) * T.ovalScalar,
              Math.abs(Y - B) * T.ovalScalar,
              (Math.PI / 10) * T.wobble,
              0,
              2 * Math.PI
            );
      else if (T.shape === "star")
        for (
          var te = (Math.PI / 2) * 3,
            De = 4 * T.scalar,
            ze = 8 * T.scalar,
            Ge = T.x,
            Xe = T.y,
            st = 5,
            gt = Math.PI / st;
          st--;

        )
          (Ge = T.x + Math.cos(te) * ze),
            (Xe = T.y + Math.sin(te) * ze),
            E.lineTo(Ge, Xe),
            (te += gt),
            (Ge = T.x + Math.cos(te) * De),
            (Xe = T.y + Math.sin(te) * De),
            E.lineTo(Ge, Xe),
            (te += gt);
      else
        E.moveTo(Math.floor(T.x), Math.floor(T.y)),
          E.lineTo(Math.floor(T.wobbleX), Math.floor(B)),
          E.lineTo(Math.floor(H), Math.floor(Y)),
          E.lineTo(Math.floor(F), Math.floor(T.wobbleY));
      return E.closePath(), E.fill(), T.tick < T.totalTicks;
    }
    function J(E, T, O, F, B) {
      var H = T.slice(),
        Y = E.getContext("2d"),
        _,
        X,
        re = u(function (le) {
          function ie() {
            (_ = X = null),
              Y.clearRect(0, 0, F.width, F.height),
              c.clear(),
              B(),
              le();
          }
          function ue() {
            r &&
              !(F.width === i.width && F.height === i.height) &&
              ((F.width = E.width = i.width), (F.height = E.height = i.height)),
              !F.width &&
                !F.height &&
                (O(E), (F.width = E.width), (F.height = E.height)),
              Y.clearRect(0, 0, F.width, F.height),
              (H = H.filter(function (fe) {
                return z(Y, fe);
              })),
              H.length ? (_ = d.frame(ue)) : ie();
          }
          (_ = d.frame(ue)), (X = ie);
        });
      return {
        addFettis: function (le) {
          return (H = H.concat(le)), re;
        },
        canvas: E,
        promise: re,
        reset: function () {
          _ && d.cancel(_), X && X();
        },
      };
    }
    function V(E, T) {
      var O = !E,
        F = !!v(T || {}, "resize"),
        B = !1,
        H = v(T, "disableForReducedMotion", Boolean),
        Y = o && !!v(T || {}, "useWorker"),
        _ = Y ? f() : null,
        X = O ? k : R,
        re = E && _ ? !!E.__confetti_initialized : !1,
        le =
          typeof matchMedia == "function" &&
          matchMedia("(prefers-reduced-motion)").matches,
        ie;
      function ue(te, De, ze) {
        for (
          var Ge = v(te, "particleCount", p),
            Xe = v(te, "angle", Number),
            st = v(te, "spread", Number),
            gt = v(te, "startVelocity", Number),
            br = v(te, "decay", Number),
            Ms = v(te, "gravity", Number),
            yn = v(te, "drift", Number),
            Ns = v(te, "colors", S),
            ql = v(te, "ticks", Number),
            qe = v(te, "shapes"),
            Dn = v(te, "scalar"),
            Zl = !!v(te, "flat"),
            Os = P(te),
            Er = Ge,
            so = [],
            Ls = E.width * Os.x,
            ao = E.height * Os.y;
          Er--;

        )
          so.push(
            K({
              x: Ls,
              y: ao,
              angle: Xe,
              spread: st,
              startVelocity: gt,
              color: Ns[Er % Ns.length],
              shape: qe[m(0, qe.length)],
              ticks: ql,
              decay: br,
              gravity: Ms,
              drift: yn,
              scalar: Dn,
              flat: Zl,
            })
          );
        return ie ? ie.addFettis(so) : ((ie = J(E, so, X, De, ze)), ie.promise);
      }
      function fe(te) {
        var De = H || v(te, "disableForReducedMotion", Boolean),
          ze = v(te, "zIndex", Number);
        if (De && le)
          return u(function (gt) {
            gt();
          });
        O && ie
          ? (E = ie.canvas)
          : O && !E && ((E = D(ze)), document.body.appendChild(E)),
          F && !re && X(E);
        var Ge = { width: E.width, height: E.height };
        _ && !re && _.init(E), (re = !0), _ && (E.__confetti_initialized = !0);
        function Xe() {
          if (_) {
            var gt = {
              getBoundingClientRect: function () {
                if (!O) return E.getBoundingClientRect();
              },
            };
            X(gt),
              _.postMessage({ resize: { width: gt.width, height: gt.height } });
            return;
          }
          Ge.width = Ge.height = null;
        }
        function st() {
          (ie = null),
            F && ((B = !1), t.removeEventListener("resize", Xe)),
            O &&
              E &&
              (document.body.contains(E) && document.body.removeChild(E),
              (E = null),
              (re = !1));
        }
        return (
          F && !B && ((B = !0), t.addEventListener("resize", Xe, !1)),
          _ ? _.fire(te, Ge, st) : ue(te, Ge, st)
        );
      }
      return (
        (fe.reset = function () {
          _ && _.reset(), ie && ie.reset();
        }),
        fe
      );
    }
    var G;
    function Q() {
      return G || (G = V(null, { useWorker: !0, resize: !0 })), G;
    }
    function W(E, T, O, F, B, H, Y) {
      var _ = new Path2D(E),
        X = new Path2D();
      X.addPath(_, new DOMMatrix(T));
      var re = new Path2D();
      return (
        re.addPath(
          X,
          new DOMMatrix([
            Math.cos(Y) * B,
            Math.sin(Y) * B,
            -Math.sin(Y) * H,
            Math.cos(Y) * H,
            O,
            F,
          ])
        ),
        re
      );
    }
    function A(E) {
      if (!s)
        throw new Error("path confetti are not supported in this browser");
      var T, O;
      typeof E == "string" ? (T = E) : ((T = E.path), (O = E.matrix));
      var F = new Path2D(T),
        B = document.createElement("canvas"),
        H = B.getContext("2d");
      if (!O) {
        for (
          var Y = 1e3, _ = Y, X = Y, re = 0, le = 0, ie, ue, fe = 0;
          fe < Y;
          fe += 2
        )
          for (var te = 0; te < Y; te += 2)
            H.isPointInPath(F, fe, te, "nonzero") &&
              ((_ = Math.min(_, fe)),
              (X = Math.min(X, te)),
              (re = Math.max(re, fe)),
              (le = Math.max(le, te)));
        (ie = re - _), (ue = le - X);
        var De = 10,
          ze = Math.min(De / ie, De / ue);
        O = [
          ze,
          0,
          0,
          ze,
          -Math.round(ie / 2 + _) * ze,
          -Math.round(ue / 2 + X) * ze,
        ];
      }
      return { type: "path", path: T, matrix: O };
    }
    function N(E) {
      var T,
        O = 1,
        F = "#000000",
        B =
          '"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';
      typeof E == "string"
        ? (T = E)
        : ((T = E.text),
          (O = "scalar" in E ? E.scalar : O),
          (B = "fontFamily" in E ? E.fontFamily : B),
          (F = "color" in E ? E.color : F));
      var H = 10 * O,
        Y = "" + H + "px " + B,
        _ = new OffscreenCanvas(H, H),
        X = _.getContext("2d");
      X.font = Y;
      var re = X.measureText(T),
        le = Math.ceil(re.actualBoundingBoxRight + re.actualBoundingBoxLeft),
        ie = Math.ceil(
          re.actualBoundingBoxAscent + re.actualBoundingBoxDescent
        ),
        ue = 2,
        fe = re.actualBoundingBoxLeft + ue,
        te = re.actualBoundingBoxAscent + ue;
      (le += ue + ue),
        (ie += ue + ue),
        (_ = new OffscreenCanvas(le, ie)),
        (X = _.getContext("2d")),
        (X.font = Y),
        (X.fillStyle = F),
        X.fillText(T, fe, te);
      var De = 1 / O;
      return {
        type: "bitmap",
        bitmap: _.transferToImageBitmap(),
        matrix: [De, 0, 0, De, (-le * De) / 2, (-ie * De) / 2],
      };
    }
    (n.exports = function () {
      return Q().apply(this, arguments);
    }),
      (n.exports.reset = function () {
        Q().reset();
      }),
      (n.exports.create = V),
      (n.exports.shapeFromPath = A),
      (n.exports.shapeFromText = N);
  })(
    (function () {
      return typeof window < "u"
        ? window
        : typeof self < "u"
        ? self
        : this || {};
    })(),
    As,
    !1
  );
  const Aa = As.exports;
  As.exports.create;
  const xL = "/assets/transparent_helmet_silver-yM3tbUuo.webp",
    SL = () => {
      const e = {
        spread: 360,
        ticks: 100,
        gravity: 0.8,
        decay: 0.94,
        startVelocity: 30,
        colors: ["#C60C30", "#B0B7BC", "#FFFFFF", "#002244"],
      };
      Aa({ ...e, particleCount: 60, origin: { x: 0.3, y: 0.6 } }),
        Aa({ ...e, particleCount: 60, origin: { x: 0.7, y: 0.6 } }),
        setTimeout(() => {
          Aa({ ...e, particleCount: 40, origin: { x: 0.5, y: 0.4 } });
        }, 150);
    },
    ty = "0xcomingsoon",
    TL = () => {
      const [e, t] = x.useState(!1),
        n = () => {
          navigator.clipboard.writeText(ty),
            t(!0),
            setTimeout(() => t(!1), 2e3);
        };
      return b.jsxs("section", {
        className:
          "relative flex min-h-screen items-center overflow-hidden bg-surface-light",
        children: [
          b.jsx(Se.img, {
            src: xL,
            alt: "",
            "aria-hidden": "true",
            className:
              "absolute left-1/2 top-[10%] hidden w-[650px] -translate-x-1/2 opacity-15 lg:block",
            animate: { y: [0, -20, 0] },
            transition: { duration: 6, repeat: 1 / 0, ease: "easeInOut" },
          }),
          b.jsx("div", {
            className: "container relative z-10 mx-auto px-4 py-32 md:px-8",
            children: b.jsxs("div", {
              className:
                "flex flex-col-reverse items-center gap-10 lg:flex-row lg:items-center lg:gap-16",
              children: [
                b.jsxs("div", {
                  className: "text-center lg:text-left",
                  children: [
                    b.jsxs(Se.h1, {
                      initial: { opacity: 0, x: -80 },
                      animate: { opacity: 1, x: 0 },
                      transition: { duration: 0.6, delay: 0.2 },
                      className:
                        "font-display uppercase leading-[0.95] tracking-tight text-navy md:text-7xl lg:text-9xl text-8xl",
                      children: [
                        "SUPERBOWL",
                        b.jsx("br", {}),
                        b.jsx("span", {
                          className: "text-crimson",
                          children: "WINNERS",
                        }),
                      ],
                    }),
                    b.jsxs(Se.p, {
                      initial: { opacity: 0, x: -60 },
                      animate: { opacity: 1, x: 0 },
                      transition: { duration: 0.6, delay: 0.4 },
                      className:
                        "mt-6 max-w-xl text-lg font-medium text-navy/70 md:text-xl",
                      children: [
                        "PATRIOTS will be the winner of Super Bowl LIX.",
                        b.jsx("br", { className: "hidden sm:block" }),
                        "2026 is our year. $PATRIOTS is the ticker.",
                      ],
                    }),
                    b.jsxs(Se.div, {
                      initial: { opacity: 0, x: -40 },
                      animate: { opacity: 1, x: 0 },
                      transition: { duration: 0.6, delay: 0.6 },
                      className:
                        "mt-10 flex flex-col items-center gap-4 sm:flex-row lg:items-start",
                      children: [
                        b.jsx("a", {
                          href: "https://app.uniswap.org/swap?inputCurrency=NATIVE&outputCurrency=0xcomingsoon",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          onClick: SL,
                          className:
                            "gleam rounded-xl bg-crimson px-8 py-4 text-lg font-bold uppercase tracking-widest text-primary-foreground shadow-lg shadow-crimson/30 transition-all hover:scale-105 hover:shadow-xl hover:shadow-crimson/40",
                          children: "Buy $PATRIOTS",
                        }),
                      ],
                    }),
                    b.jsxs(Se.div, {
                      initial: { opacity: 0 },
                      animate: { opacity: 1 },
                      transition: { duration: 0.6, delay: 0.8 },
                      className:
                        "mt-4 flex flex-col items-center gap-1 lg:items-start",
                      children: [
                        b.jsx("span", {
                          className:
                            "font-mono text-xs font-semibold uppercase tracking-widest text-navy/40",
                          children: "Contract Address",
                        }),
                        b.jsxs("button", {
                          onClick: n,
                          className:
                            "group flex items-center gap-2 rounded-lg border border-silver/50 bg-navy/5 px-4 py-2 font-mono text-xs text-navy/60 transition-all hover:border-crimson/40 hover:bg-crimson/5",
                          children: [
                            b.jsx("span", {
                              className: "max-w-[200px] truncate sm:max-w-none",
                              children: ty,
                            }),
                            b.jsx("span", {
                              className:
                                "text-crimson/70 group-hover:text-crimson",
                              children: e ? "✓ Copied!" : "Copy",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                b.jsx(Se.div, {
                  initial: { opacity: 0, scale: 0.8 },
                  animate: { opacity: 1, scale: 1 },
                  transition: { duration: 0.8, ease: "easeOut" },
                  className:
                    "gleam flex-shrink-0 lg:ml-auto lg:-mr-8 rounded-xl",
                  children: b.jsx("img", {
                    src: mx,
                    alt: "Patriots LX Official Logo",
                    className:
                      "h-64 w-64 object-contain md:h-80 md:w-80 lg:h-[600px] lg:w-[600px]",
                  }),
                }),
              ],
            }),
          }),
          b.jsx("div", {
            className: "absolute bottom-0 left-0 right-0 h-2 bg-navy",
          }),
        ],
      });
    },
    bL = "/assets/3d_patriot_logo_bottom-CBtBvWM3.webp",
    EL = () =>
      b.jsx("section", {
        id: "about",
        className: "relative bg-surface-silver py-28 md:py-36",
        children: b.jsx("div", {
          className: "container mx-auto px-4 md:px-8",
          children: b.jsxs("div", {
            className:
              "mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-20",
            children: [
              b.jsxs(Se.div, {
                initial: { opacity: 0, x: -80 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: !0, margin: "-100px" },
                transition: { duration: 0.6, ease: "easeOut" },
                children: [
                  b.jsx("p", {
                    className:
                      "mb-3 font-mono text-sm font-semibold uppercase tracking-[0.3em] text-crimson",
                    children: "The Locker Room",
                  }),
                  b.jsxs("h2", {
                    className:
                      "font-display text-4xl uppercase leading-[0.95] tracking-tight text-navy md:text-6xl",
                    children: [
                      "You Don't Watch",
                      b.jsx("br", {}),
                      "Dynasties.",
                      b.jsx("br", {}),
                      b.jsx("span", {
                        className: "text-crimson",
                        children: "You Build Them.",
                      }),
                    ],
                  }),
                  b.jsx("p", {
                    className:
                      "mt-6 max-w-lg text-lg font-medium leading-relaxed text-navy/70",
                    children:
                      "$PATRIOTS is your ticket to the winning side of Super Bowl LIX. This is not another fading memecoin. This is a movement -- built by winners, for winners. When the confetti drops in February 2026, you will already be on the field.",
                  }),
                  b.jsx("p", {
                    className:
                      "mt-4 max-w-lg text-lg font-medium leading-relaxed text-navy/70",
                    children:
                      "The dynasty does not rebuild. It reloads. Get in the huddle.",
                  }),
                ],
              }),
              b.jsx(Se.div, {
                initial: { opacity: 0, x: 80 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: !0, margin: "-100px" },
                transition: { duration: 0.6, ease: "easeOut", delay: 0.15 },
                className: "flex items-center justify-center",
                children: b.jsx("img", {
                  src: bL,
                  alt: "Patriots 3D Logo",
                  className: "w-full max-w-md object-contain",
                }),
              }),
            ],
          }),
        }),
      });
  function CL(e, t) {
    const n = e.icons,
      r = e.aliases || Object.create(null),
      i = Object.create(null);
    function o(s) {
      if (n[s]) return (i[s] = []);
      if (!(s in i)) {
        i[s] = null;
        const a = r[s] && r[s].parent,
          l = a && o(a);
        l && (i[s] = [a].concat(l));
      }
      return i[s];
    }
    return Object.keys(n).concat(Object.keys(r)).forEach(o), i;
  }
  const oS = Object.freeze({ left: 0, top: 0, width: 16, height: 16 }),
    gl = Object.freeze({ rotate: 0, vFlip: !1, hFlip: !1 }),
    Mh = Object.freeze({ ...oS, ...gl }),
    Ld = Object.freeze({ ...Mh, body: "", hidden: !1 });
  function PL(e, t) {
    const n = {};
    !e.hFlip != !t.hFlip && (n.hFlip = !0),
      !e.vFlip != !t.vFlip && (n.vFlip = !0);
    const r = ((e.rotate || 0) + (t.rotate || 0)) % 4;
    return r && (n.rotate = r), n;
  }
  function ny(e, t) {
    const n = PL(e, t);
    for (const r in Ld)
      r in gl
        ? r in e && !(r in n) && (n[r] = gl[r])
        : r in t
        ? (n[r] = t[r])
        : r in e && (n[r] = e[r]);
    return n;
  }
  function kL(e, t, n) {
    const r = e.icons,
      i = e.aliases || Object.create(null);
    let o = {};
    function s(a) {
      o = ny(r[a] || i[a], o);
    }
    return s(t), n.forEach(s), ny(e, o);
  }
  function sS(e, t) {
    const n = [];
    if (typeof e != "object" || typeof e.icons != "object") return n;
    e.not_found instanceof Array &&
      e.not_found.forEach((i) => {
        t(i, null), n.push(i);
      });
    const r = CL(e);
    for (const i in r) {
      const o = r[i];
      o && (t(i, kL(e, i, o)), n.push(i));
    }
    return n;
  }
  const RL = { provider: "", aliases: {}, not_found: {}, ...oS };
  function Zu(e, t) {
    for (const n in t) if (n in e && typeof e[n] != typeof t[n]) return !1;
    return !0;
  }
  function aS(e) {
    if (typeof e != "object" || e === null) return null;
    const t = e;
    if (
      typeof t.prefix != "string" ||
      !e.icons ||
      typeof e.icons != "object" ||
      !Zu(e, RL)
    )
      return null;
    const n = t.icons;
    for (const i in n) {
      const o = n[i];
      if (!i || typeof o.body != "string" || !Zu(o, Ld)) return null;
    }
    const r = t.aliases || Object.create(null);
    for (const i in r) {
      const o = r[i],
        s = o.parent;
      if (!i || typeof s != "string" || (!n[s] && !r[s]) || !Zu(o, Ld))
        return null;
    }
    return t;
  }
  const ry = Object.create(null);
  function AL(e, t) {
    return {
      provider: e,
      prefix: t,
      icons: Object.create(null),
      missing: new Set(),
    };
  }
  function Xi(e, t) {
    const n = ry[e] || (ry[e] = Object.create(null));
    return n[t] || (n[t] = AL(e, t));
  }
  function lS(e, t) {
    return aS(t)
      ? sS(t, (n, r) => {
          r ? (e.icons[n] = r) : e.missing.add(n);
        })
      : [];
  }
  function ML(e, t, n) {
    try {
      if (typeof n.body == "string") return (e.icons[t] = { ...n }), !0;
    } catch {}
    return !1;
  }
  const uS = /^[a-z0-9]+(-[a-z0-9]+)*$/,
    Xl = (e, t, n, r = "") => {
      const i = e.split(":");
      if (e.slice(0, 1) === "@") {
        if (i.length < 2 || i.length > 3) return null;
        r = i.shift().slice(1);
      }
      if (i.length > 3 || !i.length) return null;
      if (i.length > 1) {
        const a = i.pop(),
          l = i.pop(),
          u = { provider: i.length > 0 ? i[0] : r, prefix: l, name: a };
        return t && !Ma(u) ? null : u;
      }
      const o = i[0],
        s = o.split("-");
      if (s.length > 1) {
        const a = { provider: r, prefix: s.shift(), name: s.join("-") };
        return t && !Ma(a) ? null : a;
      }
      if (n && r === "") {
        const a = { provider: r, prefix: "", name: o };
        return t && !Ma(a, n) ? null : a;
      }
      return null;
    },
    Ma = (e, t) =>
      e ? !!(((t && e.prefix === "") || e.prefix) && e.name) : !1;
  let ps = !1;
  function cS(e) {
    return typeof e == "boolean" && (ps = e), ps;
  }
  function iy(e) {
    const t = typeof e == "string" ? Xl(e, !0, ps) : e;
    if (t) {
      const n = Xi(t.provider, t.prefix),
        r = t.name;
      return n.icons[r] || (n.missing.has(r) ? null : void 0);
    }
  }
  function NL(e, t) {
    const n = Xl(e, !0, ps);
    if (!n) return !1;
    const r = Xi(n.provider, n.prefix);
    return t ? ML(r, n.name, t) : (r.missing.add(n.name), !0);
  }
  function OL(e, t) {
    if (typeof e != "object") return !1;
    if (
      (typeof t != "string" && (t = e.provider || ""), ps && !t && !e.prefix)
    ) {
      let i = !1;
      return (
        aS(e) &&
          ((e.prefix = ""),
          sS(e, (o, s) => {
            NL(o, s) && (i = !0);
          })),
        i
      );
    }
    const n = e.prefix;
    if (!Ma({ prefix: n, name: "a" })) return !1;
    const r = Xi(t, n);
    return !!lS(r, e);
  }
  const dS = Object.freeze({ width: null, height: null }),
    fS = Object.freeze({ ...dS, ...gl }),
    LL = /(-?[0-9.]*[0-9]+[0-9.]*)/g,
    DL = /^-?[0-9.]*[0-9]+[0-9.]*$/g;
  function oy(e, t, n) {
    if (t === 1) return e;
    if (((n = n || 100), typeof e == "number")) return Math.ceil(e * t * n) / n;
    if (typeof e != "string") return e;
    const r = e.split(LL);
    if (r === null || !r.length) return e;
    const i = [];
    let o = r.shift(),
      s = DL.test(o);
    for (;;) {
      if (s) {
        const a = parseFloat(o);
        isNaN(a) ? i.push(o) : i.push(Math.ceil(a * t * n) / n);
      } else i.push(o);
      if (((o = r.shift()), o === void 0)) return i.join("");
      s = !s;
    }
  }
  function IL(e, t = "defs") {
    let n = "";
    const r = e.indexOf("<" + t);
    for (; r >= 0; ) {
      const i = e.indexOf(">", r),
        o = e.indexOf("</" + t);
      if (i === -1 || o === -1) break;
      const s = e.indexOf(">", o);
      if (s === -1) break;
      (n += e.slice(i + 1, o).trim()),
        (e = e.slice(0, r).trim() + e.slice(s + 1));
    }
    return { defs: n, content: e };
  }
  function jL(e, t) {
    return e ? "<defs>" + e + "</defs>" + t : t;
  }
  function FL(e, t, n) {
    const r = IL(e);
    return jL(r.defs, t + r.content + n);
  }
  const VL = (e) => e === "unset" || e === "undefined" || e === "none";
  function _L(e, t) {
    const n = { ...Mh, ...e },
      r = { ...fS, ...t },
      i = { left: n.left, top: n.top, width: n.width, height: n.height };
    let o = n.body;
    [n, r].forEach((g) => {
      const v = [],
        p = g.hFlip,
        m = g.vFlip;
      let y = g.rotate;
      p
        ? m
          ? (y += 2)
          : (v.push(
              "translate(" +
                (i.width + i.left).toString() +
                " " +
                (0 - i.top).toString() +
                ")"
            ),
            v.push("scale(-1 1)"),
            (i.top = i.left = 0))
        : m &&
          (v.push(
            "translate(" +
              (0 - i.left).toString() +
              " " +
              (i.height + i.top).toString() +
              ")"
          ),
          v.push("scale(1 -1)"),
          (i.top = i.left = 0));
      let S;
      switch ((y < 0 && (y -= Math.floor(y / 4) * 4), (y = y % 4), y)) {
        case 1:
          (S = i.height / 2 + i.top),
            v.unshift("rotate(90 " + S.toString() + " " + S.toString() + ")");
          break;
        case 2:
          v.unshift(
            "rotate(180 " +
              (i.width / 2 + i.left).toString() +
              " " +
              (i.height / 2 + i.top).toString() +
              ")"
          );
          break;
        case 3:
          (S = i.width / 2 + i.left),
            v.unshift("rotate(-90 " + S.toString() + " " + S.toString() + ")");
          break;
      }
      y % 2 === 1 &&
        (i.left !== i.top && ((S = i.left), (i.left = i.top), (i.top = S)),
        i.width !== i.height &&
          ((S = i.width), (i.width = i.height), (i.height = S))),
        v.length && (o = FL(o, '<g transform="' + v.join(" ") + '">', "</g>"));
    });
    const s = r.width,
      a = r.height,
      l = i.width,
      u = i.height;
    let c, d;
    s === null
      ? ((d = a === null ? "1em" : a === "auto" ? u : a), (c = oy(d, l / u)))
      : ((c = s === "auto" ? l : s),
        (d = a === null ? oy(c, u / l) : a === "auto" ? u : a));
    const f = {},
      h = (g, v) => {
        VL(v) || (f[g] = v.toString());
      };
    h("width", c), h("height", d);
    const w = [i.left, i.top, l, u];
    return (f.viewBox = w.join(" ")), { attributes: f, viewBox: w, body: o };
  }
  const BL = /\sid="(\S+)"/g,
    zL =
      "IconifyId" +
      Date.now().toString(16) +
      ((Math.random() * 16777216) | 0).toString(16);
  let $L = 0;
  function UL(e, t = zL) {
    const n = [];
    let r;
    for (; (r = BL.exec(e)); ) n.push(r[1]);
    if (!n.length) return e;
    const i = "suffix" + ((Math.random() * 16777216) | Date.now()).toString(16);
    return (
      n.forEach((o) => {
        const s = typeof t == "function" ? t(o) : t + ($L++).toString(),
          a = o.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        e = e.replace(
          new RegExp('([#;"])(' + a + ')([")]|\\.[a-z])', "g"),
          "$1" + s + i + "$3"
        );
      }),
      (e = e.replace(new RegExp(i, "g"), "")),
      e
    );
  }
  const Dd = Object.create(null);
  function WL(e, t) {
    Dd[e] = t;
  }
  function Id(e) {
    return Dd[e] || Dd[""];
  }
  function Nh(e) {
    let t;
    if (typeof e.resources == "string") t = [e.resources];
    else if (((t = e.resources), !(t instanceof Array) || !t.length))
      return null;
    return {
      resources: t,
      path: e.path || "/",
      maxURL: e.maxURL || 500,
      rotate: e.rotate || 750,
      timeout: e.timeout || 5e3,
      random: e.random === !0,
      index: e.index || 0,
      dataAfterTimeout: e.dataAfterTimeout !== !1,
    };
  }
  const Oh = Object.create(null),
    xo = ["https://api.simplesvg.com", "https://api.unisvg.com"],
    Na = [];
  for (; xo.length > 0; )
    xo.length === 1 || Math.random() > 0.5
      ? Na.push(xo.shift())
      : Na.push(xo.pop());
  Oh[""] = Nh({ resources: ["https://api.iconify.design"].concat(Na) });
  function HL(e, t) {
    const n = Nh(t);
    return n === null ? !1 : ((Oh[e] = n), !0);
  }
  function Lh(e) {
    return Oh[e];
  }
  const KL = () => {
    let e;
    try {
      if (((e = fetch), typeof e == "function")) return e;
    } catch {}
  };
  let sy = KL();
  function YL(e, t) {
    const n = Lh(e);
    if (!n) return 0;
    let r;
    if (!n.maxURL) r = 0;
    else {
      let i = 0;
      n.resources.forEach((s) => {
        i = Math.max(i, s.length);
      });
      const o = t + ".json?icons=";
      r = n.maxURL - i - n.path.length - o.length;
    }
    return r;
  }
  function QL(e) {
    return e === 404;
  }
  const GL = (e, t, n) => {
    const r = [],
      i = YL(e, t),
      o = "icons";
    let s = { type: o, provider: e, prefix: t, icons: [] },
      a = 0;
    return (
      n.forEach((l, u) => {
        (a += l.length + 1),
          a >= i &&
            u > 0 &&
            (r.push(s),
            (s = { type: o, provider: e, prefix: t, icons: [] }),
            (a = l.length)),
          s.icons.push(l);
      }),
      r.push(s),
      r
    );
  };
  function XL(e) {
    if (typeof e == "string") {
      const t = Lh(e);
      if (t) return t.path;
    }
    return "/";
  }
  const qL = (e, t, n) => {
      if (!sy) {
        n("abort", 424);
        return;
      }
      let r = XL(t.provider);
      switch (t.type) {
        case "icons": {
          const o = t.prefix,
            a = t.icons.join(","),
            l = new URLSearchParams({ icons: a });
          r += o + ".json?" + l.toString();
          break;
        }
        case "custom": {
          const o = t.uri;
          r += o.slice(0, 1) === "/" ? o.slice(1) : o;
          break;
        }
        default:
          n("abort", 400);
          return;
      }
      let i = 503;
      sy(e + r)
        .then((o) => {
          const s = o.status;
          if (s !== 200) {
            setTimeout(() => {
              n(QL(s) ? "abort" : "next", s);
            });
            return;
          }
          return (i = 501), o.json();
        })
        .then((o) => {
          if (typeof o != "object" || o === null) {
            setTimeout(() => {
              o === 404 ? n("abort", o) : n("next", i);
            });
            return;
          }
          setTimeout(() => {
            n("success", o);
          });
        })
        .catch(() => {
          n("next", i);
        });
    },
    ZL = { prepare: GL, send: qL };
  function hS(e, t) {
    e.forEach((n) => {
      const r = n.loaderCallbacks;
      r && (n.loaderCallbacks = r.filter((i) => i.id !== t));
    });
  }
  function JL(e) {
    e.pendingCallbacksFlag ||
      ((e.pendingCallbacksFlag = !0),
      setTimeout(() => {
        e.pendingCallbacksFlag = !1;
        const t = e.loaderCallbacks ? e.loaderCallbacks.slice(0) : [];
        if (!t.length) return;
        let n = !1;
        const r = e.provider,
          i = e.prefix;
        t.forEach((o) => {
          const s = o.icons,
            a = s.pending.length;
          (s.pending = s.pending.filter((l) => {
            if (l.prefix !== i) return !0;
            const u = l.name;
            if (e.icons[u]) s.loaded.push({ provider: r, prefix: i, name: u });
            else if (e.missing.has(u))
              s.missing.push({ provider: r, prefix: i, name: u });
            else return (n = !0), !0;
            return !1;
          })),
            s.pending.length !== a &&
              (n || hS([e], o.id),
              o.callback(
                s.loaded.slice(0),
                s.missing.slice(0),
                s.pending.slice(0),
                o.abort
              ));
        });
      }));
  }
  let eD = 0;
  function tD(e, t, n) {
    const r = eD++,
      i = hS.bind(null, n, r);
    if (!t.pending.length) return i;
    const o = { id: r, icons: t, callback: e, abort: i };
    return (
      n.forEach((s) => {
        (s.loaderCallbacks || (s.loaderCallbacks = [])).push(o);
      }),
      i
    );
  }
  function nD(e) {
    const t = { loaded: [], missing: [], pending: [] },
      n = Object.create(null);
    e.sort((i, o) =>
      i.provider !== o.provider
        ? i.provider.localeCompare(o.provider)
        : i.prefix !== o.prefix
        ? i.prefix.localeCompare(o.prefix)
        : i.name.localeCompare(o.name)
    );
    let r = { provider: "", prefix: "", name: "" };
    return (
      e.forEach((i) => {
        if (
          r.name === i.name &&
          r.prefix === i.prefix &&
          r.provider === i.provider
        )
          return;
        r = i;
        const o = i.provider,
          s = i.prefix,
          a = i.name,
          l = n[o] || (n[o] = Object.create(null)),
          u = l[s] || (l[s] = Xi(o, s));
        let c;
        a in u.icons
          ? (c = t.loaded)
          : s === "" || u.missing.has(a)
          ? (c = t.missing)
          : (c = t.pending);
        const d = { provider: o, prefix: s, name: a };
        c.push(d);
      }),
      t
    );
  }
  function rD(e, t = !0, n = !1) {
    const r = [];
    return (
      e.forEach((i) => {
        const o = typeof i == "string" ? Xl(i, t, n) : i;
        o && r.push(o);
      }),
      r
    );
  }
  const iD = {
    resources: [],
    index: 0,
    timeout: 2e3,
    rotate: 750,
    random: !1,
    dataAfterTimeout: !1,
  };
  function oD(e, t, n, r) {
    const i = e.resources.length,
      o = e.random ? Math.floor(Math.random() * i) : e.index;
    let s;
    if (e.random) {
      let P = e.resources.slice(0);
      for (s = []; P.length > 1; ) {
        const k = Math.floor(Math.random() * P.length);
        s.push(P[k]), (P = P.slice(0, k).concat(P.slice(k + 1)));
      }
      s = s.concat(P);
    } else s = e.resources.slice(o).concat(e.resources.slice(0, o));
    const a = Date.now();
    let l = "pending",
      u = 0,
      c,
      d = null,
      f = [],
      h = [];
    typeof r == "function" && h.push(r);
    function w() {
      d && (clearTimeout(d), (d = null));
    }
    function g() {
      l === "pending" && (l = "aborted"),
        w(),
        f.forEach((P) => {
          P.status === "pending" && (P.status = "aborted");
        }),
        (f = []);
    }
    function v(P, k) {
      k && (h = []), typeof P == "function" && h.push(P);
    }
    function p() {
      return {
        startTime: a,
        payload: t,
        status: l,
        queriesSent: u,
        queriesPending: f.length,
        subscribe: v,
        abort: g,
      };
    }
    function m() {
      (l = "failed"),
        h.forEach((P) => {
          P(void 0, c);
        });
    }
    function y() {
      f.forEach((P) => {
        P.status === "pending" && (P.status = "aborted");
      }),
        (f = []);
    }
    function S(P, k, R) {
      const D = k !== "success";
      switch (((f = f.filter((L) => L !== P)), l)) {
        case "pending":
          break;
        case "failed":
          if (D || !e.dataAfterTimeout) return;
          break;
        default:
          return;
      }
      if (k === "abort") {
        (c = R), m();
        return;
      }
      if (D) {
        (c = R), f.length || (s.length ? C() : m());
        return;
      }
      if ((w(), y(), !e.random)) {
        const L = e.resources.indexOf(P.resource);
        L !== -1 && L !== e.index && (e.index = L);
      }
      (l = "completed"),
        h.forEach((L) => {
          L(R);
        });
    }
    function C() {
      if (l !== "pending") return;
      w();
      const P = s.shift();
      if (P === void 0) {
        if (f.length) {
          d = setTimeout(() => {
            w(), l === "pending" && (y(), m());
          }, e.timeout);
          return;
        }
        m();
        return;
      }
      const k = {
        status: "pending",
        resource: P,
        callback: (R, D) => {
          S(k, R, D);
        },
      };
      f.push(k), u++, (d = setTimeout(C, e.rotate)), n(P, t, k.callback);
    }
    return setTimeout(C), p;
  }
  function pS(e) {
    const t = { ...iD, ...e };
    let n = [];
    function r() {
      n = n.filter((a) => a().status === "pending");
    }
    function i(a, l, u) {
      const c = oD(t, a, l, (d, f) => {
        r(), u && u(d, f);
      });
      return n.push(c), c;
    }
    function o(a) {
      return n.find((l) => a(l)) || null;
    }
    return {
      query: i,
      find: o,
      setIndex: (a) => {
        t.index = a;
      },
      getIndex: () => t.index,
      cleanup: r,
    };
  }
  function ay() {}
  const Ju = Object.create(null);
  function sD(e) {
    if (!Ju[e]) {
      const t = Lh(e);
      if (!t) return;
      const n = pS(t),
        r = { config: t, redundancy: n };
      Ju[e] = r;
    }
    return Ju[e];
  }
  function aD(e, t, n) {
    let r, i;
    if (typeof e == "string") {
      const o = Id(e);
      if (!o) return n(void 0, 424), ay;
      i = o.send;
      const s = sD(e);
      s && (r = s.redundancy);
    } else {
      const o = Nh(e);
      if (o) {
        r = pS(o);
        const s = e.resources ? e.resources[0] : "",
          a = Id(s);
        a && (i = a.send);
      }
    }
    return !r || !i ? (n(void 0, 424), ay) : r.query(t, i, n)().abort;
  }
  function ly() {}
  function lD(e) {
    e.iconsLoaderFlag ||
      ((e.iconsLoaderFlag = !0),
      setTimeout(() => {
        (e.iconsLoaderFlag = !1), JL(e);
      }));
  }
  function uD(e) {
    const t = [],
      n = [];
    return (
      e.forEach((r) => {
        (r.match(uS) ? t : n).push(r);
      }),
      { valid: t, invalid: n }
    );
  }
  function So(e, t, n) {
    function r() {
      const i = e.pendingIcons;
      t.forEach((o) => {
        i && i.delete(o), e.icons[o] || e.missing.add(o);
      });
    }
    if (n && typeof n == "object")
      try {
        if (!lS(e, n).length) {
          r();
          return;
        }
      } catch (i) {
        console.error(i);
      }
    r(), lD(e);
  }
  function uy(e, t) {
    e instanceof Promise
      ? e
          .then((n) => {
            t(n);
          })
          .catch(() => {
            t(null);
          })
      : t(e);
  }
  function cD(e, t) {
    e.iconsToLoad
      ? (e.iconsToLoad = e.iconsToLoad.concat(t).sort())
      : (e.iconsToLoad = t),
      e.iconsQueueFlag ||
        ((e.iconsQueueFlag = !0),
        setTimeout(() => {
          e.iconsQueueFlag = !1;
          const { provider: n, prefix: r } = e,
            i = e.iconsToLoad;
          if ((delete e.iconsToLoad, !i || !i.length)) return;
          const o = e.loadIcon;
          if (e.loadIcons && (i.length > 1 || !o)) {
            uy(e.loadIcons(i, r, n), (c) => {
              So(e, i, c);
            });
            return;
          }
          if (o) {
            i.forEach((c) => {
              const d = o(c, r, n);
              uy(d, (f) => {
                const h = f ? { prefix: r, icons: { [c]: f } } : null;
                So(e, [c], h);
              });
            });
            return;
          }
          const { valid: s, invalid: a } = uD(i);
          if ((a.length && So(e, a, null), !s.length)) return;
          const l = r.match(uS) ? Id(n) : null;
          if (!l) {
            So(e, s, null);
            return;
          }
          l.prepare(n, r, s).forEach((c) => {
            aD(n, c, (d) => {
              So(e, c.icons, d);
            });
          });
        }));
  }
  const dD = (e, t) => {
    const n = rD(e, !0, cS()),
      r = nD(n);
    if (!r.pending.length) {
      let l = !0;
      return (
        t &&
          setTimeout(() => {
            l && t(r.loaded, r.missing, r.pending, ly);
          }),
        () => {
          l = !1;
        }
      );
    }
    const i = Object.create(null),
      o = [];
    let s, a;
    return (
      r.pending.forEach((l) => {
        const { provider: u, prefix: c } = l;
        if (c === a && u === s) return;
        (s = u), (a = c), o.push(Xi(u, c));
        const d = i[u] || (i[u] = Object.create(null));
        d[c] || (d[c] = []);
      }),
      r.pending.forEach((l) => {
        const { provider: u, prefix: c, name: d } = l,
          f = Xi(u, c),
          h = f.pendingIcons || (f.pendingIcons = new Set());
        h.has(d) || (h.add(d), i[u][c].push(d));
      }),
      o.forEach((l) => {
        const u = i[l.provider][l.prefix];
        u.length && cD(l, u);
      }),
      t ? tD(t, r, o) : ly
    );
  };
  function fD(e, t) {
    const n = { ...e };
    for (const r in t) {
      const i = t[r],
        o = typeof i;
      r in dS
        ? (i === null || (i && (o === "string" || o === "number"))) &&
          (n[r] = i)
        : o === typeof n[r] && (n[r] = r === "rotate" ? i % 4 : i);
    }
    return n;
  }
  const hD = /[\s,]+/;
  function pD(e, t) {
    t.split(hD).forEach((n) => {
      switch (n.trim()) {
        case "horizontal":
          e.hFlip = !0;
          break;
        case "vertical":
          e.vFlip = !0;
          break;
      }
    });
  }
  function mD(e, t = 0) {
    const n = e.replace(/^-?[0-9.]*/, "");
    function r(i) {
      for (; i < 0; ) i += 4;
      return i % 4;
    }
    if (n === "") {
      const i = parseInt(e);
      return isNaN(i) ? 0 : r(i);
    } else if (n !== e) {
      let i = 0;
      switch (n) {
        case "%":
          i = 25;
          break;
        case "deg":
          i = 90;
      }
      if (i) {
        let o = parseFloat(e.slice(0, e.length - n.length));
        return isNaN(o) ? 0 : ((o = o / i), o % 1 === 0 ? r(o) : 0);
      }
    }
    return t;
  }
  function gD(e, t) {
    let n =
      e.indexOf("xlink:") === -1
        ? ""
        : ' xmlns:xlink="http://www.w3.org/1999/xlink"';
    for (const r in t) n += " " + r + '="' + t[r] + '"';
    return '<svg xmlns="http://www.w3.org/2000/svg"' + n + ">" + e + "</svg>";
  }
  function yD(e) {
    return e
      .replace(/"/g, "'")
      .replace(/%/g, "%25")
      .replace(/#/g, "%23")
      .replace(/</g, "%3C")
      .replace(/>/g, "%3E")
      .replace(/\s+/g, " ");
  }
  function vD(e) {
    return "data:image/svg+xml," + yD(e);
  }
  function wD(e) {
    return 'url("' + vD(e) + '")';
  }
  let $o;
  function xD() {
    try {
      $o = window.trustedTypes.createPolicy("iconify", {
        createHTML: (e) => e,
      });
    } catch {
      $o = null;
    }
  }
  function SD(e) {
    return $o === void 0 && xD(), $o ? $o.createHTML(e) : e;
  }
  const mS = { ...fS, inline: !1 },
    TD = {
      xmlns: "http://www.w3.org/2000/svg",
      xmlnsXlink: "http://www.w3.org/1999/xlink",
      "aria-hidden": !0,
      role: "img",
    },
    bD = { display: "inline-block" },
    jd = { backgroundColor: "currentColor" },
    gS = { backgroundColor: "transparent" },
    cy = { Image: "var(--svg)", Repeat: "no-repeat", Size: "100% 100%" },
    dy = { WebkitMask: jd, mask: jd, background: gS };
  for (const e in dy) {
    const t = dy[e];
    for (const n in cy) t[e + n] = cy[n];
  }
  const ED = { ...mS, inline: !0 };
  function fy(e) {
    return e + (e.match(/^[-0-9.]+$/) ? "px" : "");
  }
  const CD = (e, t, n) => {
    const r = t.inline ? ED : mS,
      i = fD(r, t),
      o = t.mode || "svg",
      s = {},
      a = t.style || {},
      l = { ...(o === "svg" ? TD : {}) };
    if (n) {
      const v = Xl(n, !1, !0);
      if (v) {
        const p = ["iconify"],
          m = ["provider", "prefix"];
        for (const y of m) v[y] && p.push("iconify--" + v[y]);
        l.className = p.join(" ");
      }
    }
    for (let v in t) {
      const p = t[v];
      if (p !== void 0)
        switch (v) {
          case "icon":
          case "style":
          case "children":
          case "onLoad":
          case "mode":
          case "ssr":
          case "fallback":
            break;
          case "_ref":
            l.ref = p;
            break;
          case "className":
            l[v] = (l[v] ? l[v] + " " : "") + p;
            break;
          case "inline":
          case "hFlip":
          case "vFlip":
            i[v] = p === !0 || p === "true" || p === 1;
            break;
          case "flip":
            typeof p == "string" && pD(i, p);
            break;
          case "color":
            s.color = p;
            break;
          case "rotate":
            typeof p == "string"
              ? (i[v] = mD(p))
              : typeof p == "number" && (i[v] = p);
            break;
          case "ariaHidden":
          case "aria-hidden":
            p !== !0 && p !== "true" && delete l["aria-hidden"];
            break;
          default:
            r[v] === void 0 && (l[v] = p);
        }
    }
    const u = _L(e, i),
      c = u.attributes;
    if ((i.inline && (s.verticalAlign = "-0.125em"), o === "svg")) {
      (l.style = { ...s, ...a }), Object.assign(l, c);
      let v = 0,
        p = t.id;
      return (
        typeof p == "string" && (p = p.replace(/-/g, "_")),
        (l.dangerouslySetInnerHTML = {
          __html: SD(UL(u.body, p ? () => p + "ID" + v++ : "iconifyReact")),
        }),
        x.createElement("svg", l)
      );
    }
    const { body: d, width: f, height: h } = e,
      w = o === "mask" || (o === "bg" ? !1 : d.indexOf("currentColor") !== -1),
      g = gD(d, { ...c, width: f + "", height: h + "" });
    return (
      (l.style = {
        ...s,
        "--svg": wD(g),
        width: fy(c.width),
        height: fy(c.height),
        ...bD,
        ...(w ? jd : gS),
        ...a,
      }),
      x.createElement("span", l)
    );
  };
  cS(!0);
  WL("", ZL);
  if (typeof document < "u" && typeof window < "u") {
    const e = window;
    if (e.IconifyPreload !== void 0) {
      const t = e.IconifyPreload,
        n = "Invalid IconifyPreload syntax.";
      typeof t == "object" &&
        t !== null &&
        (t instanceof Array ? t : [t]).forEach((r) => {
          try {
            (typeof r != "object" ||
              r === null ||
              r instanceof Array ||
              typeof r.icons != "object" ||
              typeof r.prefix != "string" ||
              !OL(r)) &&
              console.error(n);
          } catch {
            console.error(n);
          }
        });
    }
    if (e.IconifyProviders !== void 0) {
      const t = e.IconifyProviders;
      if (typeof t == "object" && t !== null)
        for (let n in t) {
          const r = "IconifyProviders[" + n + "] is invalid.";
          try {
            const i = t[n];
            if (typeof i != "object" || !i || i.resources === void 0) continue;
            HL(n, i) || console.error(r);
          } catch {
            console.error(r);
          }
        }
    }
  }
  function yS(e) {
    const [t, n] = x.useState(!!e.ssr),
      [r, i] = x.useState({});
    function o(h) {
      if (h) {
        const w = e.icon;
        if (typeof w == "object") return { name: "", data: w };
        const g = iy(w);
        if (g) return { name: w, data: g };
      }
      return { name: "" };
    }
    const [s, a] = x.useState(o(!!e.ssr));
    function l() {
      const h = r.callback;
      h && (h(), i({}));
    }
    function u(h) {
      if (JSON.stringify(s) !== JSON.stringify(h)) return l(), a(h), !0;
    }
    function c() {
      var h;
      const w = e.icon;
      if (typeof w == "object") {
        u({ name: "", data: w });
        return;
      }
      const g = iy(w);
      if (u({ name: w, data: g }))
        if (g === void 0) {
          const v = dD([w], c);
          i({ callback: v });
        } else g && ((h = e.onLoad) === null || h === void 0 || h.call(e, w));
    }
    x.useEffect(() => (n(!0), l), []),
      x.useEffect(() => {
        t && c();
      }, [e.icon, t]);
    const { name: d, data: f } = s;
    return f
      ? CD({ ...Mh, ...f }, e, d)
      : e.children
      ? e.children
      : e.fallback
      ? e.fallback
      : x.createElement("span", {});
  }
  const Dh = x.forwardRef((e, t) => yS({ ...e, _ref: t }));
  x.forwardRef((e, t) => yS({ inline: !0, ...e, _ref: t }));
  const PD = [
      {
        stat: "1B",
        label: "Total Supply",
        icon: null,
      },
      {
        stat: "0%",
        label: "Buy / Sell Tax",
        icon: null,
      },
      {
        stat: null,
        label: "Liquidity Burned",
        icon: "mdi:fire",
      },
    ],
    kD = () =>
      b.jsx("section", {
        id: "tokenomics",
        className: "relative bg-navy py-28 md:py-36",
        children: b.jsxs("div", {
          className: "container mx-auto px-4 md:px-8",
          children: [
            b.jsxs(Se.div, {
              initial: { opacity: 0, x: 80 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: !0, margin: "-100px" },
              transition: { duration: 0.6, ease: "easeOut" },
              className: "mb-16 text-center",
              children: [
                b.jsx("p", {
                  className:
                    "mb-3 font-mono text-sm font-semibold uppercase tracking-[0.3em] text-crimson",
                  children: "The Playbook",
                }),
                b.jsx("h2", {
                  className:
                    "font-display text-5xl uppercase tracking-tight text-foreground md:text-6xl",
                  children: "Tokenomics",
                }),
              ],
            }),
            b.jsx("div", {
              className: "mx-auto grid max-w-5xl gap-6 md:grid-cols-3",
              children: PD.map((e, t) =>
                b.jsxs(
                  Se.div,
                  {
                    initial: { opacity: 0, x: t % 2 === 0 ? -60 : 60 },
                    whileInView: { opacity: 1, x: 0 },
                    viewport: { once: !0, margin: "-50px" },
                    transition: {
                      duration: 0.5,
                      delay: t * 0.12,
                      ease: "easeOut",
                    },
                    className:
                      "glass-white group rounded-2xl p-8 text-center transition-all duration-300 hover:shadow-lg",
                    children: [
                      e.icon
                        ? b.jsx(Dh, {
                            icon: e.icon,
                            className:
                              "mx-auto h-12 w-12 text-crimson md:h-14 md:w-14",
                          })
                        : b.jsx("div", {
                            className:
                              "font-mono text-4xl font-bold text-navy md:text-5xl",
                            children: e.stat,
                          }),
                      b.jsx("div", {
                        className:
                          "mt-4 font-display text-xl uppercase tracking-wide text-crimson",
                        children: e.label,
                      }),
                      b.jsx("div", {
                        className: "mt-2 text-sm font-medium text-navy/60",
                        children: e.sublabel,
                      }),
                    ],
                  },
                  t
                )
              ),
            }),
          ],
        }),
      }),
    RD = [
      {
        number: "01",
        title: "KICKOFF",
        description:
          "Download a Ethereum wallet. Metamask or Rabby -- your call. This is your game-day gear.",
      },
      {
        number: "02",
        title: "FIRST DOWN",
        description:
          "Buy ETH on Uniswap. Transfer it to your wallet. You are moving the chains.",
      },
      {
        number: "03",
        title: "RED ZONE",
        description:
          "Navigate to Uniswap and search for $PATRIOTS. Do not stop now.",
      },
      {
        number: "04",
        title: "TOUCHDOWN",
        description:
          "Swap your ETH for $PATRIOTS. You are part of the dynasty now. Welcome to the winning side.",
      },
    ],
    AD = () =>
      b.jsx("section", {
        id: "howtobuy",
        className: "relative bg-surface-light py-28 md:py-36",
        children: b.jsxs("div", {
          className: "container mx-auto px-4 md:px-8",
          children: [
            b.jsxs(Se.div, {
              initial: { opacity: 0, x: -80 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: !0, margin: "-100px" },
              transition: { duration: 0.6, ease: "easeOut" },
              className: "mb-16 text-center",
              children: [
                b.jsx("p", {
                  className:
                    "mb-3 font-mono text-sm font-semibold uppercase tracking-[0.3em] text-crimson",
                  children: "The 4-Step Drive",
                }),
                b.jsx("h2", {
                  className:
                    "font-display text-5xl uppercase tracking-tight text-navy md:text-6xl",
                  children: "How to Buy",
                }),
              ],
            }),
            b.jsxs("div", {
              className: "mx-auto max-w-5xl",
              children: [
                b.jsx("div", {
                  className: "relative hidden md:block",
                  children: b.jsx("div", {
                    className:
                      "absolute left-[calc(12.5%)] right-[calc(12.5%)] top-10 h-0.5 bg-silver/40",
                  }),
                }),
                b.jsx("div", {
                  className: "grid gap-8 md:grid-cols-4 md:gap-6",
                  children: RD.map((e, t) =>
                    b.jsxs(
                      Se.div,
                      {
                        initial: { opacity: 0, x: 80 },
                        whileInView: { opacity: 1, x: 0 },
                        viewport: { once: !0, margin: "-50px" },
                        transition: {
                          duration: 0.5,
                          delay: t * 0.12,
                          ease: "easeOut",
                        },
                        className:
                          "relative flex flex-col items-center text-center",
                        children: [
                          b.jsx("div", {
                            className:
                              "relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-crimson shadow-lg shadow-crimson/20",
                            children: b.jsx("span", {
                              className:
                                "font-display text-3xl font-bold text-primary-foreground",
                              children: e.number,
                            }),
                          }),
                          b.jsx("h3", {
                            className:
                              "mt-5 font-display text-2xl uppercase tracking-wide text-navy",
                            children: e.title,
                          }),
                          b.jsx("p", {
                            className:
                              "mt-3 text-sm font-medium leading-relaxed text-navy/60",
                            children: e.description,
                          }),
                        ],
                      },
                      e.number
                    )
                  ),
                }),
              ],
            }),
          ],
        }),
      }),
    vS = "/assets/banner_back-DnBPTU2t.webp",
    MD = () =>
      b.jsxs("section", {
        className:
          "relative flex min-h-[60vh] items-center justify-center overflow-hidden",
        children: [
          b.jsx("div", {
            className: "absolute inset-0 bg-cover bg-center bg-no-repeat",
            style: {
              backgroundImage: `url(${vS})`,
              backgroundAttachment: "fixed",
            },
          }),
          b.jsx("div", {
            className: "absolute inset-0",
            style: {
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
              backgroundColor: "hsla(210, 100%, 13%, 0.55)",
            },
          }),
          b.jsx("div", {
            className: "gleam-crimson absolute inset-0 pointer-events-none",
          }),
          b.jsx(Se.div, {
            initial: { opacity: 0, scale: 0.9 },
            whileInView: { opacity: 1, scale: 1 },
            viewport: { once: !0, margin: "-100px" },
            transition: { duration: 0.6, ease: "easeOut" },
            className: "relative z-10 px-4 text-center",
            children: b.jsxs("h2", {
              className:
                "font-display text-6xl uppercase tracking-wide text-foreground md:text-8xl lg:text-9xl",
              style: {
                textShadow:
                  "0 4px 30px rgba(0,0,0,0.5), 0 2px 8px rgba(0,0,0,0.3)",
              },
              children: [
                "BUILT FOR ",
                b.jsx("span", { className: "text-crimson", children: "GLORY" }),
              ],
            }),
          }),
        ],
      }),
    ND = [
      {
        name: "X (Twitter)",
        icon: "ri:twitter-x-fill",
        href: "https://x.com/patriotslxeth",
      },
      {
        name: "Telegram",
        icon: "ri:telegram-fill",
        href: "https://t.me/patriotslxeth",
      },
    ],
    OD = () => {
      const e = x.useCallback((t) => {
        const n = t.currentTarget.getBoundingClientRect(),
          r = (n.left + n.width / 2) / window.innerWidth,
          i = (n.top + n.height / 2) / window.innerHeight;
        Aa({
          particleCount: 15,
          spread: 50,
          startVelocity: 20,
          gravity: 1.2,
          colors: ["#C60C30", "#B0B7BC", "#FFFFFF"],
          origin: { x: r, y: i },
          ticks: 60,
        });
      }, []);
      return b.jsx("section", {
        id: "community",
        className: "relative bg-navy py-28 md:py-36",
        children: b.jsxs("div", {
          className: "container mx-auto px-4 md:px-8",
          children: [
            b.jsxs(Se.div, {
              initial: { opacity: 0, x: -80 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: !0, margin: "-100px" },
              transition: { duration: 0.6, ease: "easeOut" },
              className: "mb-16 text-center",
              children: [
                b.jsx("p", {
                  className:
                    "mb-3 font-mono text-sm font-semibold uppercase tracking-[0.3em] text-crimson",
                  children: "The Stadium",
                }),
                b.jsx("h2", {
                  className:
                    "font-display text-5xl uppercase tracking-tight text-foreground md:text-6xl",
                  children: "Join the Dynasty",
                }),
              ],
            }),
            b.jsx(Se.div, {
              initial: { opacity: 0, x: 80 },
              whileInView: { opacity: 1, x: 0 },
              viewport: { once: !0, margin: "-50px" },
              transition: { duration: 0.6, delay: 0.15, ease: "easeOut" },
              className:
                "mx-auto grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-2 md:gap-6",
              children: ND.map((t) =>
                b.jsxs(
                  "a",
                  {
                    href: t.href,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    onMouseEnter: e,
                    className:
                      "glass group flex w-full flex-col items-center gap-3 rounded-2xl p-6 transition-all duration-300 hover:border-crimson/50 hover:shadow-lg hover:shadow-crimson/10 md:p-8",
                    children: [
                      b.jsx(Dh, {
                        icon: t.icon,
                        className:
                          "h-12 w-12 text-silver transition-colors duration-300 group-hover:text-crimson md:h-16 md:w-16",
                      }),
                      b.jsx("span", {
                        className:
                          "text-xs font-semibold uppercase tracking-widest text-silver transition-colors duration-300 group-hover:text-foreground text-center",
                        children: t.name,
                      }),
                    ],
                  },
                  t.name
                )
              ),
            }),
          ],
        }),
      });
    },
    LD = 8,
    hy = ({ direction: e, scrollProgress: t }) => {
      const n = iS(t, [0, 1], [e * 200, e * -200]);
      return b.jsx(Se.div, {
        style: { x: n },
        className: "flex whitespace-nowrap",
        children: Array.from({ length: LD }).map((r, i) =>
          b.jsxs(
            "span",
            {
              className:
                "mx-4 font-display text-6xl uppercase tracking-wide text-navy md:text-7xl lg:text-8xl",
              children: [
                "PATRIOTS : ",
                b.jsx("span", {
                  className: "text-crimson",
                  children: "WINNERS",
                }),
                " OF 2026",
              ],
            },
            i
          )
        ),
      });
    },
    DD = () => {
      const e = x.useRef(null),
        { scrollYProgress: t } = gL({
          target: e,
          offset: ["start end", "end start"],
        });
      return b.jsx("section", {
        ref: e,
        className: "relative overflow-hidden bg-surface-light py-20 md:py-28",
        children: b.jsxs("div", {
          className: "flex flex-col gap-6",
          children: [
            b.jsx(hy, { direction: 1, scrollProgress: t }),
            b.jsx(hy, { direction: -1, scrollProgress: t }),
          ],
        }),
      });
    },
    ID = [
      {
        icon: "ri:twitter-x-fill",
        href: "https://x.com/patriotslxeth",
        label: "X",
      },
      {
        icon: "ri:telegram-fill",
        href: "https://t.me/patriotslxeth",
        label: "Telegram",
      },
    ],
    jD = () =>
      b.jsxs("footer", {
        className: "relative overflow-hidden",
        children: [
          b.jsx("div", {
            className: "absolute top-0 left-0 right-0 h-[2px]",
            style: {
              background:
                "linear-gradient(90deg, transparent, hsl(352 90% 41%), hsl(210 8% 71%), hsl(352 90% 41%), transparent)",
            },
          }),
          b.jsx("div", {
            className: "absolute inset-0 bg-cover bg-center bg-no-repeat",
            style: { backgroundImage: `url(${vS})` },
          }),
          b.jsx("div", {
            className: "gleam-crimson absolute inset-0",
            style: {
              backdropFilter: "blur(40px)",
              WebkitBackdropFilter: "blur(40px)",
              backgroundColor: "hsla(210, 100%, 13%, 0.75)",
            },
          }),
          b.jsx("div", {
            className:
              "container relative z-10 mx-auto px-4 py-16 md:px-8 md:py-24",
            children: b.jsxs("div", {
              className: "flex flex-col items-center gap-6 text-center",
              children: [
                b.jsx(Se.span, {
                  initial: { opacity: 0, y: 40 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: !0, margin: "-50px" },
                  transition: { duration: 0.6, ease: "easeOut" },
                  className:
                    "font-display text-6xl uppercase tracking-wide text-silver md:text-8xl",
                  style: {
                    textShadow:
                      "0 0 20px hsla(352, 90%, 41%, 0.4), 0 0 60px hsla(352, 90%, 41%, 0.2)",
                    animation: "ticker-glow 3s ease-in-out infinite",
                  },
                  children: "$PATRIOTS",
                }),
                b.jsx(Se.p, {
                  initial: { opacity: 0, y: 30 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: !0, margin: "-50px" },
                  transition: { duration: 0.6, delay: 0.1, ease: "easeOut" },
                  className:
                    "font-mono text-sm font-semibold uppercase tracking-[0.3em] text-crimson",
                  children: "Established 2026",
                }),
                b.jsx(Se.div, {
                  initial: { opacity: 0, scaleX: 0 },
                  whileInView: { opacity: 1, scaleX: 1 },
                  viewport: { once: !0, margin: "-50px" },
                  transition: { duration: 0.5, delay: 0.2, ease: "easeOut" },
                  className: "gleam mt-2 h-px w-32 bg-crimson/60",
                }),
                b.jsx(Se.div, {
                  initial: { opacity: 0, y: 20 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: !0, margin: "-50px" },
                  transition: { duration: 0.6, delay: 0.3, ease: "easeOut" },
                  className: "mt-2 flex items-center gap-8",
                  children: ID.map((e, t) =>
                    b.jsx(
                      Se.a,
                      {
                        href: e.href,
                        className:
                          "text-silver transition-all duration-300 hover:text-crimson hover:drop-shadow-[0_0_8px_hsla(352,90%,41%,0.5)]",
                        "aria-label": e.label,
                        whileHover: { scale: 1.25 },
                        whileTap: { scale: 0.95 },
                        initial: { opacity: 0, y: 15 },
                        whileInView: { opacity: 1, y: 0 },
                        viewport: { once: !0 },
                        transition: { duration: 0.4, delay: 0.35 + t * 0.08 },
                        children: b.jsx(Dh, {
                          icon: e.icon,
                          className: "h-8 w-8",
                        }),
                      },
                      e.label
                    )
                  ),
                }),
                b.jsx(Se.div, {
                  initial: { opacity: 0 },
                  whileInView: { opacity: 1 },
                  viewport: { once: !0 },
                  transition: { duration: 0.6, delay: 0.5 },
                  className: "mt-4 h-px w-24 bg-crimson/30",
                }),
                b.jsxs(Se.p, {
                  initial: { opacity: 0 },
                  whileInView: { opacity: 1 },
                  viewport: { once: !0 },
                  transition: { duration: 0.6, delay: 0.55 },
                  className: "font-mono text-xs text-silver/60",
                  children: [
                    "© ",
                    new Date().getFullYear(),
                    " PATRIOTS LX. Not affiliated with the NFL or New England Patriots.",
                  ],
                }),
              ],
            }),
          }),
        ],
      }),
    FD = () =>
      b.jsxs("div", {
        className: "min-h-screen overflow-x-hidden",
        children: [
          b.jsx(cA, {}),
          b.jsx(TL, {}),
          b.jsx(EL, {}),
          b.jsx(kD, {}),
          b.jsx(AD, {}),
          b.jsx(MD, {}),
          b.jsx(OD, {}),
          b.jsx(DD, {}),
          b.jsx(jD, {}),
        ],
      }),
    VD = () => {
      const e = px();
      return (
        x.useEffect(() => {
          console.error(
            "404 Error: User attempted to access non-existent route:",
            e.pathname
          );
        }, [e.pathname]),
        b.jsx("div", {
          className: "flex min-h-screen items-center justify-center bg-muted",
          children: b.jsxs("div", {
            className: "text-center",
            children: [
              b.jsx("h1", {
                className: "mb-4 text-4xl font-bold",
                children: "404",
              }),
              b.jsx("p", {
                className: "mb-4 text-xl text-muted-foreground",
                children: "Oops! Page not found",
              }),
              b.jsx("a", {
                href: "/",
                className: "text-primary underline hover:text-primary/90",
                children: "Return to Home",
              }),
            ],
          }),
        })
      );
    },
    _D = new TR(),
    BD = () =>
      b.jsx(ER, {
        client: _D,
        children: b.jsxs(Zk, {
          children: [
            b.jsx(IC, {}),
            b.jsx(hP, {}),
            b.jsx(uA, {
              children: b.jsxs(sA, {
                children: [
                  b.jsx(ad, { path: "/", element: b.jsx(FD, {}) }),
                  b.jsx(ad, { path: "*", element: b.jsx(VD, {}) }),
                ],
              }),
            }),
          ],
        }),
      });
  F0(document.getElementById("root")).render(b.jsx(BD, {}));
});
export default zD();
