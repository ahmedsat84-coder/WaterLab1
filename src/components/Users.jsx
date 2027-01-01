import { useState } from "react";
import { useTranslation } from "react-i18next";
import useCrud from "../useCrud";
import Table from "./Table";

const roles = ["LabManager", "LabAnalyst", "Receptionist", "FieldEngineer"];

export default function Users() {
  const { t } = useTranslation();
  const { data, error, message, send } = useCrud("/api/users");
  const [editing, setEditing] = useState(null);
  if (error) return <p role="alert">{t("usersError")}</p>;
  if (!data) return <p>{t("loading")}</p>;

  async function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const body = Object.fromEntries(new FormData(form));
    if (await send(editing ? `/${editing.id}` : "", editing ? "PUT" : "POST", body)) {
      setEditing(null);
      form.reset();
    }
  }

  const rows = data.map((u) => [u.name, <bdi>{u.username}</bdi>, t(u.role), t(u.status),
    <div className="flex gap-2">
      <button className="btn" onClick={() => setEditing(u)}>{t("edit")}</button>
      {u.username !== "ahmed.m" && <>
        <button className="btn" onClick={() => send(`/${u.id}/toggle`, "POST")}>{t("toggle")}</button>
        <button className="btn" onClick={() => window.confirm(t("confirmDelete")) && send(`/${u.id}`, "DELETE")}>{t("delete")}</button>
      </>}
    </div>]);

  return (
    <div className="space-y-4">
      <form key={editing?.id ?? "new"} onSubmit={submit} className="grid gap-2 md:grid-cols-5">
        <input name="name" className="field" placeholder={t("name")} defaultValue={editing?.name} required />
        <input name="username" className="field" placeholder={t("username")} defaultValue={editing?.username} disabled={!!editing} required />
        <select name="role" className="field" defaultValue={editing?.role ?? "LabAnalyst"}>
          {roles.map((r) => <option key={r} value={r}>{t(r)}</option>)}
        </select>
        <input name="password" type="password" className="field" placeholder={t("password")} minLength={8} required={!editing} autoComplete="new-password" />
        <div className="flex gap-2">
          <button className="btn">{t(editing ? "save" : "add")}</button>
          {editing && <button type="button" className="btn" onClick={() => setEditing(null)}>{t("cancel")}</button>}
        </div>
      </form>
      {message && <p role="status">{t(message)}</p>}
      <div className="overflow-x-auto"><Table head={["name", "username", "role", "status", "actions"]} rows={rows} /></div>
    </div>
  );
}
