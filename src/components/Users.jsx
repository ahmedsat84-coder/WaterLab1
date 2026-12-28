import { useTranslation } from "react-i18next";
import Table from "./Table";
import { users } from "../data";

export default function Users() {
  const { t } = useTranslation();
  return <Table head={["name", "role","password"]} rows={users.map((u) => [u.name, t(u.role)])} />;
}
