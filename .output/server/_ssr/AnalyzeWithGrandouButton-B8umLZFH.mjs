import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { Rt as Bot, S as Share2 } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
// node_modules/.nitro/vite/services/ssr/assets/AnalyzeWithGrandouButton-B8umLZFH.js
var import_jsx_runtime = require_jsx_runtime();
function ShareButton({ title, text, path, className = "" }) {
	const share = async (event) => {
		event.preventDefault();
		event.stopPropagation();
		const url = new URL(path, window.location.origin).toString();
		try {
			if (navigator.share) await navigator.share({
				title,
				text: text ?? title,
				url
			});
			else {
				await navigator.clipboard.writeText(url);
				toast.success("تم نسخ رابط المشاركة");
			}
		} catch (error) {
			if (error instanceof DOMException && error.name === "AbortError") return;
			toast.error("تعذرت المشاركة، حاول مرة أخرى");
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
		type: "button",
		onClick: share,
		"aria-label": `مشاركة ${title}`,
		className: `inline-flex min-h-8 items-center justify-center gap-1.5 rounded-lg border border-border/70 bg-card/60 px-2.5 text-xs text-muted-foreground transition-colors hover:border-gold/50 hover:text-gold active:scale-95 ${className}`,
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(Share2, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "مشاركة" })]
	});
}
function AnalyzeWithGrandouButton({ listing, className = "" }) {
	const analyze = (event) => {
		event.preventDefault();
		event.stopPropagation();
		window.dispatchEvent(new CustomEvent("grandou:analyze-listing", { detail: { prompt: `حلّل هذا المنشور والسيارة في الجزائر واذكر السعر التقريبي ونقاط الفحص:\n${listing}` } }));
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
		type: "button",
		onClick: analyze,
		"aria-label": "حلّل المنشور مع Grandou",
		className: `inline-flex min-h-8 items-center justify-center gap-1.5 rounded-lg border border-gold/50 bg-gold/5 px-2.5 text-xs font-medium text-gold transition-colors hover:bg-gold/15 active:scale-95 ${className}`,
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(Bot, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "تحليل Grandou" })]
	});
}
export { ShareButton as n, AnalyzeWithGrandouButton as t };
