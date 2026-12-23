import { $ as useId, At as X$1, Bt as Search, E as parseAlgerianInput, F as DialogOverlay, I as DialogPortal, Jt as LoaderCircle, N as Dialog, Ot as composeRefs, P as DialogContent, St as set, Tt as cn, X as Primitive, Xt as ImagePlus, an as useNavigate, at as toast, cn as require_react, d as Popover, f as PopoverContent, ft as get, gt as push, in as Link, ln as __toESM, nn as createLucideIcon, o as Input, on as require_jsx_runtime, ot as useAuth, p as PopoverTrigger, s as Textarea, ut as realtimeDb, vt as ref, wt as Button, xt as serverTimestamp } from "./index-Bj2UtqPW.js";
import { n as uploadImagesToCloudinary, r as uploadVideoToCloudinary } from "./cloudinary-DDCw24Jw.js";
import { t as Label } from "./label-Dw8rM-9Z.js";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-B1RJxbTK.js";
import { n as Upload, t as Progress } from "./progress-R5hWBDVt.js";
import { t as Car } from "./car-B7NYyo03.js";
import { t as Check } from "./check-BNZ-nzem.js";
import { n as WILAYAS, t as BRANDS } from "./wilayas-c74E6ws_.js";
import { t as PremiumPaywallModal } from "./PremiumPaywallModal-m9-PVHtz.js";
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronsUpDown = createLucideIcon("chevrons-up-down", [["path", {
	d: "m7 15 5 5 5-5",
	key: "1hf1tw"
}], ["path", {
	d: "m7 9 5-5 5 5",
	key: "sgt6xg"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var GripVertical = createLucideIcon("grip-vertical", [
	["circle", {
		cx: "9",
		cy: "12",
		r: "1",
		key: "1vctgf"
	}],
	["circle", {
		cx: "9",
		cy: "5",
		r: "1",
		key: "hp0tcf"
	}],
	["circle", {
		cx: "9",
		cy: "19",
		r: "1",
		key: "fkjjf6"
	}],
	["circle", {
		cx: "15",
		cy: "12",
		r: "1",
		key: "1tmaij"
	}],
	["circle", {
		cx: "15",
		cy: "5",
		r: "1",
		key: "19l28e"
	}],
	["circle", {
		cx: "15",
		cy: "19",
		r: "1",
		key: "f4zoj3"
	}]
]);
// node_modules/cmdk/dist/chunk-NZJY6EH4.mjs
var import_react$1 = /* @__PURE__ */ __toESM(require_react(), 1), import_react = /* @__PURE__ */ __toESM(require_react());
var U = 1;
var Y$1 = .9;
var H = .8;
var J = .17;
var p = .1;
var u = .999;
var $ = .9999;
var k$1 = .99;
var m = /[\\\/_+.#"@\[\(\{&]/;
var B$1 = /[\\\/_+.#"@\[\(\{&]/g;
var K$1 = /[\s-]/;
var X = /[\s-]/g;
function G(_, C, h, P, A, f, O) {
	if (f === C.length) return A === _.length ? U : k$1;
	var T = `${A},${f}`;
	if (O[T] !== void 0) return O[T];
	for (var L = P.charAt(f), c = h.indexOf(L, A), S = 0, E, N, R, M; c >= 0;) E = G(_, C, h, P, c + 1, f + 1, O), E > S && (c === A ? E *= U : m.test(_.charAt(c - 1)) ? (E *= H, R = _.slice(A, c - 1).match(B$1), R && A > 0 && (E *= Math.pow(u, R.length))) : K$1.test(_.charAt(c - 1)) ? (E *= Y$1, M = _.slice(A, c - 1).match(X), M && A > 0 && (E *= Math.pow(u, M.length))) : (E *= J, A > 0 && (E *= Math.pow(u, c - A))), _.charAt(c) !== C.charAt(f) && (E *= $)), (E < p && h.charAt(c - 1) === P.charAt(f + 1) || P.charAt(f + 1) === P.charAt(f) && h.charAt(c - 1) !== P.charAt(f)) && (N = G(_, C, h, P, c + 1, f + 2, O), N * p > E && (E = N * p)), E > S && (S = E), c = h.indexOf(L, c + 1);
	return O[T] = S, S;
}
function D(_) {
	return _.toLowerCase().replace(X, " ");
}
function W(_, C, h) {
	return _ = h && h.length > 0 ? `${_ + " " + h.join(" ")}` : _, G(_, C, D(_), D(C), 0, 0, {});
}
// node_modules/cmdk/dist/index.mjs
var N = "[cmdk-group=\"\"]";
var Y = "[cmdk-group-items=\"\"]";
var be = "[cmdk-group-heading=\"\"]";
var le = "[cmdk-item=\"\"]";
var ce = `${le}:not([aria-disabled="true"])`;
var Z = "cmdk-item-select";
var T = "data-value";
var Re = (r, o, n) => W(r, o, n);
var ue = import_react$1.createContext(void 0);
var K = () => import_react$1.useContext(ue);
var de = import_react$1.createContext(void 0);
var ee = () => import_react$1.useContext(de);
var fe = import_react$1.createContext(void 0);
var me = import_react$1.forwardRef((r, o) => {
	let n = L(() => {
		var e, a;
		return {
			search: "",
			value: (a = (e = r.value) != null ? e : r.defaultValue) != null ? a : "",
			selectedItemId: void 0,
			filtered: {
				count: 0,
				items: /* @__PURE__ */ new Map(),
				groups: /* @__PURE__ */ new Set()
			}
		};
	}), u = L(() => /* @__PURE__ */ new Set()), c = L(() => /* @__PURE__ */ new Map()), d = L(() => /* @__PURE__ */ new Map()), f = L(() => /* @__PURE__ */ new Set()), p = pe(r), { label: b, children: m, value: R, onValueChange: x, filter: C, shouldFilter: S, loop: A, disablePointerSelection: ge = !1, vimBindings: j = !0, ...O } = r, $ = useId(), q = useId(), _ = useId(), I = import_react$1.useRef(null), v = ke();
	k(() => {
		if (R !== void 0) {
			let e = R.trim();
			n.current.value = e, E.emit();
		}
	}, [R]), k(() => {
		v(6, ne);
	}, []);
	let E = import_react$1.useMemo(() => ({
		subscribe: (e) => (f.current.add(e), () => f.current.delete(e)),
		snapshot: () => n.current,
		setState: (e, a, s) => {
			var i, l, g, y;
			if (!Object.is(n.current[e], a)) {
				if (n.current[e] = a, e === "search") J(), z(), v(1, W);
				else if (e === "value") {
					if (document.activeElement.hasAttribute("cmdk-input") || document.activeElement.hasAttribute("cmdk-root")) {
						let h = document.getElementById(_);
						h ? h.focus() : (i = document.getElementById($)) == null || i.focus();
					}
					if (v(7, () => {
						var h;
						n.current.selectedItemId = (h = M()) == null ? void 0 : h.id, E.emit();
					}), s || v(5, ne), ((l = p.current) == null ? void 0 : l.value) !== void 0) {
						let h = a != null ? a : "";
						(y = (g = p.current).onValueChange) == null || y.call(g, h);
						return;
					}
				}
				E.emit();
			}
		},
		emit: () => {
			f.current.forEach((e) => e());
		}
	}), []), U = import_react$1.useMemo(() => ({
		value: (e, a, s) => {
			var i;
			a !== ((i = d.current.get(e)) == null ? void 0 : i.value) && (d.current.set(e, {
				value: a,
				keywords: s
			}), n.current.filtered.items.set(e, te(a, s)), v(2, () => {
				z(), E.emit();
			}));
		},
		item: (e, a) => (u.current.add(e), a && (c.current.has(a) ? c.current.get(a).add(e) : c.current.set(a, /* @__PURE__ */ new Set([e]))), v(3, () => {
			J(), z(), n.current.value || W(), E.emit();
		}), () => {
			d.current.delete(e), u.current.delete(e), n.current.filtered.items.delete(e);
			let s = M();
			v(4, () => {
				J(), (s == null ? void 0 : s.getAttribute("id")) === e && W(), E.emit();
			});
		}),
		group: (e) => (c.current.has(e) || c.current.set(e, /* @__PURE__ */ new Set()), () => {
			d.current.delete(e), c.current.delete(e);
		}),
		filter: () => p.current.shouldFilter,
		label: b || r["aria-label"],
		getDisablePointerSelection: () => p.current.disablePointerSelection,
		listId: $,
		inputId: _,
		labelId: q,
		listInnerRef: I
	}), []);
	function te(e, a) {
		var i, l;
		let s = (l = (i = p.current) == null ? void 0 : i.filter) != null ? l : Re;
		return e ? s(e, n.current.search, a) : 0;
	}
	function z() {
		if (!n.current.search || p.current.shouldFilter === !1) return;
		let e = n.current.filtered.items, a = [];
		n.current.filtered.groups.forEach((i) => {
			let l = c.current.get(i), g = 0;
			l.forEach((y) => {
				let h = e.get(y);
				g = Math.max(h, g);
			}), a.push([i, g]);
		});
		let s = I.current;
		V().sort((i, l) => {
			var h, F;
			let g = i.getAttribute("id"), y = l.getAttribute("id");
			return ((h = e.get(y)) != null ? h : 0) - ((F = e.get(g)) != null ? F : 0);
		}).forEach((i) => {
			let l = i.closest(Y);
			l ? l.appendChild(i.parentElement === l ? i : i.closest(`${Y} > *`)) : s.appendChild(i.parentElement === s ? i : i.closest(`${Y} > *`));
		}), a.sort((i, l) => l[1] - i[1]).forEach((i) => {
			var g;
			let l = (g = I.current) == null ? void 0 : g.querySelector(`${N}[${T}="${encodeURIComponent(i[0])}"]`);
			l?.parentElement.appendChild(l);
		});
	}
	function W() {
		let e = V().find((s) => s.getAttribute("aria-disabled") !== "true"), a = e == null ? void 0 : e.getAttribute(T);
		E.setState("value", a || void 0);
	}
	function J() {
		var a, s, i, l;
		if (!n.current.search || p.current.shouldFilter === !1) {
			n.current.filtered.count = u.current.size;
			return;
		}
		n.current.filtered.groups = /* @__PURE__ */ new Set();
		let e = 0;
		for (let g of u.current) {
			let F = te((s = (a = d.current.get(g)) == null ? void 0 : a.value) != null ? s : "", (l = (i = d.current.get(g)) == null ? void 0 : i.keywords) != null ? l : []);
			n.current.filtered.items.set(g, F), F > 0 && e++;
		}
		for (let [g, y] of c.current) for (let h of y) if (n.current.filtered.items.get(h) > 0) {
			n.current.filtered.groups.add(g);
			break;
		}
		n.current.filtered.count = e;
	}
	function ne() {
		var a, s, i;
		let e = M();
		e && (((a = e.parentElement) == null ? void 0 : a.firstChild) === e && ((i = (s = e.closest(N)) == null ? void 0 : s.querySelector(be)) == null || i.scrollIntoView({ block: "nearest" })), e.scrollIntoView({ block: "nearest" }));
	}
	function M() {
		var e;
		return (e = I.current) == null ? void 0 : e.querySelector(`${le}[aria-selected="true"]`);
	}
	function V() {
		var e;
		return Array.from(((e = I.current) == null ? void 0 : e.querySelectorAll(ce)) || []);
	}
	function X(e) {
		let s = V()[e];
		s && E.setState("value", s.getAttribute(T));
	}
	function Q(e) {
		var g;
		let a = M(), s = V(), i = s.findIndex((y) => y === a), l = s[i + e];
		(g = p.current) != null && g.loop && (l = i + e < 0 ? s[s.length - 1] : i + e === s.length ? s[0] : s[i + e]), l && E.setState("value", l.getAttribute(T));
	}
	function re(e) {
		let a = M(), s = a == null ? void 0 : a.closest(N), i;
		for (; s && !i;) s = e > 0 ? we(s, N) : De(s, N), i = s == null ? void 0 : s.querySelector(ce);
		i ? E.setState("value", i.getAttribute(T)) : Q(e);
	}
	let oe = () => X(V().length - 1), ie = (e) => {
		e.preventDefault(), e.metaKey ? oe() : e.altKey ? re(1) : Q(1);
	}, se = (e) => {
		e.preventDefault(), e.metaKey ? X(0) : e.altKey ? re(-1) : Q(-1);
	};
	return import_react$1.createElement(Primitive.div, {
		ref: o,
		tabIndex: -1,
		...O,
		"cmdk-root": "",
		onKeyDown: (e) => {
			var s;
			(s = O.onKeyDown) == null || s.call(O, e);
			let a = e.nativeEvent.isComposing || e.keyCode === 229;
			if (!(e.defaultPrevented || a)) switch (e.key) {
				case "n":
				case "j":
					j && e.ctrlKey && ie(e);
					break;
				case "ArrowDown":
					ie(e);
					break;
				case "p":
				case "k":
					j && e.ctrlKey && se(e);
					break;
				case "ArrowUp":
					se(e);
					break;
				case "Home":
					e.preventDefault(), X(0);
					break;
				case "End":
					e.preventDefault(), oe();
					break;
				case "Enter": {
					e.preventDefault();
					let i = M();
					if (i) {
						let l = new Event(Z);
						i.dispatchEvent(l);
					}
				}
			}
		}
	}, import_react$1.createElement("label", {
		"cmdk-label": "",
		htmlFor: U.inputId,
		id: U.labelId,
		style: Te
	}, b), B(r, (e) => import_react$1.createElement(de.Provider, { value: E }, import_react$1.createElement(ue.Provider, { value: U }, e))));
});
var he = import_react$1.forwardRef((r, o) => {
	var _, I;
	let n = useId(), u = import_react$1.useRef(null), c = import_react$1.useContext(fe), d = K(), f = pe(r), p = (I = (_ = f.current) == null ? void 0 : _.forceMount) != null ? I : c == null ? void 0 : c.forceMount;
	k(() => {
		if (!p) return d.item(n, c == null ? void 0 : c.id);
	}, [p]);
	let b = ve(n, u, [
		r.value,
		r.children,
		u
	], r.keywords), m = ee(), R = P((v) => v.value && v.value === b.current), x = P((v) => p || d.filter() === !1 ? !0 : v.search ? v.filtered.items.get(n) > 0 : !0);
	import_react$1.useEffect(() => {
		let v = u.current;
		if (!(!v || r.disabled)) return v.addEventListener(Z, C), () => v.removeEventListener(Z, C);
	}, [
		x,
		r.onSelect,
		r.disabled
	]);
	function C() {
		var v, E;
		S(), (E = (v = f.current).onSelect) == null || E.call(v, b.current);
	}
	function S() {
		m.setState("value", b.current, !0);
	}
	if (!x) return null;
	let { disabled: A, value: ge, onSelect: j, forceMount: O, keywords: $, ...q } = r;
	return import_react$1.createElement(Primitive.div, {
		ref: composeRefs(u, o),
		...q,
		id: n,
		"cmdk-item": "",
		role: "option",
		"aria-disabled": !!A,
		"aria-selected": !!R,
		"data-disabled": !!A,
		"data-selected": !!R,
		onPointerMove: A || d.getDisablePointerSelection() ? void 0 : S,
		onClick: A ? void 0 : C
	}, r.children);
});
var Ee = import_react$1.forwardRef((r, o) => {
	let { heading: n, children: u, forceMount: c, ...d } = r, f = useId(), p = import_react$1.useRef(null), b = import_react$1.useRef(null), m = useId(), R = K(), x = P((S) => c || R.filter() === !1 ? !0 : S.search ? S.filtered.groups.has(f) : !0);
	k(() => R.group(f), []), ve(f, p, [
		r.value,
		r.heading,
		b
	]);
	let C = import_react$1.useMemo(() => ({
		id: f,
		forceMount: c
	}), [c]);
	return import_react$1.createElement(Primitive.div, {
		ref: composeRefs(p, o),
		...d,
		"cmdk-group": "",
		role: "presentation",
		hidden: x ? void 0 : !0
	}, n && import_react$1.createElement("div", {
		ref: b,
		"cmdk-group-heading": "",
		"aria-hidden": !0,
		id: m
	}, n), B(r, (S) => import_react$1.createElement("div", {
		"cmdk-group-items": "",
		role: "group",
		"aria-labelledby": n ? m : void 0
	}, import_react$1.createElement(fe.Provider, { value: C }, S))));
});
var ye = import_react$1.forwardRef((r, o) => {
	let { alwaysRender: n, ...u } = r, c = import_react$1.useRef(null), d = P((f) => !f.search);
	return !n && !d ? null : import_react$1.createElement(Primitive.div, {
		ref: composeRefs(c, o),
		...u,
		"cmdk-separator": "",
		role: "separator"
	});
});
var Se = import_react$1.forwardRef((r, o) => {
	let { onValueChange: n, ...u } = r, c = r.value != null, d = ee(), f = P((m) => m.search), p = P((m) => m.selectedItemId), b = K();
	return import_react$1.useEffect(() => {
		r.value != null && d.setState("search", r.value);
	}, [r.value]), import_react$1.createElement(Primitive.input, {
		ref: o,
		...u,
		"cmdk-input": "",
		autoComplete: "off",
		autoCorrect: "off",
		spellCheck: !1,
		"aria-autocomplete": "list",
		role: "combobox",
		"aria-expanded": !0,
		"aria-controls": b.listId,
		"aria-labelledby": b.labelId,
		"aria-activedescendant": p,
		id: b.inputId,
		type: "text",
		value: c ? r.value : f,
		onChange: (m) => {
			c || d.setState("search", m.target.value), n?.(m.target.value);
		}
	});
});
var Ce = import_react$1.forwardRef((r, o) => {
	let { children: n, label: u = "Suggestions", ...c } = r, d = import_react$1.useRef(null), f = import_react$1.useRef(null), p = P((m) => m.selectedItemId), b = K();
	return import_react$1.useEffect(() => {
		if (f.current && d.current) {
			let m = f.current, R = d.current, x, C = new ResizeObserver(() => {
				x = requestAnimationFrame(() => {
					let S = m.offsetHeight;
					R.style.setProperty("--cmdk-list-height", S.toFixed(1) + "px");
				});
			});
			return C.observe(m), () => {
				cancelAnimationFrame(x), C.unobserve(m);
			};
		}
	}, []), import_react$1.createElement(Primitive.div, {
		ref: composeRefs(d, o),
		...c,
		"cmdk-list": "",
		role: "listbox",
		tabIndex: -1,
		"aria-activedescendant": p,
		"aria-label": u,
		id: b.listId
	}, B(r, (m) => import_react$1.createElement("div", {
		ref: composeRefs(f, b.listInnerRef),
		"cmdk-list-sizer": ""
	}, m)));
});
var xe = import_react$1.forwardRef((r, o) => {
	let { open: n, onOpenChange: u, overlayClassName: c, contentClassName: d, container: f, ...p } = r;
	return import_react$1.createElement(Dialog, {
		open: n,
		onOpenChange: u
	}, import_react$1.createElement(DialogPortal, { container: f }, import_react$1.createElement(DialogOverlay, {
		"cmdk-overlay": "",
		className: c
	}), import_react$1.createElement(DialogContent, {
		"aria-label": r.label,
		"cmdk-dialog": "",
		className: d
	}, import_react$1.createElement(me, {
		ref: o,
		...p
	}))));
});
var Ie = import_react$1.forwardRef((r, o) => P((u) => u.filtered.count === 0) ? import_react$1.createElement(Primitive.div, {
	ref: o,
	...r,
	"cmdk-empty": "",
	role: "presentation"
}) : null);
var Pe = import_react$1.forwardRef((r, o) => {
	let { progress: n, children: u, label: c = "Loading...", ...d } = r;
	return import_react$1.createElement(Primitive.div, {
		ref: o,
		...d,
		"cmdk-loading": "",
		role: "progressbar",
		"aria-valuenow": n,
		"aria-valuemin": 0,
		"aria-valuemax": 100,
		"aria-label": c
	}, B(r, (f) => import_react$1.createElement("div", { "aria-hidden": !0 }, f)));
});
var _e = Object.assign(me, {
	List: Ce,
	Item: he,
	Input: Se,
	Group: Ee,
	Separator: ye,
	Dialog: xe,
	Empty: Ie,
	Loading: Pe
});
function we(r, o) {
	let n = r.nextElementSibling;
	for (; n;) {
		if (n.matches(o)) return n;
		n = n.nextElementSibling;
	}
}
function De(r, o) {
	let n = r.previousElementSibling;
	for (; n;) {
		if (n.matches(o)) return n;
		n = n.previousElementSibling;
	}
}
function pe(r) {
	let o = import_react$1.useRef(r);
	return k(() => {
		o.current = r;
	}), o;
}
var k = typeof window == "undefined" ? import_react$1.useEffect : import_react$1.useLayoutEffect;
function L(r) {
	let o = import_react$1.useRef();
	return o.current === void 0 && (o.current = r()), o;
}
function P(r) {
	let o = ee(), n = () => r(o.snapshot());
	return import_react$1.useSyncExternalStore(o.subscribe, n, n);
}
function ve(r, o, n, u = []) {
	let c = import_react$1.useRef(), d = K();
	return k(() => {
		var b;
		let f = (() => {
			var m;
			for (let R of n) {
				if (typeof R == "string") return R.trim();
				if (typeof R == "object" && "current" in R) return R.current ? (m = R.current.textContent) == null ? void 0 : m.trim() : c.current;
			}
		})(), p = u.map((m) => m.trim());
		d.value(r, f, p), (b = o.current) == null || b.setAttribute(T, f), c.current = f;
	}), c;
}
var ke = () => {
	let [r, o] = import_react$1.useState(), n = L(() => /* @__PURE__ */ new Map());
	return k(() => {
		n.current.forEach((u) => u()), n.current = /* @__PURE__ */ new Map();
	}, [r]), (u, c) => {
		n.current.set(u, c), o({});
	};
};
function Me(r) {
	let o = r.type;
	return typeof o == "function" ? o(r.props) : "render" in o ? o.render(r.props) : r;
}
function B({ asChild: r, children: o }, n) {
	return r && import_react$1.isValidElement(o) ? import_react$1.cloneElement(Me(o), { ref: o.ref }, n(o.props.children)) : n(o);
}
var Te = {
	position: "absolute",
	width: "1px",
	height: "1px",
	padding: "0",
	margin: "-1px",
	overflow: "hidden",
	clip: "rect(0, 0, 0, 0)",
	whiteSpace: "nowrap",
	borderWidth: "0"
};
// src/components/ui/command.tsx
var import_jsx_runtime = require_jsx_runtime();
var Command = import_react$1.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsx(_e, {
	ref,
	className: cn("flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground", className),
	...props
}));
Command.displayName = _e.displayName;
var CommandInput = import_react$1.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
	className: "flex items-center border-b px-3",
	"cmdk-input-wrapper": "",
	children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "mr-2 h-4 w-4 shrink-0 opacity-50" }), /* @__PURE__ */ import_jsx_runtime.jsx(_e.Input, {
		ref,
		className: cn("flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50", className),
		...props
	})]
}));
CommandInput.displayName = _e.Input.displayName;
var CommandList = import_react$1.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsx(_e.List, {
	ref,
	className: cn("max-h-[300px] overflow-y-auto overflow-x-hidden", className),
	...props
}));
CommandList.displayName = _e.List.displayName;
var CommandEmpty = import_react$1.forwardRef((props, ref) => /* @__PURE__ */ import_jsx_runtime.jsx(_e.Empty, {
	ref,
	className: "py-6 text-center text-sm",
	...props
}));
CommandEmpty.displayName = _e.Empty.displayName;
var CommandGroup = import_react$1.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsx(_e.Group, {
	ref,
	className: cn("overflow-hidden p-1 text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground", className),
	...props
}));
CommandGroup.displayName = _e.Group.displayName;
var CommandSeparator = import_react$1.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsx(_e.Separator, {
	ref,
	className: cn("-mx-1 h-px bg-border", className),
	...props
}));
CommandSeparator.displayName = _e.Separator.displayName;
var CommandItem = import_react$1.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsx(_e.Item, {
	ref,
	className: cn("relative flex cursor-default gap-2 select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled=true]:pointer-events-none data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground data-[disabled=true]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", className),
	...props
}));
CommandItem.displayName = _e.Item.displayName;
var CommandShortcut = ({ className, ...props }) => {
	return /* @__PURE__ */ import_jsx_runtime.jsx("span", {
		className: cn("ml-auto text-xs tracking-widest text-muted-foreground", className),
		...props
	});
};
CommandShortcut.displayName = "CommandShortcut";
// src/components/BrandCombobox.tsx
function BrandCombobox({ value, onChange, className }) {
	const [open, setOpen] = import_react$1.useState(false);
	return /* @__PURE__ */ import_jsx_runtime.jsxs(Popover, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(PopoverTrigger, {
			asChild: true,
			children: /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
				variant: "outline",
				role: "combobox",
				"aria-expanded": open,
				className: cn("w-full justify-between bg-charcoal border-gold/30 hover:border-gold/60 font-normal", !value && "text-muted-foreground", className),
				children: [value || "Select brand…", /* @__PURE__ */ import_jsx_runtime.jsx(ChevronsUpDown, { className: "ml-2 h-4 w-4 shrink-0 opacity-50" })]
			})
		}), /* @__PURE__ */ import_jsx_runtime.jsx(PopoverContent, {
			className: "w-[var(--radix-popover-trigger-width)] min-w-[300px] p-0 bg-charcoal border-gold/30",
			align: "start",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs(Command, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(CommandInput, {
				placeholder: "Search 200 brands…",
				className: "h-9"
			}), /* @__PURE__ */ import_jsx_runtime.jsxs(CommandList, {
				className: "max-h-[280px]",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(CommandEmpty, { children: "No brand found." }), /* @__PURE__ */ import_jsx_runtime.jsx(CommandGroup, { children: BRANDS.map((brand) => /* @__PURE__ */ import_jsx_runtime.jsxs(CommandItem, {
					value: brand,
					onSelect: () => {
						onChange(brand === value ? "" : brand);
						setOpen(false);
					},
					className: "cursor-pointer",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: cn("mr-2 h-4 w-4", value === brand ? "opacity-100 text-gold" : "opacity-0") }), brand]
				}, brand)) })]
			})] })
		})]
	});
}
// src/routes/post.tsx?tsr-split=component
var MAX_PHOTOS = 30;
function PostPage() {
	const auth = useAuth();
	const user = auth?.user;
	const access = auth?.access ?? "locked";
	const navigate = useNavigate();
	const [f, setF] = import_react.useState({
		brand: "",
		model: "",
		year: (/* @__PURE__ */ new Date()).getFullYear(),
		mileage: 0,
		engine_type: "",
		fuel_type: "Essence",
		transmission: "Manuelle",
		wilaya: "Alger",
		phone: "",
		description: "",
		condition: "Used",
		documents_status: "Clean",
		original_color: "",
		paint_condition: "Original",
		price_type: "fixed",
		fixed_price: 0,
		starting_price: 0,
		auction_hours: 24
	});
	const [photos, setPhotos] = import_react.useState([]);
	const [video, setVideo] = import_react.useState(null);
	const [busy, setBusy] = import_react.useState(false);
	const [uploadProgress, setUploadProgress] = import_react.useState({
		current: 0,
		total: 0,
		percent: 0
	});
	const [draggedIdx, setDraggedIdx] = import_react.useState(null);
	const fileInputRef = import_react.useRef(null);
	const [showPaywall, setShowPaywall] = import_react.useState(false);
	const isShowroomTier = auth?.profile?.subscription_tier === "showroom" || auth?.profile?.subscription_tier === "dealer";
	const isFreeTier = !auth?.profile || auth.profile.subscription_status === "trial" || access === "trial";
	const MONTHLY_LISTING_LIMIT = isShowroomTier ? 20 : isFreeTier ? 2 : 5;
	const [monthlyListingCount, setMonthlyListingCount] = import_react.useState(null);
	const [listingLimitLoading, setListingLimitLoading] = import_react.useState(true);
	const monthlyLimitReached = monthlyListingCount !== null && monthlyListingCount >= MONTHLY_LISTING_LIMIT;
	import_react.useEffect(() => {
		if (!user || !realtimeDb || access === "locked") {
			setListingLimitLoading(false);
			return;
		}
		const monthStart = /* @__PURE__ */ new Date();
		monthStart.setDate(1);
		monthStart.setHours(0, 0, 0, 0);
		get(ref(realtimeDb, "vehicles")).then((snap) => {
			if (snap.exists()) {
				const mineThisMonth = Object.values(snap.val()).filter((v) => v.sellerId === user.id && v.created_at && new Date(v.created_at) >= monthStart).length;
				setMonthlyListingCount(mineThisMonth);
			} else setMonthlyListingCount(0);
			setListingLimitLoading(false);
		}).catch(() => setListingLimitLoading(false));
	}, [user, access]);
	const handleFiles = import_react.useCallback((files) => {
		const arr = Array.from(files).filter((f) => f.type.startsWith("image/"));
		if (arr.length === 0) return;
		setPhotos((prev) => [...prev, ...arr].slice(0, MAX_PHOTOS));
	}, []);
	const handleDrop = import_react.useCallback((e) => {
		e.preventDefault();
		setDraggedIdx(null);
		handleFiles(e.dataTransfer.files);
	}, [handleFiles]);
	const handleReorder = import_react.useCallback((fromIdx, toIdx) => {
		setPhotos((prev) => {
			const arr = [...prev];
			const [removed] = arr.splice(fromIdx, 1);
			arr.splice(toIdx, 0, removed);
			return arr;
		});
	}, []);
	const handleDragOver = (e, idx) => {
		e.preventDefault();
		if (draggedIdx === null || draggedIdx === idx) return;
		handleReorder(draggedIdx, idx);
		setDraggedIdx(idx);
	};
	if (!user) return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-md mx-auto px-6 py-24 text-center",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
			className: "font-display text-2xl mb-2",
			children: "Sign in to list a vehicle"
		}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
			asChild: true,
			variant: "gold",
			className: "mt-4",
			children: /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
				to: "/auth",
				children: "Sign in"
			})
		})]
	});
	if (access !== "active" && access !== "trial") return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-md mx-auto px-6 py-24 text-center",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
				className: "font-display text-2xl mb-2 gold-text",
				children: "Premium Required"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-sm text-muted-foreground",
				children: "يجب تفعيل اشتراكك قبل نشر إعلان جديد."
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
				variant: "gold",
				className: "mt-4",
				onClick: () => setShowPaywall(true),
				children: "Upgrade Now"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(PremiumPaywallModal, {
				open: showPaywall,
				onOpenChange: setShowPaywall
			})
		]
	});
	const submit = async (e) => {
		e.preventDefault();
		if (!realtimeDb) {
			toast.error("Listing service is unavailable. Please try again later.");
			return;
		}
		if (photos.length === 0) {
			toast.error("Please upload at least one photo.");
			return;
		}
		if (monthlyLimitReached) {
			toast.error(`بلغت الحد الشهري للنشر (${MONTHLY_LISTING_LIMIT} إعلانات). انتظر الشهر القادم أو رقِّ خطة الاشتراك.`);
			return;
		}
		setBusy(true);
		setUploadProgress({
			current: 0,
			total: photos.length + (video ? 1 : 0),
			percent: 0
		});
		try {
			const imageUrls = await uploadImagesToCloudinary(photos, (current, total, percent) => {
				setUploadProgress({
					current,
					total,
					percent
				});
			});
			let videoUrl = null;
			if (video) {
				setUploadProgress({
					current: photos.length,
					total: photos.length + 1,
					percent: 0
				});
				videoUrl = await uploadVideoToCloudinary(video, (percent) => {
					setUploadProgress({
						current: photos.length + 1,
						total: photos.length + 1,
						percent
					});
				});
			}
			const vehicleRef = push(ref(realtimeDb, "vehicles"));
			const vehicleId = vehicleRef.key;
			const auction_ends_at = f.price_type === "auction" ? new Date(Date.now() + f.auction_hours * 36e5).toISOString() : null;
			await set(vehicleRef, {
				id: vehicleId,
				sellerId: user.id,
				sellerPhone: user.phone,
				brand: f.brand,
				model: f.model,
				year: f.year,
				mileage: f.mileage,
				engine_type: f.engine_type || null,
				fuel_type: f.fuel_type,
				transmission: f.transmission,
				wilaya: f.wilaya,
				phone: f.phone || user.phone,
				description: f.description,
				condition: f.condition,
				documents_status: f.documents_status,
				original_color: f.original_color,
				paint_condition: f.paint_condition,
				inquiry_count: 0,
				views: 0,
				images: imageUrls,
				video_url: videoUrl,
				price_type: f.price_type,
				fixed_price: f.price_type === "fixed" ? f.fixed_price : null,
				starting_price: f.price_type === "auction" ? f.starting_price : null,
				current_highest_bid: null,
				auction_ends_at,
				status: "pending",
				created_at: serverTimestamp()
			});
			toast.success("تم استلام إعلانك · بانتظار مراجعة الإدارة");
			navigate({ to: "/my-listings" });
		} catch (err) {
			toast.error(err.message ?? "Failed to list vehicle");
		} finally {
			setBusy(false);
			setUploadProgress({
				current: 0,
				total: 0,
				percent: 0
			});
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-3xl mx-auto px-4 sm:px-6 py-10",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "mb-8 flex items-center gap-3",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "h-12 w-12 rounded-xl gold-gradient grid place-items-center",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(Car, { className: "h-6 w-6 text-gold-foreground" })
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
				className: "font-display text-3xl",
				children: "List your vehicle"
			}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-sm text-muted-foreground",
				children: "Images & videos uploaded to Cloudinary · Highest quality retained"
			})] })]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
			onSubmit: submit,
			className: "space-y-6",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs(Section, {
					title: `Photos · ${photos.length}/${MAX_PHOTOS} (Cloudinary Upload)`,
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							onDrop: handleDrop,
							onDragOver: (e) => e.preventDefault(),
							className: "border-2 border-dashed border-gold/30 rounded-xl p-6 text-center bg-charcoal/30 hover:border-gold/60 transition cursor-pointer",
							onClick: () => fileInputRef.current?.click(),
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(ImagePlus, { className: "h-10 w-10 mx-auto text-gold/60 mb-2" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-sm text-muted-foreground",
									children: "Drag & drop photos here, or click to browse"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "text-xs text-gold/60 mt-1",
									children: [
										"Up to ",
										MAX_PHOTOS,
										" photos · Highest quality · No compression"
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("input", {
									ref: fileInputRef,
									type: "file",
									accept: "image/*",
									multiple: true,
									className: "hidden",
									onChange: (e) => handleFiles(e.target.files ?? [])
								})
							]
						}),
						photos.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "mt-4 grid grid-cols-5 sm:grid-cols-6 md:grid-cols-8 gap-2",
							children: photos.map((p, i) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								draggable: true,
								onDragStart: () => setDraggedIdx(i),
								onDragOver: (e) => handleDragOver(e, i),
								onDragEnd: () => setDraggedIdx(null),
								className: `relative aspect-square rounded-lg overflow-hidden border-2 transition cursor-grab ${i === 0 ? "border-gold" : draggedIdx === i ? "border-gold/60" : "border-transparent hover:border-gold/40"}`,
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("img", {
										src: URL.createObjectURL(p),
										className: "h-full w-full object-cover",
										alt: "",
										loading: "lazy"
									}),
									i === 0 && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "absolute bottom-0 left-0 right-0 bg-gold/90 text-black text-[8px] text-center py-0.5",
										children: "Cover"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "absolute top-0.5 left-0.5 opacity-0 hover:opacity-100 transition",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(GripVertical, { className: "h-4 w-4 text-white drop-shadow" })
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: (e) => {
											e.stopPropagation();
											setPhotos(photos.filter((_, j) => j !== i));
										},
										className: "absolute top-0.5 right-0.5 h-5 w-5 rounded-full bg-black/80 grid place-items-center hover:bg-destructive transition",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(X$1, { className: "h-3 w-3" })
									})
								]
							}, i))
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mt-4",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(Label, {
									className: "text-xs uppercase tracking-widest text-muted-foreground",
									children: "Video Reel (Cloudinary Upload)"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "file",
									accept: "video/*",
									className: "mt-2 block w-full text-sm",
									onChange: (e) => setVideo(e.target.files?.[0] ?? null)
								}),
								video && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "text-xs text-gold mt-1 flex items-center gap-1",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "h-3 w-3" }),
										video.name,
										" - Ready for Cloudinary upload"
									]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs(Section, {
					title: "Vehicle Details",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-3",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
									label: "Brand",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(BrandCombobox, {
										value: f.brand,
										onChange: (v) => setF({
											...f,
											brand: v
										})
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
									label: "Model",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
										className: "bg-charcoal",
										required: true,
										value: f.model,
										onChange: (e) => setF({
											...f,
											model: e.target.value
										})
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
									label: "Year",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
										type: "number",
										className: "bg-charcoal",
										required: true,
										value: f.year,
										onChange: (e) => setF({
											...f,
											year: Number(e.target.value)
										})
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
									label: "Mileage (km)",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
										type: "number",
										className: "bg-charcoal",
										required: true,
										value: f.mileage,
										onChange: (e) => setF({
											...f,
											mileage: Number(e.target.value)
										})
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
									label: "Engine",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
										className: "bg-charcoal",
										placeholder: "e.g. 1.6 TDI",
										value: f.engine_type,
										onChange: (e) => setF({
											...f,
											engine_type: e.target.value
										})
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
									label: "Fuel Type",
									children: /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
										value: f.fuel_type,
										onValueChange: (v) => setF({
											...f,
											fuel_type: v
										}),
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(SelectTrigger, {
											className: "bg-charcoal",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(SelectValue, {})
										}), /* @__PURE__ */ import_jsx_runtime.jsx(SelectContent, { children: [
											"Diesel",
											"Essence",
											"GPL",
											"Hybrid",
											"Electrique"
										].map((x) => /* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
											value: x,
											children: x
										}, x)) })]
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
									label: "Transmission",
									children: /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
										value: f.transmission,
										onValueChange: (v) => setF({
											...f,
											transmission: v
										}),
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(SelectTrigger, {
											className: "bg-charcoal",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(SelectValue, {})
										}), /* @__PURE__ */ import_jsx_runtime.jsxs(SelectContent, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
											value: "Manuelle",
											children: "Manuelle"
										}), /* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
											value: "Automatique",
											children: "Automatique"
										})] })]
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
									label: "Wilaya",
									children: /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
										value: f.wilaya,
										onValueChange: (v) => setF({
											...f,
											wilaya: v
										}),
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(SelectTrigger, {
											className: "bg-charcoal",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(SelectValue, {})
										}), /* @__PURE__ */ import_jsx_runtime.jsx(SelectContent, {
											className: "max-h-72",
											children: WILAYAS.map((w) => /* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
												value: w,
												children: w
											}, w))
										})]
									})
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-3",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
									label: "Condition",
									children: /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
										value: f.condition,
										onValueChange: (v) => setF({
											...f,
											condition: v
										}),
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(SelectTrigger, {
											className: "bg-charcoal",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(SelectValue, {})
										}), /* @__PURE__ */ import_jsx_runtime.jsx(SelectContent, { children: [
											"New",
											"Used",
											"Certified Pre-Owned"
										].map((value) => /* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
											value,
											children: value
										}, value)) })]
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
									label: "Documents",
									children: /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
										value: f.documents_status,
										onValueChange: (v) => setF({
											...f,
											documents_status: v
										}),
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(SelectTrigger, {
											className: "bg-charcoal",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(SelectValue, {})
										}), /* @__PURE__ */ import_jsx_runtime.jsx(SelectContent, { children: [
											"Clean",
											"Pending",
											"Needs Review"
										].map((value) => /* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
											value,
											children: value
										}, value)) })]
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
									label: "Original Color",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
										className: "bg-charcoal",
										value: f.original_color,
										onChange: (e) => setF({
											...f,
											original_color: e.target.value
										}),
										placeholder: "Black"
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
									label: "Paint / Wrap",
									children: /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
										value: f.paint_condition,
										onValueChange: (v) => setF({
											...f,
											paint_condition: v
										}),
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(SelectTrigger, {
											className: "bg-charcoal",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(SelectValue, {})
										}), /* @__PURE__ */ import_jsx_runtime.jsx(SelectContent, { children: [
											"Original",
											"Repainted",
											"Wrapped"
										].map((value) => /* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
											value,
											children: value
										}, value)) })]
									})
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
							label: "Phone Number",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								className: "bg-charcoal",
								required: true,
								value: f.phone,
								onChange: (e) => setF({
									...f,
									phone: e.target.value
								}),
								placeholder: user?.phone || ""
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
							label: "Description",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
								className: "bg-charcoal min-h-[100px]",
								value: f.description,
								onChange: (e) => setF({
									...f,
									description: e.target.value
								}),
								placeholder: "Describe your vehicle..."
							})
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs(Section, {
					title: "Pricing",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex gap-4 items-center mb-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							type: "button",
							variant: f.price_type === "fixed" ? "gold" : "outline",
							size: "sm",
							onClick: () => setF({
								...f,
								price_type: "fixed"
							}),
							children: "Fixed Price"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							type: "button",
							variant: "outline",
							size: "sm",
							disabled: true,
							children: "Auction temporarily unavailable"
						})]
					}), f.price_type === "fixed" ? /* @__PURE__ */ import_jsx_runtime.jsx(Field, {
						label: "Price (DZD)",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							type: "number",
							className: "bg-charcoal",
							required: true,
							value: f.fixed_price || "",
							onChange: (e) => setF({
								...f,
								fixed_price: parseAlgerianInput(e.target.value)
							})
						})
					}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
							label: "Starting Price (DZD)",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								type: "number",
								className: "bg-charcoal",
								required: true,
								value: f.starting_price || "",
								onChange: (e) => setF({
									...f,
									starting_price: parseAlgerianInput(e.target.value)
								})
							})
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Field, {
							label: "Duration (hours)",
							children: /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
								value: String(f.auction_hours),
								onValueChange: (v) => setF({
									...f,
									auction_hours: Number(v)
								}),
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(SelectTrigger, {
									className: "bg-charcoal",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(SelectValue, {})
								}), /* @__PURE__ */ import_jsx_runtime.jsxs(SelectContent, { children: [
									/* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
										value: "24",
										children: "24 hours"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
										value: "48",
										children: "48 hours"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
										value: "72",
										children: "72 hours"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
										value: "168",
										children: "1 week"
									})
								] })]
							})
						})]
					})]
				}),
				busy && uploadProgress.total > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex justify-between text-xs",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "text-muted-foreground",
							children: [
								"Uploading to Cloudinary... (",
								uploadProgress.current,
								"/",
								uploadProgress.total,
								")"
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "text-gold",
							children: [uploadProgress.percent, "%"]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx(Progress, {
						value: uploadProgress.percent,
						className: "h-2"
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
					type: "submit",
					variant: "gold",
					size: "lg",
					className: "w-full",
					disabled: busy || photos.length === 0 || monthlyLimitReached,
					children: monthlyLimitReached ? `الحد الشهري بلوغ (${MONTHLY_LISTING_LIMIT}/${MONTHLY_LISTING_LIMIT})` : busy ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }), "Uploading..."] }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Upload, { className: "h-4 w-4 mr-2" }), "Publish Listing"] })
				})
			]
		})]
	});
}
function Section({ title, children }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		className: "premium-card rounded-xl p-4 border border-gold/20 space-y-4",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
			className: "font-display text-lg",
			children: title
		}), children]
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Label, {
		className: "text-xs uppercase tracking-widest text-muted-foreground",
		children: label
	}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "mt-1",
		children
	})] });
}
export { PostPage as component };
