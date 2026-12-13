import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { auth as firebaseAuth } from "@/lib/firebase";
import { claimLegacyAdmin } from "@/lib/api/admin.functions";
import {
  linkWithPhoneNumber,
  RecaptchaVerifier,
  type ConfirmationResult,
} from "firebase/auth";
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
    phoneAdminSignin: "تحقق من رقم الأدمن عبر SMS",
    phoneAdminDescription:
      "سجّل الدخول بالحساب الحالي أولاً، ثم أثبت ملكية رقم الأدمن عبر SMS. لا تُستخدم كلمة مرور مشتقة من الرقم.",
    adminLoginRequired: "سجّل الدخول بالحساب الحالي أولاً ثم أعد المحاولة.",
    adminProfilePhoneMismatch:
      "رقم الهاتف في الملف التعريفي لا يطابق رقم الأدمن المسجل.",
    sendCode: "إرسال رمز التحقق",
    smsCode: "رمز SMS",
    verifyCode: "تحقق وتابع",
    useEmail: "استخدم البريد الإلكتروني",
    adminPhoneMismatch: "يجب استخدام رقم الهاتف المسجل للأدمن.",
    phoneConfigError:
      "تعذر بدء التحقق. تأكد من نطاق الموقع وإعدادات SMS في Firebase.",
    adminClaimError:
      "تعذر اعتماد صلاحية الأدمن. تحقق من الرقم ورمز SMS ثم حاول مجددًا.",
    smsSent: "أُرسل رمز التحقق إلى هاتف الأدمن.",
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
    invalid: "البريد الإلكتروني أو كلمة السر غير صحيحة.",
    alreadyRegistered:
      "تعذر إنشاء الحساب. تحقق من البيانات أو جرّب تسجيل الدخول.",
    profileFailed:
      "تم إنشاء حساب الدخول، لكن تعذر إعداد الملف. تواصل مع الإدارة قبل المتابعة.",
    startTrial: "ابدأ تجربة مجانية 3 أيام",
    trialNote: "باستمرارك، توافق على الشروط. التجربة صالحة 72 ساعة.",
    welcome: "مرحباً بعودتك.",
    welcomeNew: "مرحباً بك في GRAND Auto Luxe. بدأت تجربتك المجانية.",
    adminAccess: "تم منح صلاحيات المدير.",
    legacyNotice:
      "تُمنح صلاحية الأدمن للحساب الحالي فقط بعد إثبات ملكية الرقم نفسه عبر SMS.",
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
    phoneAdminSignin: "Verify admin phone by SMS",
    phoneAdminDescription:
      "Sign into the existing account first, then verify its admin phone by SMS. No phone-derived password is used.",
    adminLoginRequired: "Sign into the existing account first, then try again.",
    adminProfilePhoneMismatch:
      "The phone number on this profile does not match the registered admin phone.",
    sendCode: "Send verification code",
    smsCode: "SMS code",
    verifyCode: "Verify and continue",
    useEmail: "Use email instead",
    adminPhoneMismatch:
      "Use the phone number registered for the admin account.",
    phoneConfigError:
      "Verification could not start. Check Firebase domain and SMS settings.",
    adminClaimError:
      "Admin access could not be verified. Check the number and SMS code, then retry.",
    smsSent: "A verification code was sent to the admin phone.",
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
    invalid: "Invalid email address or password.",
    alreadyRegistered:
      "Unable to create account. Check your details or try signing in.",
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
      "Admin access is granted to the signed-in account only after SMS verifies ownership of its phone number.",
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
    phoneAdminSignin: "Vérifier le téléphone admin par SMS",
    phoneAdminDescription:
      "Connectez-vous d’abord au compte existant, puis vérifiez son numéro admin par SMS. Aucun mot de passe dérivé du numéro n’est utilisé.",
    adminLoginRequired:
      "Connectez-vous d’abord au compte existant, puis réessayez.",
    adminProfilePhoneMismatch:
      "Le numéro du profil ne correspond pas au téléphone admin enregistré.",
    sendCode: "Envoyer le code",
    smsCode: "Code SMS",
    verifyCode: "Vérifier et continuer",
    useEmail: "Utiliser l’e-mail",
    adminPhoneMismatch:
      "Utilisez le numéro enregistré pour le compte administrateur.",
    phoneConfigError:
      "La vérification n’a pas démarré. Vérifiez le domaine et les paramètres SMS Firebase.",
    adminClaimError:
      "Impossible de confirmer les droits administrateur. Vérifiez le numéro et le code SMS.",
    smsSent: "Un code de vérification a été envoyé au téléphone admin.",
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
    invalid: "Adresse e-mail ou mot de passe invalide.",
    alreadyRegistered:
      "Impossible de créer le compte. Vérifiez vos informations ou connectez-vous.",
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
      "L’accès admin est accordé au compte connecté uniquement après vérification du numéro par SMS.",
  },
};

function AuthPage() {
  const [lang, setLang] = useState<Lang>("en");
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
  const [phoneMode, setPhoneMode] = useState(false);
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
      if (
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

  return phoneMode ? (
    <PhoneAdminSignIn t={t} onBack={() => setPhoneMode(false)} />
  ) : (
    <>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <Label
            htmlFor="signin-email"
            className="text-xs uppercase tracking-widest text-muted-foreground"
          >
            {t.email}
          </Label>
          <Input
            id="signin-email"
            type="email"
            autoComplete="username"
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
      <Button
        type="button"
        variant="outline"
        className="mt-3 w-full"
        onClick={() => setPhoneMode(true)}
      >
        {t.phoneAdminSignin}
      </Button>
    </>
  );
}

const ADMIN_PHONE_E164 = "+213781606765";

function normalizeAlgerianPhone(value: string): string {
  const digits = value.replace(/\D/g, "");
  if (digits.startsWith("00213")) return `+213${digits.slice(5)}`;
  if (digits.startsWith("213") && digits.length === 12) return `+${digits}`;
  if (digits.startsWith("0") && digits.length === 10)
    return `+213${digits.slice(1)}`;
  if (digits.length === 9) return `+213${digits}`;
  return "";
}

function PhoneAdminSignIn({
  t,
  onBack,
}: {
  t: Record<string, string>;
  onBack: () => void;
}) {
  const navigate = useNavigate();
  const { user, profile, loading: authLoading, reloadProfile } = useAuth();
  const [phone, setPhone] = useState("0781606765");
  const [code, setCode] = useState("");
  const [confirmation, setConfirmation] = useState<ConfirmationResult | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const verifier = useRef<RecaptchaVerifier | null>(null);

  useEffect(() => () => verifier.current?.clear(), []);

  const startVerification = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    const e164 = normalizeAlgerianPhone(phone);
    if (e164 !== ADMIN_PHONE_E164) {
      setError(t.adminPhoneMismatch);
      return;
    }
    const currentUser = firebaseAuth?.currentUser;
    if (
      !currentUser ||
      currentUser.isAnonymous ||
      currentUser.uid !== user?.uid
    ) {
      setError(t.adminLoginRequired);
      return;
    }
    if (
      !profile ||
      normalizeAlgerianPhone(profile.phone) !== ADMIN_PHONE_E164
    ) {
      setError(t.adminProfilePhoneMismatch);
      return;
    }
    if (!firebaseAuth) {
      setError(t.phoneConfigError);
      return;
    }
    setBusy(true);
    try {
      verifier.current ??= new RecaptchaVerifier(
        firebaseAuth,
        "admin-phone-recaptcha",
        { size: "invisible" },
      );
      const result = await linkWithPhoneNumber(
        currentUser,
        e164,
        verifier.current,
      );
      setConfirmation(result);
      toast.success(t.smsSent);
    } catch {
      verifier.current?.clear();
      verifier.current = null;
      setError(t.phoneConfigError);
    } finally {
      setBusy(false);
    }
  };

  const confirmCode = async (event: React.FormEvent) => {
    event.preventDefault();
    const currentUser = firebaseAuth?.currentUser;
    if (!confirmation || !currentUser || currentUser.uid !== user?.uid) {
      setError(t.adminLoginRequired);
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const credential = await confirmation.confirm(code.trim());
      if (!user || credential.user.uid !== user.uid) {
        throw new Error("admin-account-changed");
      }
      const idToken = await credential.user.getIdToken(true);
      await claimLegacyAdmin({ data: { idToken } });
      await credential.user.getIdToken(true);
      await reloadProfile();
      const token = await credential.user.getIdTokenResult();
      if (token.claims.admin !== true) throw new Error("admin-claim-failed");
      toast.success(t.adminAccess);
      navigate({ to: "/admin" });
    } catch {
      setError(t.adminClaimError);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form
      onSubmit={confirmation ? confirmCode : startVerification}
      className="flex flex-col gap-4"
    >
      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-semibold">{t.phoneAdminSignin}</h2>
        <p className="text-sm text-muted-foreground">
          {t.phoneAdminDescription}
        </p>
      </div>
      {!confirmation ? (
        <div>
          <Label
            htmlFor="admin-phone"
            className="text-xs uppercase tracking-widest text-muted-foreground"
          >
            {t.phone}
          </Label>
          <Input
            id="admin-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            className="mt-1.5 bg-charcoal border-border"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            required
          />
        </div>
      ) : (
        <div>
          <Label
            htmlFor="admin-sms-code"
            className="text-xs uppercase tracking-widest text-muted-foreground"
          >
            {t.smsCode}
          </Label>
          <Input
            id="admin-sms-code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]{6}"
            maxLength={6}
            className="mt-1.5 bg-charcoal border-border"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            required
          />
        </div>
      )}
      <div id="admin-phone-recaptcha" />
      {error && (
        <div role="alert">
          <ErrorBox>{error}</ErrorBox>
        </div>
      )}
      <Button
        variant="gold"
        className="w-full h-11"
        disabled={busy || authLoading}
      >
        {(busy || authLoading) && (
          <Loader2 data-icon="inline-start" className="animate-spin" />
        )}
        {confirmation ? t.verifyCode : t.sendCode}
      </Button>
      <Button type="button" variant="ghost" onClick={onBack} disabled={busy}>
        {t.useEmail}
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
      if (msg.includes("profile-setup-failed")) {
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
          className="bg-charcoal border-border"
          required
          placeholder="+213 555 000 000"
          value={f.phone}
          onChange={(e) => setF({ ...f, phone: e.target.value })}
        />
      </Field>
      <Field label={t.email}>
        <Input
          type="email"
          autoComplete="email"
          className="bg-charcoal border-border"
          required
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
