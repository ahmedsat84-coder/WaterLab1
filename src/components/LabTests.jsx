import { useState } from "react";
import { useTranslation } from "react-i18next";
import Table from "./Table";
import { parameters } from "../data";

export default function LabTests() {
  const { t } = useTranslation();
  const [values, setValues] = useState(parameters.map((p) => String(p.value)));
  const rows = parameters.map((p, i) => {
    const v = values[i];
    const ok = Number(v) >= p.min && Number(v) <= p.max;
    return [
      t(p.id),
      <bdi dir="ltr">{p.min} - {p.max}</bdi>,
      <input className="field" type="number" step="any" aria-label={t(p.id)} value={v}
        onChange={(e) => setValues(values.map((x, j) => (j === i ? e.target.value : x)))} />,
      v === "" ? "-" : <span className={ok ? "text-green-600" : "text-red-600"}>{t(ok ? "compliant" : "nonCompliant")}</span>,
    ];
  });
  return <Table head={["parameter", "range", "value", "status"]} rows={rows} />;
}
