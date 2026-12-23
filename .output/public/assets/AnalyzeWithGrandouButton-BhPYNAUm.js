import { at as toast, en as Bot, nn as createLucideIcon, on as require_jsx_runtime } from "./index-Bj2UtqPW.js";
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Share2 = createLucideIcon("share-2", [
	["circle", {
		cx: "18",
		cy: "5",
		r: "3",
		key: "gq8acd"
	}],
	["circle", {
		cx: "6",
		cy: "12",
		r: "3",
		key: "w7nqdw"
	}],
	["circle", {
		cx: "18",
		cy: "19",
		r: "3",
		key: "1xt0gg"
	}],
	["line", {
		x1: "8.59",
		x2: "15.42",
		y1: "13.51",
		y2: "17.49",
		key: "47mynk"
	}],
	["line", {
		x1: "15.41",
		x2: "8.59",
		y1: "6.51",
		y2: "10.49",
		key: "1n3mei"
	}]
]);
// src/components/ShareButton.tsx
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
// src/components/AnalyzeWithGrandouButton.tsx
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
