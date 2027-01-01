import { useState } from "react";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import useApi from "../useApi";

export default function Register() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const people = useApi("/api/people");
  const parameters = useApi("/api/parameters");
  const [error, setError] = useState(false);
  if (people.error || parameters.error) return <p role="alert">{t("serverError")}</p>;
  if (!people.data || !parameters.data) return <p>{t("loading")}</p>;

  async function submit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/samples", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ source: form.get("source"), receivedById: Number(form.get("receivedById")), parameterIds: form.getAll("p").map(Number) }),
    });
    if (res.ok) navigate(`/lab-tests?sample=${(await res.json()).id}`);
    else setError(true);
  }

  return (
    <form className="max-w-md space-y-4" onSubmit={submit}>
      <label className="block">{t("source")}<input name="source" className="field" required /></label>
      <label className="block">{t("receivedBy")}
        <select name="receivedById" className="field" required>
          <option value="">-</option>
          {people.data.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      </label>
      {parameters.data.map((p) => (
        <label key={p.id} className="flex gap-2"><input type="checkbox" name="p" value={p.id} defaultChecked={p.isMandatory} />{p.name}</label>
      ))}
      {error && <p role="alert" className="text-red-600">{t("saveError")}</p>}
      <button className="btn">{t("save")}</button>
    </form>
  );
}
