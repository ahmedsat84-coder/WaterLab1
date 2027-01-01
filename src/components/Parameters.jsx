import { useState } from "react";
import { useTranslation } from "react-i18next";
import useCrud from "../useCrud";
import Table from "./Table";

export default function Parameters({ user }) {
  const { t } = useTranslation();
  const { data, error, message, send } = useCrud("/api/parameters");
  const [editing, setEditing] = useState(null);
  const manager = user.role === "LabManager";
  if (error) return <p role="alert">{t("serverError")}</p>;
  if (!data) return <p>{t("loading")}</p>;

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const body = { name: f.get("name"), unit: f.get("unit"), minLimit: Number(f.get("minLimit")), maxLimit: Number(f.get("maxLimit")), isMandatory: f.has("isMandatory") };
    if (await send(editing ? `/${editing.id}` : "", editing ? "PUT" : "POST", body)) {
      setEditing(null);
      form.reset();
    }
  }

  const rows = data.map((p) => [p.name, p.unit, <bdi dir="ltr">{p.minLimit} - {p.maxLimit}</bdi>, t(p.isMandatory ? "yes" : "no"),
    ...(manager ? [<div className="flex gap-2">
      <button className="btn" onClick={() => setEditing(p)}>{t("edit")}</button>
      <button className="btn" onClick={() => window.confirm(t("confirmDelete")) && send(`/${p.id}`, "DELETE")}>{t("delete")}</button>
    </div>] : [])]);

  return (
    <div className="space-y-4">
      {manager && (
        <form key={editing?.id ?? "new"} onSubmit={submit} className="grid gap-2 md:grid-cols-6 items-center">
          <input name="name" className="field" placeholder={t("parameter")} defaultValue={editing?.name} required />
          <input name="unit" className="field" placeholder={t("unit")} defaultValue={editing?.unit} required />
          <input name="minLimit" type="number" step="0.01" className="field" placeholder={t("min")} defaultValue={editing?.minLimit} required />
          <input name="maxLimit" type="number" step="0.01" className="field" placeholder={t("max")} defaultValue={editing?.maxLimit} required />
          <label className="flex gap-2"><input type="checkbox" name="isMandatory" defaultChecked={editing?.isMandatory} />{t("mandatory")}</label>
          <div className="flex gap-2">
            <button className="btn">{t(editing ? "save" : "add")}</button>
            {editing && <button type="button" className="btn" onClick={() => setEditing(null)}>{t("cancel")}</button>}
          </div>
        </form>
      )}
      {message && <p role="status">{t(message)}</p>}
      <div className="overflow-x-auto"><Table head={["parameter", "unit", "range", "mandatory", ...(manager ? ["actions"] : [])]} rows={rows} /></div>
    </div>
  );
}
