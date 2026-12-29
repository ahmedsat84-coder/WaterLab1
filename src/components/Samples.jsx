import { useTranslation } from "react-i18next";
import useApi from "../useApi";
import Table from "./Table";

export default function Samples({ limit }) {
  const { t } = useTranslation();
  const samples = useApi("/api/samples");
  const parameters = useApi("/api/parameters");
  if (samples.error || parameters.error) return <p role="alert">{t("serverError")}</p>;
  if (!samples.data || !parameters.data) return <p>{t("loading")}</p>;

  const head = ["code", "source", "progress", ...parameters.data.map((p) => p.name), "status"];
  const rows = samples.data.slice(0, limit).map((s) => [
    <bdi>{s.code}</bdi>,
    <bdi>{s.source}</bdi>,
    <bdi>{s.results.length}/{parameters.data.length}</bdi>,
    ...parameters.data.map((p) => s.results.find((r) => r.parameterId === p.id)?.value ?? "-"),
    t(s.status),
  ]);
  return <div className="overflow-x-auto"><Table head={head} rows={rows} /></div>;
}
