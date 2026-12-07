import { useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest, fetchCsrfToken, jsonBody } from "../data/api";

export default function CreateAccountPage({ onSignIn }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    if (form.password.length < 8) {
      setError("Use a password with at least 8 characters.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("The passwords do not match.");
      return;
    }
    setBusy(true);
    try {
      await fetchCsrfToken();
      const account = await apiRequest("/auth/register", {
        method: "POST",
        body: jsonBody({
          name: form.name.trim(),
          email: form.email.trim(),
          address: form.address.trim(),
          password: form.password,
        }),
      });
      onSignIn(account.role, account.email);
    } catch (requestError) {
      setError(
        requestError.status === 409
          ? "An account with that email already exists."
          : "Could not create your account. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  }

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  return (
    <main className="signin-shell">
      <section className="signin-card signup-card">
        <Link className="store-brand signin-brand" to="/">
          <span className="brand-mark">N</span>
          <span>Nestora</span>
        </Link>
        <p className="eyebrow">JOIN NESTORA</p>
        <h1>Create your account</h1>
        <p className="signin-subtitle">
          Save your details and shop the collection.
        </p>
        <form className="signin-form" onSubmit={submit}>
          <label>
            Full name
            <input
              required
              autoComplete="name"
              value={form.name}
              onChange={(event) => update("name", event.target.value)}
            />
          </label>
          <label>
            Email address
            <input
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={(event) => update("email", event.target.value)}
            />
          </label>
          <label>
            Address
            <input
              required
              autoComplete="street-address"
              value={form.address}
              onChange={(event) => update("address", event.target.value)}
            />
          </label>
          <label>
            Password
            <input
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={form.password}
              onChange={(event) => update("password", event.target.value)}
            />
          </label>
          <label>
            Confirm password
            <input
              type="password"
              required
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={(event) =>
                update("confirmPassword", event.target.value)
              }
            />
          </label>
          {error && (
            <p className="form-message" role="alert">
              {error}
            </p>
          )}
          <button className="primary-btn signin-submit" disabled={busy}>
            {busy ? "Creating account…" : "Create account"}
          </button>
        </form>
        <p className="auth-switch">
          Already have an account? <Link to="/signin">Sign in</Link>
        </p>
      </section>
    </main>
  );
}
