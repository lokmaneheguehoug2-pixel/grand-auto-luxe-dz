import { s as __toESM } from "../_runtime.mjs";
import { c as Link, l as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { A as useAuth, F as Button, o as Input } from "./router-DYyjCDg-.mjs";
import { t as Label } from "./label-CDu1e7iO.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-CD99mKRq.mjs";
import { Tt as CircleAlert, q as Loader } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/auth-IMkCRrb4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TRANSLATIONS = {
	ar: {
		title: "الدخول إلى سوق السيارات الفاخرة الجزائري.",
		subtitle: "اكتشف إعلانات السيارات وتواصل مباشرة مع البائعين في مختلف ولايات الجزائر.",
		membership: "العضوية",
		signin: "تسجيل الدخول",
		signup: "إنشاء حساب",
		phone: "رقم الهاتف",
		email: "البريد الإلكتروني",
		loginIdentifier: "رقم الهاتف أو البريد الإلكتروني",
		password: "كلمة السر",
		forgotPassword: "نسيت كلمة السر؟",
		resetTitle: "استعادة كلمة السر",
		resetDescription: "أدخل بريدك الإلكتروني للحصول على رابط إعادة تعيين كلمة السر.",
		sendReset: "إرسال رابط الاستعادة",
		resetSent: "إذا كان هناك حساب مرتبط بهذا البريد، ستصلك رسالة تحتوي على رابط الاستعادة. تحقق من البريد غير المرغوب فيه أيضاً.",
		resetError: "تعذر إرسال الطلب الآن. حاول مرة أخرى لاحقاً.",
		backToSignIn: "العودة إلى تسجيل الدخول",
		firstName: "الاسم",
		lastName: "اللقب",
		emailOptional: "البريد الإلكتروني (اختياري لاستعادة كلمة السر)",
		serviceUnavailable: "خدمة تسجيل الدخول غير متصلة حالياً. يرجى إضافة VITE_FIREBASE_API_KEY في Settings > Secrets.",
		invalid: "رقم الهاتف/البريد الإلكتروني أو كلمة السر غير صحيحة.",
		resetPhoneHint: "استعادة كلمة السر عبر الرابط متاحة للحسابات المسجلة ببريد إلكتروني.",
		alreadyRegistered: "هذا الرقم أو البريد الإلكتروني مسجل بحساب آخر. جرّب تسجيل الدخول.",
		profileFailed: "تم إنشاء حساب الدخول، لكن تعذر إعداد الملف. تواصل مع الإدارة قبل المتابعة.",
		startTrial: "ابدأ تجربة مجانية 3 أيام",
		trialNote: "باستمرارك، توافق على الشروط. التجربة صالحة 72 ساعة.",
		welcome: "مرحباً بعودتك.",
		welcomeNew: "مرحباً بك في GRAND Auto Luxe. بدأت تجربتك المجانية.",
		adminAccess: "تم منح صلاحيات المدير.",
		legacyNotice: "يمكنك تسجيل الدخول برقم الهاتف مع كلمة السر، أو بالبريد الإلكتروني (Gmail) مع كلمة السر."
	},
	en: {
		title: "Enter the premium Algerian auto market.",
		subtitle: "Browse vehicle listings and contact sellers directly across Algeria.",
		membership: "Membership",
		signin: "Sign In",
		signup: "Create Account",
		phone: "Phone Number",
		email: "Email address",
		loginIdentifier: "Phone number or email",
		password: "Password",
		forgotPassword: "Forgot password?",
		resetTitle: "Reset your password",
		resetDescription: "Enter your email address and we’ll send you a password reset link.",
		sendReset: "Send reset link",
		resetSent: "If an account exists for this email, you’ll receive a reset link. Please check your spam folder too.",
		resetError: "Unable to process your request right now. Please try again later.",
		backToSignIn: "Back to sign in",
		firstName: "First Name",
		lastName: "Last Name",
		emailOptional: "Email (optional for password reset)",
		serviceUnavailable: "Sign-in service is currently unavailable. Please add VITE_FIREBASE_API_KEY in Settings > Secrets.",
		invalid: "Invalid phone number/email or password.",
		resetPhoneHint: "Password reset links are available for accounts registered with an email address.",
		alreadyRegistered: "This phone number or email is already registered. Try signing in.",
		profileFailed: "Your sign-in account was created, but its profile could not be set up. Contact the administrator before continuing.",
		startTrial: "Start 3-Day Free Trial",
		trialNote: "By signing up you agree to our terms. Trial valid for 72 hours.",
		welcome: "Welcome back.",
		welcomeNew: "Welcome to GRAND Auto Luxe. Your 3-day free trial has started.",
		adminAccess: "Admin access granted.",
		legacyNotice: "You can sign in with your phone number and password, or with your email address (Gmail) and password."
	},
	fr: {
		title: "Accédez au marché automobile algérien premium.",
		subtitle: "Parcourez les annonces de véhicules et contactez directement les vendeurs en Algérie.",
		membership: "Adhésion",
		signin: "Connexion",
		signup: "Créer un compte",
		phone: "Numéro de téléphone",
		email: "Adresse e-mail",
		loginIdentifier: "Téléphone ou adresse e-mail",
		password: "Mot de passe",
		forgotPassword: "Mot de passe oublié ?",
		resetTitle: "Réinitialiser le mot de passe",
		resetDescription: "Saisissez votre adresse e-mail pour recevoir un lien de réinitialisation.",
		sendReset: "Envoyer le lien",
		resetSent: "Si un compte existe pour cette adresse, vous recevrez un lien. Vérifiez aussi vos courriers indésirables.",
		resetError: "Impossible de traiter votre demande pour le moment. Veuillez réessayer plus tard.",
		backToSignIn: "Retour à la connexion",
		firstName: "Prénom",
		lastName: "Nom",
		emailOptional: "E-mail (optionnel pour la réinitialisation)",
		serviceUnavailable: "Le service de connexion est indisponible. Ajoutez VITE_FIREBASE_API_KEY dans Settings > Secrets.",
		invalid: "Numéro/e-mail ou mot de passe invalide.",
		resetPhoneHint: "La réinitialisation par lien est disponible pour les comptes enregistrés avec une adresse e-mail.",
		alreadyRegistered: "Ce numéro ou cet e-mail est déjà enregistré. Essayez de vous connecter.",
		profileFailed: "Votre compte a été créé, mais son profil n’a pas pu être configuré. Contactez l’administrateur avant de continuer.",
		startTrial: "Commencer l'essai gratuit de 3 jours",
		trialNote: "En vous inscrivant, vous acceptez les termes. Essai valable 72h.",
		welcome: "Bienvenue.",
		welcomeNew: "Bienvenue sur GRAND Auto Luxe. Votre essai gratuit de 3 jours a commencé.",
		adminAccess: "Accès administrateur accordé.",
		legacyNotice: "Vous pouvez vous connecter avec votre numéro de téléphone et mot de passe, ou avec votre adresse e-mail (Gmail) et mot de passe."
	}
};
function AuthPage() {
	const [lang, setLang] = import_react.useState("ar");
	const t = TRANSLATIONS[lang];
	const isRtl = lang === "ar";
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "min-h-screen grid lg:grid-cols-2",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "relative hidden lg:flex flex-col justify-between p-12 bg-charcoal overflow-hidden",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(212,175,55,0.25),transparent_50%)]" }),
				/* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
					to: "/",
					className: "relative flex items-center gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("img", {
						src: "/my-logo.png.PNG",
						alt: "GRAND Auto Luxe",
						className: "h-12 w-12 rounded-lg object-contain"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "font-display text-xl",
						children: /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "gold-text",
							children: "GRAND Auto Luxe"
						})
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "relative",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "text-xs uppercase tracking-[0.3em] text-gold mb-4",
							children: t.membership
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("h1", {
							className: "font-display text-5xl leading-tight mb-4",
							children: [
								t.title.split("premium")[0],
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "gold-text",
									children: "premium"
								}),
								t.title.split("premium")[1]
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-muted-foreground max-w-md",
							children: t.subtitle
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "relative text-xs text-muted-foreground",
					children: "Vehicles only · No real estate · No electronics"
				})
			]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex flex-col items-center justify-center p-6 sm:p-12",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "flex items-center justify-end w-full max-w-md mb-6",
				children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "inline-flex rounded-full border border-gold/30 bg-black/50 p-1",
					children: [
						"ar",
						"en",
						"fr"
					].map((l) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						onClick: () => setLang(l),
						className: `px-3 py-1.5 rounded-full text-xs transition ${lang === l ? "bg-gold text-black" : "text-white/60 hover:text-white"}`,
						children: l === "ar" ? "العربية" : l === "en" ? "English" : "Français"
					}, l))
				})
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "w-full max-w-md",
				dir: isRtl ? "rtl" : "ltr",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Tabs, {
					defaultValue: "signin",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs(TabsList, {
							className: "grid grid-cols-2 mb-6 bg-charcoal border border-border",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(TabsTrigger, {
								value: "signin",
								className: "data-[state=active]:bg-gold data-[state=active]:text-gold-foreground",
								children: t.signin
							}), /* @__PURE__ */ import_jsx_runtime.jsx(TabsTrigger, {
								value: "signup",
								className: "data-[state=active]:bg-gold data-[state=active]:text-gold-foreground",
								children: t.signup
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(TabsContent, {
							value: "signin",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(SignIn, { t })
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(TabsContent, {
							value: "signup",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(SignUp, { t })
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-5 text-sm text-muted-foreground",
					children: t.legacyNotice
				})]
			})]
		})]
	});
}
function SignIn({ t }) {
	const navigate = useNavigate();
	const { signIn, resetPassword } = useAuth();
	const [email, setEmail] = import_react.useState("");
	const [password, setPassword] = import_react.useState("");
	const [loading, setLoading] = import_react.useState(false);
	const [err, setErr] = import_react.useState(null);
	const [recovering, setRecovering] = import_react.useState(false);
	const [resetSent, setResetSent] = import_react.useState(false);
	const [resetError, setResetError] = import_react.useState(false);
	const submit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setErr(null);
		try {
			if ((await signIn(email, password)).isAdmin) {
				toast.success(t.adminAccess);
				navigate({ to: "/admin" });
			} else {
				toast.success(t.welcome);
				navigate({ to: "/" });
			}
		} catch (error) {
			const msg = error instanceof Error ? error.message : "";
			if (msg.includes("service-unavailable")) setErr(t.serviceUnavailable);
			else if (msg.includes("invalid-identifier") || msg.includes("user-not-found") || msg.includes("wrong-password") || msg.includes("invalid-credential")) setErr(t.invalid);
			else setErr(t.invalid);
		} finally {
			setLoading(false);
		}
	};
	const submitReset = async (e) => {
		e.preventDefault();
		setLoading(true);
		setResetError(false);
		setResetSent(false);
		try {
			if (!email.trim().includes("@")) {
				setResetError(true);
				return;
			}
			await resetPassword(email);
			setResetSent(true);
		} catch {
			setResetError(true);
		} finally {
			setLoading(false);
		}
	};
	if (recovering) return /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
		onSubmit: submitReset,
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "text-xl font-semibold",
					children: t.resetTitle
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-sm text-muted-foreground",
					children: t.resetDescription
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Label, {
				htmlFor: "reset-email",
				className: "text-xs uppercase tracking-widest text-muted-foreground",
				children: t.email
			}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
				id: "reset-email",
				type: "email",
				autoComplete: "email",
				className: "mt-1.5 bg-charcoal border-border",
				value: email,
				onChange: (e) => setEmail(e.target.value),
				required: true
			})] }),
			resetSent && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				role: "status",
				className: "text-sm text-foreground",
				children: t.resetSent
			}),
			resetError && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				role: "alert",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(ErrorBox, { children: t.resetError })
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
				variant: "gold",
				className: "w-full h-11",
				disabled: loading,
				children: [
					loading && /* @__PURE__ */ import_jsx_runtime.jsx(Loader, {
						"data-icon": "inline-start",
						className: "animate-spin"
					}),
					" ",
					t.sendReset
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
				type: "button",
				variant: "ghost",
				onClick: () => {
					setRecovering(false);
					setResetSent(false);
					setResetError(false);
				},
				disabled: loading,
				children: t.backToSignIn
			})
		]
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
		onSubmit: submit,
		className: "space-y-4",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Label, {
				htmlFor: "signin-identifier",
				className: "text-xs uppercase tracking-widest text-muted-foreground",
				children: t.loginIdentifier
			}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
				id: "signin-identifier",
				type: "text",
				inputMode: "email",
				autoComplete: "username",
				dir: "ltr",
				placeholder: "0781606765 / email@example.com",
				className: "mt-1.5 bg-charcoal border-border",
				value: email,
				onChange: (e) => setEmail(e.target.value),
				required: true
			})] }),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Label, {
				htmlFor: "signin-password",
				className: "text-xs uppercase tracking-widest text-muted-foreground",
				children: t.password
			}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
				id: "signin-password",
				autoComplete: "current-password",
				type: "password",
				dir: "ltr",
				className: "mt-1.5 bg-charcoal border-border",
				value: password,
				onChange: (e) => setPassword(e.target.value),
				required: true
			})] }),
			err && /* @__PURE__ */ import_jsx_runtime.jsx(ErrorBox, { children: err }),
			/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
				variant: "gold",
				className: "w-full h-11",
				disabled: loading,
				children: [
					loading && /* @__PURE__ */ import_jsx_runtime.jsx(Loader, { className: "h-4 w-4 animate-spin" }),
					" ",
					t.signin
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
				type: "button",
				variant: "ghost",
				className: "w-full",
				onClick: () => {
					setErr(null);
					setRecovering(true);
				},
				children: t.forgotPassword
			})
		]
	});
}
function SignUp({ t }) {
	const navigate = useNavigate();
	const { signUp } = useAuth();
	const [f, setF] = import_react.useState({
		first_name: "",
		last_name: "",
		phone: "",
		email: "",
		password: ""
	});
	const [loading, setLoading] = import_react.useState(false);
	const [err, setErr] = import_react.useState(null);
	const submit = async (e) => {
		e.preventDefault();
		setLoading(true);
		setErr(null);
		try {
			await signUp(f.email, f.password, {
				first_name: f.first_name,
				last_name: f.last_name,
				phone: f.phone
			});
			toast.success(t.welcomeNew);
			navigate({ to: "/" });
		} catch (error) {
			const msg = error instanceof Error ? error.message : "";
			if (msg.includes("service-unavailable")) setErr(t.serviceUnavailable);
			else if (msg.includes("profile-setup-failed")) setErr(t.profileFailed);
			else if (msg.includes("email-already-in-use") || msg.includes("already")) setErr(t.alreadyRegistered);
			else setErr(t.invalid);
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
		onSubmit: submit,
		className: "space-y-3",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-2 gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
					label: t.firstName,
					children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
						className: "bg-charcoal border-border",
						required: true,
						value: f.first_name,
						onChange: (e) => setF({
							...f,
							first_name: e.target.value
						})
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsx(Field, {
					label: t.lastName,
					children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
						className: "bg-charcoal border-border",
						required: true,
						value: f.last_name,
						onChange: (e) => setF({
							...f,
							last_name: e.target.value
						})
					})
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
				label: t.phone,
				children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
					type: "tel",
					inputMode: "tel",
					dir: "ltr",
					className: "bg-charcoal border-border",
					required: true,
					placeholder: "0550 000 000",
					value: f.phone,
					onChange: (e) => setF({
						...f,
						phone: e.target.value
					})
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
				label: t.emailOptional,
				children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
					type: "email",
					autoComplete: "email",
					dir: "ltr",
					className: "bg-charcoal border-border",
					value: f.email,
					onChange: (e) => setF({
						...f,
						email: e.target.value
					})
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
				label: t.password,
				children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
					autoComplete: "new-password",
					type: "password",
					className: "bg-charcoal border-border",
					required: true,
					minLength: 6,
					value: f.password,
					onChange: (e) => setF({
						...f,
						password: e.target.value
					})
				})
			}),
			err && /* @__PURE__ */ import_jsx_runtime.jsx(ErrorBox, { children: err }),
			/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
				variant: "gold",
				className: "w-full h-11",
				disabled: loading,
				children: [
					loading && /* @__PURE__ */ import_jsx_runtime.jsx(Loader, { className: "h-4 w-4 animate-spin" }),
					" ",
					t.startTrial
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-[11px] text-muted-foreground text-center",
				children: t.trialNote
			})
		]
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("label", {
		className: "flex flex-col gap-1.5",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
			className: "text-xs uppercase tracking-widest text-muted-foreground",
			children: label
		}), children]
	});
}
function ErrorBox({ children }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "flex items-start gap-3 rounded-lg border border-destructive/60 bg-destructive/10 p-3 text-sm text-destructive-foreground",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleAlert, { className: "h-4 w-4 text-destructive mt-0.5 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "text-destructive font-medium",
			children
		})]
	});
}
export { AuthPage as component };
