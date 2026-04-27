"use client";

import { FormEvent, useEffect, useState } from "react";
import { getProviders, signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";

export default function LoginForm() {
  const params = useSearchParams();
  const callbackUrl = params.get("callbackUrl") || "/admin";
  const providerError = params.get("error");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [googleEnabled, setGoogleEnabled] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    getProviders()
      .then((providers) => {
        if (!mounted) return;
        setGoogleEnabled(Boolean(providers?.google));
      })
      .catch(() => {
        if (!mounted) return;
        setGoogleEnabled(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const response = await signIn("credentials", {
      email,
      password,
      callbackUrl,
      redirect: false
    });

    setLoading(false);

    if (!response || response.error) {
      setError("Invalid credentials or insufficient role.");
      return;
    }

    window.location.href = response.url || callbackUrl;
  }

  return (
    <form className="card login-form" onSubmit={onSubmit}>
      <h2>Admin Login</h2>
      <p className="muted">Use your authorized account to manage leads, listings, and content.</p>
      <label>
        Email
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label>
        Password
        <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      <button className="button button-primary" type="submit" disabled={loading}>
        {loading ? "Signing in..." : "Sign In"}
      </button>

      {googleEnabled && (
        <button
          type="button"
          className="button button-secondary"
          onClick={() => signIn("google", { callbackUrl })}
        >
          Continue with Google
        </button>
      )}

      {providerError === "Configuration" && (
        <p className="form-error">Google sign-in is not configured yet. Use email and password login.</p>
      )}
      {error && <p className="form-error">{error}</p>}
    </form>
  );
}
