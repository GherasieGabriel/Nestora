import { useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest, fetchCsrfToken, jsonBody } from "../data/api";

export default function SignInPage({ onSignIn }) {
  const [role, setRole] = useState("client");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await fetchCsrfToken();
      const account = await apiRequest("/auth/login", {
        method: "POST",
        body: jsonBody({ email: email.trim(), password }),
      });
      onSignIn(account.role, account.email);
    } catch {
      setError("Sign-in failed. Check your email and password.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="signin-shell">
      <section className="signin-card">
        <Link className="store-brand signin-brand" to="/">
          <span className="brand-mark">N</span>
          <span>Nestora</span>
        </Link>
        <p className="eyebrow">WELCOME TO NESTORA</p>
        <h1>
          {role === "admin"
            ? "Administrator sign in"
            : "Sign in to your account"}
        </h1>
        <p className="signin-subtitle">
          {role === "admin"
            ? "Manage the Nestora store."
            : "Sign in to continue shopping."}
        </p>
        <div className="role-switch" role="tablist" aria-label="Sign-in type">
          <button
            type="button"
            role="tab"
            aria-selected={role === "client"}
            className={role === "client" ? "role-option active" : "role-option"}
            onClick={() => setRole("client")}
          >
            Customer
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={role === "admin"}
            className={role === "admin" ? "role-option active" : "role-option"}
            onClick={() => setRole("admin")}
          >
            Admin
          </button>
        </div>
        <form className="signin-form" onSubmit={submit}>
          <label>
            Email address
            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
            />
          </label>
          {error && (
            <p className="form-message" role="alert">
              {error}
            </p>
          )}
          <button className="primary-btn signin-submit" disabled={busy}>
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>
        {role === "client" && (
          <p className="auth-switch">
            New to Nestora? <Link to="/create-account">Create account</Link>
          </p>
        )}
        <button
          className="link-button guest-link"
          type="button"
          onClick={() => onSignIn("guest", "")}
        >
          Continue as guest
        </button>
      </section>
    </main>
  );
}
