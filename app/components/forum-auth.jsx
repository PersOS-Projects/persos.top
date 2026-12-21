"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "../lib/auth/client";

export default function ForumAuth({ lang = "en" }) {
  const fa = lang === "fa";
  const router = useRouter();
  const [mode, setMode] = useState("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const result = mode === "signup"
        ? await authClient.signUp.email({ name: name.trim(), email: email.trim(), password })
        : await authClient.signIn.email({ email: email.trim(), password });
      if (result.error) throw new Error(result.error.message || "Authentication failed.");
      router.push(`/${lang}/forum`);
      router.refresh();
    } catch (reason) {
      setError(reason?.message || (fa ? "ورود انجام نشد. دوباره تلاش کنید." : "Could not sign in. Please try again."));
    } finally {
      setBusy(false);
    }
  }

  return <section className="forum-auth-card">
    <p className="eyebrow">{fa ? "حساب انجمن" : "FORUM ACCOUNT"}</p>
    <h1>{mode === "signup" ? (fa ? "ساخت حساب" : "Create account") : (fa ? "خوش برگشتی" : "Welcome back")}</h1>
    <p className="forum-subtitle">{fa ? "برای شروع گفتگوهای پرس او‌اس وارد شوید." : "Sign in to join the Pers OS community."}</p>
    <div className="forum-auth-tabs" role="group" aria-label={fa ? "نوع حساب" : "Account action"}>
      <button type="button" aria-pressed={mode === "signin"} onClick={() => { setMode("signin"); setError(""); }}>{fa ? "ورود" : "Sign in"}</button>
      <button type="button" aria-pressed={mode === "signup"} onClick={() => { setMode("signup"); setError(""); }}>{fa ? "ثبت‌نام" : "Register"}</button>
    </div>
    <form className="forum-form" onSubmit={submit}>
      {mode === "signup" && <label>{fa ? "نام نمایشی" : "Display name"}<input autoComplete="name" required maxLength={80} value={name} onChange={event => setName(event.target.value)} /></label>}
      <label>{fa ? "ایمیل" : "Email"}<input type="email" autoComplete="email" required value={email} onChange={event => setEmail(event.target.value)} /></label>
      <label>{fa ? "گذرواژه" : "Password"}<input type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} minLength={8} required value={password} onChange={event => setPassword(event.target.value)} /></label>
      {error && <p className="forum-error" role="alert">{error}</p>}
      <button className="button primary forum-submit" disabled={busy}>{busy ? (fa ? "در حال انجام…" : "Working…") : mode === "signup" ? (fa ? "ساخت حساب" : "Create account") : (fa ? "ورود به انجمن" : "Sign in to forum")}</button>
    </form>
    <a className="forum-back-link" href={`/${lang}/forum`}>{fa ? "بازگشت به انجمن" : "Back to the forum"}</a>
  </section>;
}
