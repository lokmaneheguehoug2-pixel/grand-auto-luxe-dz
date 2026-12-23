import { s as __toESM } from "../_runtime.mjs";
import { c as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as DialogContent, F as Button, S as Dialog, m as SUBSCRIPTION_PLANS } from "./router-DYyjCDg-.mjs";
import { Ht as ArrowRight, Lt as Building2, bt as Copy, jt as Check, n as Zap, vt as Crown, y as Sparkles } from "../_libs/lucide-react.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/PremiumPaywallModal-B4Vmw0S-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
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
export { PremiumPaywallModal as t };
