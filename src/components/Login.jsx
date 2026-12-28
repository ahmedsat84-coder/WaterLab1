import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function Login({ onLogin }) {
  const { t } = useTranslation();
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    setError("");
    const body = JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)));
    try {
      const res = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body });
      if (res.ok) onLogin(await res.json());
      else setError(res.status === 401 ? "loginFailed" : "serverError");
    } catch {
      setError("serverError");
    }
  }

  return (
    <main className="flex-1 grid place-items-center p-(--space-3)">
      <form className="w-full max-w-sm bg-card p-(--space-3) rounded-(--radius) space-y-4"
        onSubmit={submit}>
        <label className="block">{t("username")}<input name="username" className="field" required /></label>
        <label className="block">{t("password")}<input name="password" className="field" type="password" required /></label>
        {error && <p role="alert" className="text-red-600">{t(error)}</p>}
        <button className="btn w-full">{t("login")}</button>
      </form>
    </main>
  );
}
