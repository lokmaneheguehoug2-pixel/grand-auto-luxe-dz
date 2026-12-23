import { Mt as TriangleAlert, in as Link, nn as createLucideIcon, on as require_jsx_runtime } from "./index-Bj2UtqPW.js";
import { t as ArrowRight } from "./arrow-right-BQ9FPCIo.js";
import { t as ShieldCheck } from "./shield-check-CRcRhcso.js";
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Database = createLucideIcon("database", [
	["ellipse", {
		cx: "12",
		cy: "5",
		rx: "9",
		ry: "3",
		key: "msslwz"
	}],
	["path", {
		d: "M3 5V19A9 3 0 0 0 21 19V5",
		key: "1wlel7"
	}],
	["path", {
		d: "M3 12A9 3 0 0 0 21 12",
		key: "mv7ke4"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FileCheckCorner = createLucideIcon("file-check-corner", [
	["path", {
		d: "M10.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v6",
		key: "g5mvt7"
	}],
	["path", {
		d: "M14 2v5a1 1 0 0 0 1 1h5",
		key: "wfsgrz"
	}],
	["path", {
		d: "m14 20 2 2 4-4",
		key: "15kota"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var LockKeyhole = createLucideIcon("lock-keyhole", [
	["circle", {
		cx: "12",
		cy: "16",
		r: "1",
		key: "1au0dj"
	}],
	["rect", {
		x: "3",
		y: "10",
		width: "18",
		height: "12",
		rx: "2",
		key: "6s8ecr"
	}],
	["path", {
		d: "M7 10V7a5 5 0 0 1 10 0v3",
		key: "1pqi11"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var WalletCards = createLucideIcon("wallet-cards", [
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		key: "afitv7"
	}],
	["path", {
		d: "M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2",
		key: "4125el"
	}],
	["path", {
		d: "M3 11h3c.8 0 1.6.3 2.1.9l1.1.9c1.6 1.6 4.1 1.6 5.7 0l1.1-.9c.5-.5 1.3-.9 2.1-.9H21",
		key: "1dpki6"
	}]
]);
// src/routes/privacy.tsx?tsr-split=component
var import_jsx_runtime = require_jsx_runtime();
var sections = [
	{
		icon: ShieldCheck,
		title: "1. نطاق المنصة وهويتها",
		body: "Grand Auto Luxe هي منصة رقمية جزائرية مستقلة للإعلانات المبوبة والاشتراكات في مجال السيارات. تربط المنصة بين المشترين والبائعين والمهنيين، وتوفر أدوات لعرض المركبات والتواصل واكتشاف العروض، دون أن تكون طرفًا في عقود البيع أو الشراء."
	},
	{
		icon: TriangleAlert,
		title: "2. إخلاء المسؤولية عن الصفقات والمدفوعات",
		body: "تعمل Grand Auto Luxe حصريًا كمنصة إعلانية ووسيط تقني للتواصل. لا تتحمل المنصة أي مسؤولية قانونية أو مالية أو معنوية عن أي دفعات مسبقة أو عربون أو حجز أو تحويل مالي أو اتفاق مباشر يتم بين المستخدمين، سواء داخل المنصة أو خارجها. جميع الصفقات والمدفوعات تتم على مسؤولية الأطراف المعنية وحدهم، وعلى المستخدم التحقق من هوية الطرف الآخر والمركبة والوثائق قبل الدفع أو الالتزام."
	},
	{
		icon: WalletCards,
		title: "3. الاشتراكات والفوترة",
		body: "الاشتراكات تمنح مزايا رقمية محددة بحسب الخطة المختارة، ولا تُعد ضمانًا لإتمام أي صفقة أو بيع مركبة. يتم تفعيل الاشتراك وفق إجراءات المنصة والتحقق من الدفع، وقد تتغير المزايا أو الأسعار مع نشر إشعار مناسب. رسوم الاشتراك لا تعني أن Grand Auto Luxe تضمن جودة الإعلان أو ملاءة أي مستخدم."
	},
	{
		icon: Database,
		title: "4. تخزين البيانات والوسائط",
		body: "تتم إدارة البيانات النصية وملفات المستخدمين والملفات الشخصية ومعلومات الاشتراك وحالات التطبيق بشكل آمن عبر Firebase (Firestore وRealtime Database وخدمات Firebase ذات الصلة). تُرفع الصور والفيديوهات والـ Reels وتُخزن وتُعالج عبر Cloudinary فقط."
	},
	{
		icon: LockKeyhole,
		title: "5. حماية البيانات وأمن الحساب",
		body: "نطبق ممارسات معقولة لحماية البيانات من الوصول غير المصرح به، ونستخدم صلاحيات الوصول المناسبة ونقلًا آمنًا للبيانات حيثما أمكن. يلتزم المستخدم بالحفاظ على سرية كلمة المرور، وعدم مشاركتها، وتسجيل الخروج من الأجهزة المشتركة، وإبلاغنا فورًا عند الاشتباه في استخدام الحساب. لا تطلب Grand Auto Luxe كلمة المرور عبر الرسائل أو الهاتف."
	},
	{
		icon: FileCheckCorner,
		title: "6. حقوق المستخدم وإدارة الحساب",
		body: "يحق للمستخدم الاطلاع على بياناته المتاحة في الحساب وتحديثها وتصحيحها، وطلب إيقاف الحساب أو حذفه وفق المتطلبات القانونية والاحتياجات التشغيلية. قد نحتفظ بسجلات لازمة للأمن، ومنع الاحتيال، وتسوية النزاعات، والالتزامات القانونية. لا تنشر معلومات شخصية أو وثائق حساسة في إعلان عام أو في محادثة مع طرف غير موثوق."
	}
];
function PrivacyPage() {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("main", {
		dir: "rtl",
		className: "min-h-screen bg-background text-foreground",
		style: { fontFamily: "'Noto Sans Arabic', sans-serif" },
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
			className: "relative overflow-hidden border-b border-gold/15 bg-charcoal/60 px-4 pb-14 pt-16 sm:px-6",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-gold/10 blur-3xl" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "relative mx-auto max-w-4xl",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
						to: "/",
						className: "mb-8 inline-flex items-center gap-2 text-sm text-gold transition-colors hover:text-gold/80",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "h-4 w-4" }), " العودة إلى Grand Auto Luxe"]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold",
						children: "Grand Auto Luxe · الجزائر"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
						className: "text-4xl font-bold leading-tight text-white sm:text-6xl",
						children: "سياسة الخصوصية وإخلاء المسؤولية"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-5 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg",
						children: "توضح هذه الصفحة كيفية إدارة البيانات وحدود مسؤولية المنصة وحقوق المستخدمين عند استخدام سوق السيارات والإعلانات والاشتراكات."
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-6 text-xs text-muted-foreground/70",
						children: "آخر تحديث: 22 أكتوبر 2026"
					})
				]
			})]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
			className: "mx-auto max-w-4xl space-y-5 px-4 py-10 sm:px-6 sm:py-14",
			children: [
				sections.map(({ icon: Icon, title, body }) => /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
					className: "rounded-2xl border border-white/10 bg-charcoal/35 p-5 shadow-xl shadow-black/10 sm:p-7",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mb-4 flex items-center gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-gold/10 text-gold",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Icon, {
								className: "h-5 w-5",
								"aria-hidden": "true"
							})
						}), /* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "text-xl font-semibold text-white sm:text-2xl",
							children: title
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-sm leading-8 text-muted-foreground sm:text-base",
						children: body
					})]
				}, title)),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-2xl border border-gold/30 bg-gold/10 p-5 text-sm leading-8 text-white/80 sm:p-7",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
						className: "text-gold",
						children: "تنبيه مهم:"
					}), " لا ترسل أي مبلغ أو وثيقة أصلية أو بيانات بنكية إلى مستخدم آخر قبل التحقق المستقل من هويته ومعلومات المركبة. استخدامك للمنصة يعني اطلاعك على هذه الشروط وقبولك لمسؤوليتك عن قراراتك وتعاملك المباشر."]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-center sm:flex-row sm:text-right",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs leading-6 text-muted-foreground",
						children: "للاقتراحات أو الاستفسارات، استخدم قنوات خدمة العملاء الموجودة أسفل الموقع."
					}), /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
						to: "/plans",
						className: "inline-flex items-center gap-2 rounded-lg border border-gold/40 px-4 py-2 text-sm font-medium text-gold transition-colors hover:bg-gold/10",
						children: ["استكشف الاشتراكات ", /* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "h-4 w-4" })]
					})]
				})
			]
		})]
	});
}
export { PrivacyPage as component };
