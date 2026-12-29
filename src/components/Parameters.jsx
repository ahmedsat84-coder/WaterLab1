import { useTranslation } from "react-i18next";
import useApi from "../useApi";
import Table from "./Table";

export default function Parameters() {
  const { t } = useTranslation();
  const { data, error } = useApi("/api/parameters");
  if (error) return <p role="alert">{t("serverError")}</p>;
  if (!data) return <p>{t("loading")}</p>;
  const rows = data.map((p) => [p.name, p.unit, <bdi dir="ltr">{p.minLimit} - {p.maxLimit}</bdi>, t(p.isMandatory ? "yes" : "no")]);
  return <Table head={["parameter", "unit", "range", "mandatory"]} rows={rows} />;
}
