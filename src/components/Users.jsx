import { useTranslation } from "react-i18next";
import useApi from "../useApi";
import Table from "./Table";

export default function Users() {
  const { t } = useTranslation();
  const { data, error } = useApi("/api/users");
  if (error) return <p role="alert">{t("usersError")}</p>;
  if (!data) return <p>{t("loading")}</p>;
  const rows = data.map((u) => [u.name, <bdi>{u.username}</bdi>, t(u.role), t(u.status)]);
  return <Table head={["name", "username", "role", "status"]} rows={rows} />;
}
