import { $t as Crown, D as Dialog, Lt as Sparkles, O as DialogContent, at as toast, cn as require_react, in as Link, ln as __toESM, nn as createLucideIcon, on as require_jsx_runtime, wt as Button, y as SUBSCRIPTION_PLANS } from "./index-Bj2UtqPW.js";
import { t as ArrowRight } from "./arrow-right-BQ9FPCIo.js";
import { t as Copy } from "./copy-Yu-Mvi8k.js";
import { t as Check } from "./check-BNZ-nzem.js";
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Building2 = createLucideIcon("building-2", [
	["path", {
		d: "M10 12h4",
		key: "a56b0p"
	}],
	["path", {
		d: "M10 8h4",
		key: "1sr2af"
	}],
	["path", {
		d: "M14 21v-3a2 2 0 0 0-4 0v3",
		key: "1rgiei"
	}],
	["path", {
		d: "M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2",
		key: "secmi2"
	}],
	["path", {
		d: "M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16",
		key: "16ra0t"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Zap = createLucideIcon("zap", [["path", {
	d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
	key: "1xq2db"
}]]);
// src/components/PremiumPaywallModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var CCP_DETAILS = {
	beneficiary: "HEGUEHOUG LOKMANE CHAOUKI",
	rip: "007 99999 0043958063 39",
	account: "0043958063",
	key: "39"
};
var PLAN_IDS = Object.keys(SUBSCRIPTION_PLANS);
var PLAN_FEATURES = {
	"individual-monthly": ["حتى 30 صورة لكل إعلان", "تفعيل بعد مراجعة الدفع"],
	"showroom-monthly": ["ملف معرض وإدارة المخزون", "التوثيق بعد مراجعة الإدارة"]
};
function normalizePlanId(value) {
	return value && Object.prototype.hasOwnProperty.call(SUBSCRIPTION_PLANS, value) ? value : "individual-monthly";
}
function PremiumPaywallModal({ open, onOpenChange, reason, selectedPlan: initialPlan }) {
	const [copiedField, setCopiedField] = import_react.useState(null);
	const [planId, setPlanId] = import_react.useState(normalizePlanId(initialPlan));
	import_react.useEffect(() => {
		if (open) setPlanId(normalizePlanId(initialPlan));
	}, [initialPlan, open]);
	const copy = (text, field) => {
		navigator.clipboard.writeText(text);
		setCopiedField(field);
		toast.success("Copied");
		setTimeout(() => setCopiedField(null), 1500);
	};
	const plan = SUBSCRIPTION_PLANS[planId];
	plan.tier;
	return /* @__PURE__ */ import_jsx_runtime.jsx(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ import_jsx_runtime.jsx(DialogContent, {
			className: "bg-black border-gold/60 max-w-lg p-0 max-h-[90dvh] overflow-y-auto",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "relative",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(circle_at_30%_0%,rgba(212,175,55,0.25),transparent_60%),radial-gradient(circle_at_80%_100%,rgba(212,175,55,0.18),transparent_55%)]" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "relative p-6",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-3 mb-4",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "h-12 w-12 rounded-xl gold-gradient grid place-items-center shrink-0 gold-glow",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Crown, { className: "h-6 w-6 text-gold-foreground" })
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "text-[10px] uppercase tracking-[0.25em] text-gold",
								children: "Premium Required"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "font-display text-2xl gold-shine",
								children: "Activate to Publish"
							})] })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm text-white/80 leading-relaxed",
							children: reason ?? "للنشر على GRAND Auto Luxe (إعلان أو ريلز) يجب تفعيل اشتراكك الفاخر."
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "mt-5 grid grid-cols-2 gap-3",
							children: PLAN_IDS.map((id) => {
								const option = SUBSCRIPTION_PLANS[id];
								const OptionIcon = option.tier === "dealer" ? Building2 : Zap;
								const isSelected = planId === id;
								return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									type: "button",
									"aria-pressed": isSelected,
									onClick: () => setPlanId(id),
									className: `rounded-xl border p-3 text-left transition ${isSelected ? "border-gold bg-gold/10 gold-glow" : "border-white/10 bg-black/40 hover:border-gold/30"}`,
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-center gap-2 mb-1",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(OptionIcon, { className: `h-4 w-4 ${isSelected ? "text-gold" : "text-white/60"}` }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-xs font-medium text-white",
												children: option.nameEn
											})]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "text-[10px] text-gold/70 mb-2",
											children: [
												option.name,
												" · ",
												option.period
											]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "text-sm font-semibold text-white",
											children: [option.price.toLocaleString(), " DZD"]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("ul", {
											className: "mt-2 space-y-1",
											children: PLAN_FEATURES[id].map((feature) => /* @__PURE__ */ import_jsx_runtime.jsxs("li", {
												className: "text-[10px] text-white/60 flex items-start gap-1",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "h-2.5 w-2.5 text-gold/60 shrink-0 mt-0.5" }), feature]
											}, feature))
										})
									]
								}, id);
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "mt-4 text-center",
							children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-baseline justify-center gap-2",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-display text-3xl gold-shine",
										children: plan.price.toLocaleString()
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-white/60 text-sm",
										children: "DZD"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "text-white/40 text-xs",
										children: ["/ ", plan.period]
									})
								]
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mt-5 rounded-xl border border-gold/30 bg-black/50 p-4 space-y-2",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-[10px] uppercase tracking-widest text-gold/80 mb-2",
									children: "معلومات الدفع CCP"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									onClick: () => copy(CCP_DETAILS.beneficiary, "beneficiary"),
									className: "w-full flex items-center justify-between text-left rounded-lg px-2 py-1.5 hover:bg-gold-soft/20 transition",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "text-[10px] uppercase tracking-widest text-white/50",
										children: "Beneficiary"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "font-mono text-sm text-white",
										children: CCP_DETAILS.beneficiary
									})] }), copiedField === "beneficiary" ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "h-4 w-4 text-gold" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Copy, { className: "h-4 w-4 text-gold/60" })]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									onClick: () => copy(CCP_DETAILS.rip, "rip"),
									className: "w-full flex items-center justify-between text-left rounded-lg px-2 py-1.5 hover:bg-gold-soft/20 transition",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "text-[10px] uppercase tracking-widest text-white/50",
										children: "RIP"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "font-mono text-sm text-white",
										children: CCP_DETAILS.rip
									})] }), copiedField === "rip" ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "h-4 w-4 text-gold" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Copy, { className: "h-4 w-4 text-gold/60" })]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									onClick: () => copy(`${CCP_DETAILS.account}/${CCP_DETAILS.key}`, "account"),
									className: "w-full flex items-center justify-between text-left rounded-lg px-2 py-1.5 hover:bg-gold-soft/20 transition",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "text-[10px] uppercase tracking-widest text-white/50",
										children: "CCP Account / Key"
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "font-mono text-sm text-white",
										children: [
											CCP_DETAILS.account,
											" / ",
											CCP_DETAILS.key
										]
									})] }), copiedField === "account" ? /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "h-4 w-4 text-gold" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Copy, { className: "h-4 w-4 text-gold/60" })]
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							asChild: true,
							variant: "gold",
							className: "w-full mt-5 h-12",
							children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
								to: "/checkout",
								state: (previous) => ({
									...previous,
									plan: planId
								}),
								onClick: () => onOpenChange(false),
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "h-4 w-4 mr-2" }),
									"رفع وصل الدفع · Continue ",
									/* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "h-4 w-4 ml-2" })
								]
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-[10px] text-white/40 text-center mt-3",
							children: "يتم تفعيل الاشتراك بعد مراجعة وصل الدفع يدويًا."
						})
					]
				})]
			})
		})
	});
}
export { Zap as n, Building2 as r, PremiumPaywallModal as t };
