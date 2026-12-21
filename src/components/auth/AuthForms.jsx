"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { ArrowRight, LockKeyhole, Mail, UserRound } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { api, endpoints } from "@/lib/api";
import { DISTRICTS } from "@/lib/districts";
import { CropImage } from "@/components/ui/CropImage";

function GoogleButton() {
  const [busy, setBusy] = useState(false);

  const start = async () => {
    setBusy(true);
    try {
      const data = await api(endpoints.google);
      if (!data?.url) throw new Error("Google sign-in is not configured yet");
      window.location.assign(data.url);
    } catch (error) {
      toast.error(error.message || "Google sign-in is unavailable");
    } finally {
      setBusy(false);
    }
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

const shell = (title, subtitle, children, footer) => (
  <div className="mx-auto flex min-h-[70vh] max-w-6xl items-center px-5 py-12 lg:px-8">
    <div className="grid w-full gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center">
      <div className="hidden lg:block">
        <p className="eyebrow mb-4">Welcome to KrishiHaat</p>
        <h1 className="font-display text-4xl leading-tight text-forest">{title}</h1>
        <p className="mt-5 max-w-md leading-relaxed text-muted">{subtitle}</p>
        <div className="mt-9 overflow-hidden rounded-[1.5rem] border border-line bg-white shadow-xl">
          <CropImage src="/images/products/rice.jpg" alt="Freshly harvested rice" className="aspect-[16/9] w-full object-cover" />
        </div>
      </div>

      <div className="surface p-7 sm:p-9">
        <h2 className="font-display text-2xl text-forest lg:hidden">{title}</h2>
        {children}
        <div className="mt-6 border-t border-line pt-5 text-center text-sm text-muted">{footer}</div>
      </div>
    </div>
  </div>
);

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "";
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
          <div className="relative">
            <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input id="login-email" className="field !pl-10" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between">
            <label className="label" htmlFor="login-password">Password</label>
            <Link href="/register" className="mb-1 text-xs text-leaf hover:underline">Need an account?</Link>
          </div>
          <div className="relative">
            <LockKeyhole size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input id="login-password" className="field !pl-10" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
        </div>
        <button className="btn-primary w-full" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
      </form>

      <div className="my-6 flex items-center gap-3 text-xs text-muted">
        <span className="h-px flex-1 bg-line" /> or <span className="h-px flex-1 bg-line" />
      </div>
      <GoogleButton />

      <div className="mt-6 rounded-xl bg-cream p-4 text-xs leading-relaxed text-muted">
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
            <div className="relative">
              <UserRound size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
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
          <div className="relative">
            <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input id="reg-email" className="field !pl-10" type="email" autoComplete="email" value={form.email} onChange={set("email")} required />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="reg-password">Password</label>
            <div className="relative">
              <LockKeyhole size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input id="reg-password" className="field !pl-10" type="password" minLength={8} value={form.password} onChange={set("password")} required />
            </div>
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
              <label key={option.value} className={`cursor-pointer rounded-lg border p-3 text-sm ${form.role === option.value ? "border-leaf bg-[#eaf2ea]" : "border-line"}`}>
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

        <button className="btn-primary w-full" disabled={busy}>{busy ? "Creating account…" : "Create account"}</button>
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
  const [, setFailed] = useState(false);

  // The callback runs once on mount. A ref guard is unnecessary because a
  // successful sign-in navigates away immediately.
  const code = searchParams.get("code") || "";
  const error = searchParams.get("error") || "";

  return <GoogleCallbackRunner code={code} error={error} message={message} setMessage={setMessage} setFailed={setFailed} signIn={signIn} router={router} />;
}

function GoogleCallbackRunner({ code, error, message, setMessage, setFailed, signIn, router }) {
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;

    async function finish() {
      try {
        if (error) throw new Error("Google sign-in was cancelled");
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
