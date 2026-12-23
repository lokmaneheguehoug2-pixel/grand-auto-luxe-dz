import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Loader as Loader2, CircleAlert as AlertCircle } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Sign in · GRAND Auto Luxe" }] }),
  component: AuthPage,
});

type Lang = "ar" | "en" | "fr";

const TRANSLATIONS: Record<Lang, Record<string, string>> = {
  ar: {
    title: "الدخول إلى سوق السيارات الفاخرة الجزائري.",
    subtitle:
      "اكتشف إعلانات السيارات وتواصل مباشرة مع البائعين في مختلف ولايات الجزائر.",
    membership: "العضوية",
    signin: "تسجيل الدخول",
    signup: "إنشاء حساب",
    phone: "رقم الهاتف",
    email: "البريد الإلكتروني",
    loginIdentifier: "رقم الهاتف أو البريد الإلكتروني",
    password: "كلمة السر",
    forgotPassword: "نسيت كلمة السر؟",
    resetTitle: "استعادة كلمة السر",
    resetDescription:
      "أدخل بريدك الإلكتروني للحصول على رابط إعادة تعيين كلمة السر.",
    sendReset: "إرسال رابط الاستعادة",
    resetSent:
      "إذا كان هناك حساب مرتبط بهذا البريد، ستصلك رسالة تحتوي على رابط الاستعادة. تحقق من البريد غير المرغوب فيه أيضاً.",
    resetError: "تعذر إرسال الطلب الآن. حاول مرة أخرى لاحقاً.",
    backToSignIn: "العودة إلى تسجيل الدخول",
    firstName: "الاسم",
    lastName: "اللقب",
    emailOptional: "البريد الإلكتروني (اختياري لاستعادة كلمة السر)",
    serviceUnavailable:
      "خدمة تسجيل الدخول غير متصلة حالياً. يرجى إضافة VITE_FIREBASE_API_KEY في Settings > Secrets.",
    invalid: "رقم الهاتف/البريد الإلكتروني أو كلمة السر غير صحيحة.",
    resetPhoneHint:
      "استعادة كلمة السر عبر الرابط متاحة للحسابات المسجلة ببريد إلكتروني.",
    alreadyRegistered:
      "هذا الرقم أو البريد الإلكتروني مسجل بحساب آخر. جرّب تسجيل الدخول.",
    profileFailed:
      "تم إنشاء حساب الدخول، لكن تعذر إعداد الملف. تواصل مع الإدارة قبل المتابعة.",
    startTrial: "ابدأ تجربة مجانية 3 أيام",
    trialNote: "باستمرارك، توافق على الشروط. التجربة صالحة 72 ساعة.",
    welcome: "مرحباً بعودتك.",
    welcomeNew: "مرحباً بك في GRAND Auto Luxe. بدأت تجربتك المجانية.",
    adminAccess: "تم منح صلاحيات المدير.",
    legacyNotice:
      "يمكنك تسجيل الدخول برقم الهاتف مع كلمة السر، أو بالبريد الإلكتروني (Gmail) مع كلمة السر.",
  },
  en: {
    title: "Enter the premium Algerian auto market.",
    subtitle:
      "Browse vehicle listings and contact sellers directly across Algeria.",
    membership: "Membership",
    signin: "Sign In",
    signup: "Create Account",
    phone: "Phone Number",
    email: "Email address",
    loginIdentifier: "Phone number or email",
    password: "Password",
    forgotPassword: "Forgot password?",
    resetTitle: "Reset your password",
    resetDescription:
      "Enter your email address and we’ll send you a password reset link.",
    sendReset: "Send reset link",
    resetSent:
      "If an account exists for this email, you’ll receive a reset link. Please check your spam folder too.",
    resetError:
      "Unable to process your request right now. Please try again later.",
    backToSignIn: "Back to sign in",
    firstName: "First Name",
    lastName: "Last Name",
    emailOptional: "Email (optional for password reset)",
    serviceUnavailable:
      "Sign-in service is currently unavailable. Please add VITE_FIREBASE_API_KEY in Settings > Secrets.",
    invalid: "Invalid phone number/email or password.",
    resetPhoneHint:
      "Password reset links are available for accounts registered with an email address.",
    alreadyRegistered:
      "This phone number or email is already registered. Try signing in.",
    profileFailed:
      "Your sign-in account was created, but its profile could not be set up. Contact the administrator before continuing.",
    startTrial: "Start 3-Day Free Trial",
    trialNote:
      "By signing up you agree to our terms. Trial valid for 72 hours.",
    welcome: "Welcome back.",
    welcomeNew:
      "Welcome to GRAND Auto Luxe. Your 3-day free trial has started.",
    adminAccess: "Admin access granted.",
    legacyNotice:
      "You can sign in with your phone number and password, or with your email address (Gmail) and password.",
  },
  fr: {
    title: "Accédez au marché automobile algérien premium.",
    subtitle:
      "Parcourez les annonces de véhicules et contactez directement les vendeurs en Algérie.",
    membership: "Adhésion",
    signin: "Connexion",
    signup: "Créer un compte",
    phone: "Numéro de téléphone",
    email: "Adresse e-mail",
    loginIdentifier: "Téléphone ou adresse e-mail",
    password: "Mot de passe",
    forgotPassword: "Mot de passe oublié ?",
    resetTitle: "Réinitialiser le mot de passe",
    resetDescription:
      "Saisissez votre adresse e-mail pour recevoir un lien de réinitialisation.",
    sendReset: "Envoyer le lien",
    resetSent:
      "Si un compte existe pour cette adresse, vous recevrez un lien. Vérifiez aussi vos courriers indésirables.",
    resetError:
      "Impossible de traiter votre demande pour le moment. Veuillez réessayer plus tard.",
    backToSignIn: "Retour à la connexion",
    firstName: "Prénom",
    lastName: "Nom",
    emailOptional: "E-mail (optionnel pour la réinitialisation)",
    serviceUnavailable:
      "Le service de connexion est indisponible. Ajoutez VITE_FIREBASE_API_KEY dans Settings > Secrets.",
    invalid: "Numéro/e-mail ou mot de passe invalide.",
    resetPhoneHint:
      "La réinitialisation par lien est disponible pour les comptes enregistrés avec une adresse e-mail.",
    alreadyRegistered:
      "Ce numéro ou cet e-mail est déjà enregistré. Essayez de vous connecter.",
    profileFailed:
      "Votre compte a été créé, mais son profil n’a pas pu être configuré. Contactez l’administrateur avant de continuer.",
    startTrial: "Commencer l'essai gratuit de 3 jours",
    trialNote:
      "En vous inscrivant, vous acceptez les termes. Essai valable 72h.",
    welcome: "Bienvenue.",
    welcomeNew:
      "Bienvenue sur GRAND Auto Luxe. Votre essai gratuit de 3 jours a commencé.",
    adminAccess: "Accès administrateur accordé.",
    legacyNotice:
      "Vous pouvez vous connecter avec votre numéro de téléphone et mot de passe, ou avec votre adresse e-mail (Gmail) et mot de passe.",
  },
};

function AuthPage() {
  const [lang, setLang] = useState<Lang>("ar");
  const t = TRANSLATIONS[lang];
  const isRtl = lang === "ar";

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="relative hidden lg:flex flex-col justify-between p-12 bg-charcoal overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(212,175,55,0.25),transparent_50%)]" />
        <Link to="/" className="relative flex items-center gap-3">
          <img
            src="/my-logo.png.PNG"
            alt="GRAND Auto Luxe"
            className="h-12 w-12 rounded-lg object-contain"
          />
          <div className="font-display text-xl">
            <span className="gold-text">GRAND Auto Luxe</span>
          </div>
        </Link>
        <div className="relative">
          <div className="text-xs uppercase tracking-[0.3em] text-gold mb-4">
            {t.membership}
          </div>
          <h1 className="font-display text-5xl leading-tight mb-4">
            {t.title.split("premium")[0]}
            <span className="gold-text">premium</span>
            {t.title.split("premium")[1]}
          </h1>
          <p className="text-muted-foreground max-w-md">{t.subtitle}</p>
        </div>
        <div className="relative text-xs text-muted-foreground">
          Vehicles only · No real estate · No electronics
        </div>
      </div>
      <div className="flex flex-col items-center justify-center p-6 sm:p-12">
        <div className="flex items-center justify-end w-full max-w-md mb-6">
          <div className="inline-flex rounded-full border border-gold/30 bg-black/50 p-1">
            {(["ar", "en", "fr"] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-3 py-1.5 rounded-full text-xs transition ${lang === l ? "bg-gold text-black" : "text-white/60 hover:text-white"}`}
              >
                {l === "ar" ? "العربية" : l === "en" ? "English" : "Français"}
              </button>
            ))}
          </div>
        </div>

        <div className="w-full max-w-md" dir={isRtl ? "rtl" : "ltr"}>
          <Tabs defaultValue="signin">
            <TabsList className="grid grid-cols-2 mb-6 bg-charcoal border border-border">
              <TabsTrigger
                value="signin"
                className="data-[state=active]:bg-gold data-[state=active]:text-gold-foreground"
              >
                {t.signin}
              </TabsTrigger>
              <TabsTrigger
                value="signup"
                className="data-[state=active]:bg-gold data-[state=active]:text-gold-foreground"
              >
                {t.signup}
              </TabsTrigger>
            </TabsList>
            <TabsContent value="signin">
              <SignIn t={t} />
            </TabsContent>
            <TabsContent value="signup">
              <SignUp t={t} />
            </TabsContent>
          </Tabs>
          <p className="mt-5 text-sm text-muted-foreground">{t.legacyNotice}</p>
        </div>
      </div>
    </div>
  );
}

function SignIn({ t }: { t: Record<string, string> }) {
  const navigate = useNavigate();
  const { signIn, resetPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [recovering, setRecovering] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [resetError, setResetError] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErr(null);

    try {
      const result = await signIn(email, password);

      if (result.isAdmin) {
        toast.success(t.adminAccess);
        navigate({ to: "/admin" });
      } else {
        toast.success(t.welcome);
        navigate({ to: "/" });
      }
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "";
      if (msg.includes("service-unavailable")) {
        setErr(t.serviceUnavailable);
      } else if (
        msg.includes("invalid-identifier") ||
        msg.includes("user-not-found") ||
        msg.includes("wrong-password") ||
        msg.includes("invalid-credential")
      ) {
        setErr(t.invalid);
      } else {
        setErr(t.invalid);
      }
    } finally {
      setLoading(false);
    }
  };

  const submitReset = async (e: React.FormEvent) => {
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

  if (recovering) {
    return (
      <form onSubmit={submitReset} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-semibold">{t.resetTitle}</h2>
          <p className="text-sm text-muted-foreground">{t.resetDescription}</p>
        </div>
        <div>
          <Label
            htmlFor="reset-email"
            className="text-xs uppercase tracking-widest text-muted-foreground"
          >
            {t.email}
          </Label>
          <Input
            id="reset-email"
            type="email"
            autoComplete="email"
            className="mt-1.5 bg-charcoal border-border"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        {resetSent && (
          <p role="status" className="text-sm text-foreground">
            {t.resetSent}
          </p>
        )}
        {resetError && (
          <div role="alert">
            <ErrorBox>{t.resetError}</ErrorBox>
          </div>
        )}
        <Button variant="gold" className="w-full h-11" disabled={loading}>
          {loading && (
            <Loader2 data-icon="inline-start" className="animate-spin" />
          )}{" "}
          {t.sendReset}
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={() => {
            setRecovering(false);
            setResetSent(false);
            setResetError(false);
          }}
          disabled={loading}
        >
          {t.backToSignIn}
        </Button>
      </form>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <Label
          htmlFor="signin-identifier"
          className="text-xs uppercase tracking-widest text-muted-foreground"
        >
          {t.loginIdentifier}
        </Label>
        <Input
          id="signin-identifier"
          type="text"
          inputMode="email"
          autoComplete="username"
          dir="ltr"
          placeholder="0781606765 / email@example.com"
          className="mt-1.5 bg-charcoal border-border"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <div>
        <Label
          htmlFor="signin-password"
          className="text-xs uppercase tracking-widest text-muted-foreground"
        >
          {t.password}
        </Label>
        <Input
          id="signin-password"
          autoComplete="current-password"
          type="password"
          dir="ltr"
          className="mt-1.5 bg-charcoal border-border"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>
      {err && <ErrorBox>{err}</ErrorBox>}
      <Button variant="gold" className="w-full h-11" disabled={loading}>
        {loading && <Loader2 className="h-4 w-4 animate-spin" />} {t.signin}
      </Button>
      <Button
        type="button"
        variant="ghost"
        className="w-full"
        onClick={() => {
          setErr(null);
          setRecovering(true);
        }}
      >
        {t.forgotPassword}
      </Button>
    </form>
  );
}

function SignUp({ t }: { t: Record<string, string> }) {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const [f, setF] = useState({
    first_name: "",
    last_name: "",
    phone: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErr(null);

    try {
      await signUp(f.email, f.password, {
        first_name: f.first_name,
        last_name: f.last_name,
        phone: f.phone,
      });

      toast.success(t.welcomeNew);
      navigate({ to: "/" });
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "";
      if (msg.includes("service-unavailable")) {
        setErr(t.serviceUnavailable);
      } else if (msg.includes("profile-setup-failed")) {
        setErr(t.profileFailed);
      } else if (
        msg.includes("email-already-in-use") ||
        msg.includes("already")
      ) {
        setErr(t.alreadyRegistered);
      } else {
        setErr(t.invalid);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <Field label={t.firstName}>
          <Input
            className="bg-charcoal border-border"
            required
            value={f.first_name}
            onChange={(e) => setF({ ...f, first_name: e.target.value })}
          />
        </Field>
        <Field label={t.lastName}>
          <Input
            className="bg-charcoal border-border"
            required
            value={f.last_name}
            onChange={(e) => setF({ ...f, last_name: e.target.value })}
          />
        </Field>
      </div>
      <Field label={t.phone}>
        <Input
          type="tel"
          inputMode="tel"
          dir="ltr"
          className="bg-charcoal border-border"
          required
          placeholder="0550 000 000"
          value={f.phone}
          onChange={(e) => setF({ ...f, phone: e.target.value })}
        />
      </Field>
      <Field label={t.emailOptional}>
        <Input
          type="email"
          autoComplete="email"
          dir="ltr"
          className="bg-charcoal border-border"
          value={f.email}
          onChange={(e) => setF({ ...f, email: e.target.value })}
        />
      </Field>
      <Field label={t.password}>
        <Input
          autoComplete="new-password"
          type="password"
          className="bg-charcoal border-border"
          required
          minLength={6}
          value={f.password}
          onChange={(e) => setF({ ...f, password: e.target.value })}
        />
      </Field>
      {err && <ErrorBox>{err}</ErrorBox>}
      <Button variant="gold" className="w-full h-11" disabled={loading}>
        {loading && <Loader2 className="h-4 w-4 animate-spin" />} {t.startTrial}
      </Button>
      <p className="text-[11px] text-muted-foreground text-center">
        {t.trialNote}
      </p>
    </form>
  );
}

function Field({
  label,
  children,
}: {
  label: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs uppercase tracking-widest text-muted-foreground">
        {label}
      </span>
      {children}
    </label>
  );
}

function ErrorBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-destructive/60 bg-destructive/10 p-3 text-sm text-destructive-foreground">
      <AlertCircle className="h-4 w-4 text-destructive mt-0.5 shrink-0" />
      <div className="text-destructive font-medium">{children}</div>
    </div>
  );
}
