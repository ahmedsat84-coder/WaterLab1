import { useTranslation } from "react-i18next";
import Table from "./Table";
import { samples } from "../data";

export default function Samples() {
  const { t } = useTranslation();
  return <Table head={["code", "source", "status"]} rows={samples.map((s) => [s.code, s.source, t(s.status)])} />;
}
