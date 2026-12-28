import { useTranslation } from "react-i18next";
import Table from "./Table";
import { parameters } from "../data";

export default function Parameters() {
  const { t } = useTranslation();
  return <Table head={["parameter", "range","out"]} rows={parameters.map((p) => [t(p.id), <bdi dir="ltr">{p.min} - {p.max}</bdi>])} />;
}
