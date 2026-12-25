"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { ArrowRight, BadgeCheck, Check, Eye, EyeOff, Leaf, LockKeyhole, Mail, ShieldCheck, Sprout, Truck, UserRound, X } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth-context";
import { api, endpoints, API_BASE } from "@/lib/api";
import { DISTRICTS } from "@/lib/districts";
import { CropImage } from "@/components/ui/CropImage";

function GoogleButton() {
  const [busy, setBusy] = useState(false);

  const start = () => {
    setBusy(true);
    // Top-level navigation: the API sets the OAuth state cookie first-party,
    // then redirects to Google, so the callback can verify the state.
    const target = `${API_BASE}${endpoints.google}`;
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- external API origin, not a Next.js route
    window.location.assign(target);
  };

  return (
    <button type="button" className="btn-ghost w-full" onClick={start} disabled={busy}>
      <svg width="17" height="17" viewBox="0 0 48 48" aria-hidden="true">
        <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.7 30.2.5 24 .5 14.6.5 6.5 5.9 2.6 13.7l7.8 6.1C12.3 13.1 17.6 9.5 24 9.5Z" />
        <path fill="#4285F4" d="M46.9 24.6c0-1.6-.1-3.1-.4-4.6H24v9.1h12.9c-.6 3-2.3 5.5-4.8 7.2l7.7 6c4.5-4.2 7.1-10.3 7.1-17.7Z" />
        <path fill="#FBBC05" d="M10.4 28.2A14.6 14.6 0 0 1 9.7 24c0-1.5.3-2.9.7-4.2l-7.8-6.1A23.9 23.9 0 0 0 .5 24c0 3.9.9 7.5 2.6 10.7l7.3-6.5Z" />
        <path fill="#34A853" d="M24 47.5c6.2 0 11.5-2 15.3-5.6l-7.7-6c-2.1 1.4-4.8 2.3-7.6 2.3-6.4 0-11.7-3.6-13.6-8.7l-7.3 6.5C6.5 42.1 14.6 47.5 24 47.5Z" />
      </svg>
      Continue with Google
    </button>
  );
}

function PasswordInput({ id, value, onChange, autoComplete, minLength }) {
  const [show, setShow] = useState(false);

  let inputType = "password";
  let icon = <Eye size={17} />;
  let label = "Show password";
  if (show) {
    inputType = "text";
    icon = <EyeOff size={17} />;
    label = "Hide password";
  }

  return (
    <div className="group relative">
      <LockKeyhole size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted group-focus-within:text-leaf" />
      <input id={id} className="field !pl-10 !pr-11" type={inputType} autoComplete={autoComplete} minLength={minLength} value={value} onChange={onChange} required />
      <button type="button" onClick={() => setShow(!show)} aria-label={label} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-leaf">
        {icon}
      </button>
    </div>
  );
}

const shell = (title, subtitle, children, footer) => (
  <div className="paper-grain relative overflow-hidden">
    {[8, 22, 37, 51, 68, 83, 94].map((left, index) => (
      <motion.span
        key={left}
        aria-hidden
        animate={{ y: [0, -120], opacity: [0, 0.7, 0] }}
        transition={{ duration: 6, delay: index * 0.8, repeat: Infinity }}
        className="pointer-events-none absolute bottom-10 h-3 w-3 rounded-bl-full rounded-tr-full bg-leaf"
        style={{ left: `${left}%` }}
      />
    ))}
    <motion.div
      aria-hidden
      animate={{ y: [0, 22, 0], x: [0, 12, 0] }}
      transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      className="pointer-events-none absolute -left-28 top-6 h-80 w-80 rounded-full bg-leaf/25 blur-3xl"
    />
    <motion.div
      aria-hidden
      animate={{ y: [0, -18, 0], x: [0, -10, 0] }}
      transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
      className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-gold/25 blur-3xl"
    />
    <div className="relative mx-auto flex min-h-[82vh] max-w-7xl items-center px-4 py-12 sm:px-5 lg:px-8">
      <div className="grid w-full gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="hidden lg:block"
        >
          <p className="eyebrow mb-4 flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-leaf" />
            </span>
            Welcome to KrishiHaat
          </p>
          <h1 className="font-display text-5xl leading-[1.08] text-forest">{title}</h1>
          <p className="mt-5 max-w-md leading-relaxed text-muted">{subtitle}</p>

          <div className="relative mt-10 h-[330px]">
            <div className="absolute inset-x-10 top-2 flex h-60 -rotate-2 flex-col justify-end overflow-hidden rounded-[2rem] bg-gradient-to-br from-forest via-leaf to-[#5a8f5e] p-6 shadow-2xl">
              <span aria-hidden className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-white/10" />
              <span aria-hidden className="absolute -left-8 bottom-16 h-28 w-28 rounded-full bg-gold/20" />
              <Sprout aria-hidden size={44} className="absolute right-6 top-6 text-white/35" />
              <p className="relative font-display text-2xl text-white">From verified farms,</p>
              <p className="relative mt-1 text-sm text-white/75">Rajshahi to your table — planned together.</p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18, rotate: -10 }}
              animate={{ opacity: 1, y: 0, rotate: -6 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="absolute -left-4 top-6 w-44"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="overflow-hidden rounded-2xl border-4 border-white shadow-2xl"
              >
                <CropImage src="/images/products/mango.jpg" alt="Himsagar mangoes" className="aspect-[4/3] w-full object-cover" />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18, rotate: 10 }}
              animate={{ opacity: 1, y: 0, rotate: 6 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute right-0 top-24 w-40"
            >
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                className="overflow-hidden rounded-2xl border-4 border-white shadow-2xl"
              >
                <CropImage src="/images/products/tomato.jpg" alt="Fresh tomatoes" className="aspect-[4/3] w-full object-cover" />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.65, duration: 0.4 }}
              className="absolute -top-2 right-12"
            >
              <motion.span
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="flex items-center gap-2 rounded-full bg-forest px-3.5 py-2 text-xs font-bold text-white shadow-xl"
              >
                <Sprout size={14} className="text-gold" /> Harvest &rsquo;26 is open
              </motion.span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.4 }}
              className="absolute bottom-2 left-14"
            >
              <motion.span
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
                className="flex items-center gap-2 rounded-full border border-line bg-white/95 px-3.5 py-2 text-xs font-bold text-forest shadow-xl backdrop-blur"
              >
                <BadgeCheck size={15} className="text-leaf" /> Verified growers only
              </motion.span>
            </motion.div>
          </div>

          <div className="mt-4 flex flex-wrap gap-x-7 gap-y-3 text-xs font-semibold text-muted">
            <span className="flex items-center gap-1.5"><Truck size={15} className="text-leaf" /> Farm delivery</span>
            <span className="flex items-center gap-1.5"><ShieldCheck size={15} className="text-leaf" /> Secure payments</span>
            <span className="flex items-center gap-1.5"><Leaf size={15} className="text-leaf" /> Fair fixed prices</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="w-full max-w-xl justify-self-center lg:max-w-none lg:justify-self-stretch"
        >
          <div className="relative overflow-hidden rounded-[2rem] bg-line p-[2px] shadow-[0_40px_90px_-35px_rgba(20,61,39,.55)]">
            <motion.div
              aria-hidden
              animate={{ rotate: 360 }}
              transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-1/2 bg-[conic-gradient(transparent_60%,#1f6b3a,#d4ee7a,transparent)]"
            />
            <div className="surface relative !rounded-[calc(2rem-2px)] !border-0 p-6 sm:p-9">
              <div className="mb-6">
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-forest text-white lg:hidden">
                  <Sprout size={21} />
                </span>
                <p className="eyebrow mb-2 lg:hidden">Welcome to KrishiHaat</p>
                <h2 className="font-display text-[1.75rem] leading-tight text-forest">{title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted lg:hidden">{subtitle}</p>
              </div>
              {children}
              <div className="mt-6 border-t border-line pt-5 text-center text-sm text-muted">{footer}</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </div>
);

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  let next = searchParams.get("next") || "";
  const isOwnPage = next.startsWith("/") && !next.startsWith("//");
  if (!isOwnPage) {
    next = "";
  }
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    try {
      const data = await api(endpoints.login, { method: "POST", body: { email, password } });
      signIn(data.token, data.user);
      toast.success(`Welcome back, ${data.user.name.split(" ")[0]}`);
      const target = next || (data.user.role === "user" ? "/dashboard/user" : `/dashboard/${data.user.role}`);
      router.push(target);
    } catch (error) {
      toast.error(error.message || "Could not sign in");
    } finally {
      setBusy(false);
    }
  };

  return shell(
    "Good to have you back.",
    "Sign in to manage pre-orders, publish harvests or keep an eye on the whole marketplace.",
    <>
      <p className="mb-6 text-sm text-muted">Sign in to continue</p>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="label" htmlFor="login-email">Email address</label>
          <div className="group relative">
            <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted transition-colors group-focus-within:text-leaf" />
            <input id="login-email" className="field !pl-10" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label className="label" htmlFor="login-password">Password</label>
            <Link href="/register" className="mb-1 text-xs text-leaf hover:underline">Need an account?</Link>
          </div>
          <PasswordInput id="login-password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <motion.button whileTap={{ scale: 0.98 }} className="btn-primary w-full !rounded-full !py-4 shadow-lg" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</motion.button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-muted">
        <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
      </div>
      <GoogleButton />

      <div className="mt-6 rounded-xl border border-gold/25 bg-gold/10 p-4 text-xs leading-relaxed text-muted">
        <strong className="text-forest">Demo:</strong> buyer@krishihaat.test · operator1@krishihaat.test ·
        admin@krishihaat.test — password <strong className="text-forest">Demo@123</strong>
      </div>
    </>,
    <>New to KrishiHaat? <Link href="/register" className="font-semibold text-leaf hover:underline">Create an account</Link></>,
  );
}

export function RegisterForm() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    district: "",
    role: "user",
    farmName: "",
  });
  const [busy, setBusy] = useState(false);

  const set = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    try {
      const body = { ...form };
      if (body.role !== "operator") delete body.farmName;
      const data = await api(endpoints.register, { method: "POST", body });
      signIn(data.token, data.user);
      toast.success("Welcome to KrishiHaat!");
      router.push(`/dashboard/${data.user.role}`);
    } catch (error) {
      toast.error(error.message || "Could not create the account");
    } finally {
      setBusy(false);
    }
  };

  return shell(
    "Join the harvest.",
    "Create an account as a buyer or a verified grower. Operators are reviewed by an admin before publishing batches.",
    <>
      <p className="mb-6 text-sm text-muted">Create your account</p>
      <form onSubmit={submit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="reg-name">Full name</label>
            <div className="group relative">
              <UserRound size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted transition-colors group-focus-within:text-leaf" />
              <input id="reg-name" className="field !pl-10" value={form.name} onChange={set("name")} required />
            </div>
          </div>
          <div>
            <label className="label" htmlFor="reg-phone">Phone</label>
            <input id="reg-phone" className="field" value={form.phone} onChange={set("phone")} placeholder="01XXXXXXXXX" required />
          </div>
        </div>
        <div>
          <label className="label" htmlFor="reg-email">Email address</label>
          <div className="group relative">
            <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted transition-colors group-focus-within:text-leaf" />
            <input id="reg-email" className="field !pl-10" type="email" autoComplete="email" value={form.email} onChange={set("email")} required />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="reg-password">Password</label>
            <PasswordInput id="reg-password" autoComplete="new-password" minLength={6} value={form.password} onChange={set("password")} />
            {form.password.length > 0 && (
              <ul className="mt-1.5 space-y-0.5 text-xs">
                <li className={form.password.length >= 6 ? "text-leaf" : "text-rose-600"}>
                  {form.password.length >= 6 ? <Check size={13} className="mr-1 inline" /> : <X size={13} className="mr-1 inline" />}At least 6 characters
                </li>
                <li className={/[A-Z]/.test(form.password) ? "text-leaf" : "text-rose-600"}>
                  {/[A-Z]/.test(form.password) ? <Check size={13} className="mr-1 inline" /> : <X size={13} className="mr-1 inline" />}One uppercase letter
                </li>
                <li className={/[a-z]/.test(form.password) ? "text-leaf" : "text-rose-600"}>
                  {/[a-z]/.test(form.password) ? <Check size={13} className="mr-1 inline" /> : <X size={13} className="mr-1 inline" />}One lowercase letter
                </li>
              </ul>
            )}
          </div>
          <div>
            <label className="label" htmlFor="reg-district">District</label>
            <select id="reg-district" className="field" value={form.district} onChange={set("district")} required>
              <option value="">Choose a district</option>
              {DISTRICTS.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>
        </div>

        <fieldset className="rounded-xl border border-line p-4">
          <legend className="px-1 text-xs font-semibold text-forest">I want to</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { value: "user", label: "Buy harvests", text: "Pre-order for my home" },
              { value: "operator", label: "Sell harvests", text: "Publish my farm's batches" },
            ].map((option) => (
              <label key={option.value} className={`cursor-pointer rounded-lg border p-3 text-sm transition-all hover:border-leaf/60 ${form.role === option.value ? "border-leaf bg-[#eaf2ea] shadow-sm" : "border-line"}`}>
                <input type="radio" name="role" value={option.value} checked={form.role === option.value} onChange={set("role")} className="sr-only" />
                <span className="block font-semibold text-forest">{option.label}</span>
                <span className="mt-1 block text-xs text-muted">{option.text}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {form.role === "operator" && (
          <div>
            <label className="label" htmlFor="reg-farm">Farm / grower group name</label>
            <input id="reg-farm" className="field" value={form.farmName} onChange={set("farmName")} required />
          </div>
        )}

        <motion.button whileTap={{ scale: 0.98 }} className="btn-primary w-full !rounded-full !py-4 shadow-lg" disabled={busy}>{busy ? "Creating account…" : "Create account"}</motion.button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-muted">
        <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
      </div>
      <GoogleButton />
    </>,
    <>Already have an account? <Link href="/login" className="font-semibold text-leaf hover:underline">Sign in</Link></>,
  );
}

export function AuthFallback() {
  return <div className="mx-auto max-w-6xl px-5 py-16"><div className="skeleton mx-auto h-[32rem] max-w-2xl rounded-2xl" /></div>;
}

export function GoogleCallback() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signIn } = useAuth();
  const [message, setMessage] = useState("Finishing Google sign-in…");
  const [failed, setFailed] = useState(false);

  // The callback runs once on mount. A ref guard is unnecessary because a
  // successful sign-in navigates away immediately.
  const error = searchParams.get("error") || "";

  return <GoogleCallbackRunner failed={failed} error={error} message={message} setMessage={setMessage} setFailed={setFailed} signIn={signIn} router={router} />;
}

function GoogleCallbackRunner({ failed, error, message, setMessage, setFailed, signIn, router }) {
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;

    async function finish() {
      try {
        if (error) {
          const friendly = {
            state_mismatch: "Your Google sign-in session expired before it finished. Please try again.",
            state_not_found: "Your Google sign-in session expired before it finished. Please try again.",
            access_denied: "Google sign-in was cancelled.",
          }[error];
          throw new Error(friendly || "Google sign-in could not be completed.");
        }
        // No code is required for BetterAuth's cookie-based social callback.
        const data = await api(endpoints.session, { auth: true });
        signIn(data.token, data.user);
        setMessage("Signed in — taking you to your dashboard…");
        router.replace(`/dashboard/${data.user.role}`);
      } catch (err) {
        setFailed(true);
        setMessage(err.message || "Could not complete Google sign-in");
      }
    }
    finish();
  }, [error, router, setFailed, setMessage, signIn]);

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg items-center px-5">
      <div className="surface w-full p-10 text-center">
        <div className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full ${failed ? "bg-rose-50 text-rose-600" : "bg-[#eaf2ea] text-leaf"}`}>
          {failed ? <ArrowRight size={20} /> : <span className="h-6 w-6 animate-spin rounded-full border-2 border-line border-t-leaf" />}
        </div>
        <h1 className="mt-5 font-display text-xl text-forest">Google sign-in</h1>
        <p className="mt-2 text-sm text-muted">{message}</p>
        {failed && <Link href="/login" className="btn-primary mt-6">Back to login</Link>}
      </div>
    </div>
  );
}