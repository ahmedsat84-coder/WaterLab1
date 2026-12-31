import { useState } from "react";
import { useSearchParams } from "react-router";
import { useTranslation } from "react-i18next";
import useApi from "../useApi";
import Table from "./Table";

export default function LabTests({ user, report }) {
  const { t } = useTranslation();
  const [version, setVersion] = useState(0);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useSearchParams();
  const samples = useApi(`/api/samples?v=${version}`);
  const parameters = useApi("/api/parameters");
  if (!samples.data || !parameters.data) return <p>{t("loading")}</p>;
  const sample = samples.data.find((s) => s.id === Number(search.get("sample"))) ?? samples.data[0];
  if (!sample) return null;
  const locked = report || sample.status === "Approved";

  async function send(url, method, body) {
    const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body });
    setMessage(res.ok ? "saved" : "saveError");
    if (res.ok) setVersion(version + 1);
  }

  function save(e) {
    e.preventDefault();
    const results = [...new FormData(e.currentTarget)]
      .filter(([, value]) => value !== "")
      .map(([id, value]) => ({ parameterId: Number(id), value: Number(value) }));
    send(`/api/samples/${sample.id}/results`, "PUT", JSON.stringify(results));
  }

  const rows = parameters.data.map((p) => {
    const result = sample.results.find((r) => r.parameterId === p.id);
    return [
      p.name,
      <bdi dir="ltr">{p.minLimit} - {p.maxLimit} {p.unit}</bdi>,
      locked ? result?.value ?? "-" : <input className="field" type="number" step="any" name={p.id} aria-label={p.name} defaultValue={result?.value ?? ""} />,
      result ? <span className={result.isCompliant ? "text-green-600" : "text-red-600"}>{t(result.isCompliant ? "Compliant" : "NonCompliant")}</span> : "-",
    ];
  });

  return (
    <form onSubmit={save} className="space-y-4">
      <select className="field max-w-md" value={sample.id} onChange={(e) => { setMessage(""); setSearch({ sample: e.target.value }); }}>
        {samples.data.map((s) => <option key={s.id} value={s.id}>{s.code} | {s.source}</option>)}
      </select>
      <p>{t("status")}: {t(sample.status)}</p>
      <Table key={`${sample.id}-${version}`} head={["parameter", "range", "value", "status"]} rows={rows} />
      {message && <p role="status">{t(message)}</p>}
      <div className="flex gap-2">
        {!locked && <button className="btn">{t("save")}</button>}
        {!report && !locked && user.role === "LabManager" && (
          <button type="button" className="btn" onClick={() => send(`/api/samples/${sample.id}/approve`, "POST")}>{t("approve")}</button>
        )}
        {report && <button type="button" className="btn" onClick={() => window.print()}>{t("print")}</button>}
      </div>
    </form>
  );
}
