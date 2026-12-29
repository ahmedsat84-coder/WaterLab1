import { useTranslation } from "react-i18next";
import useApi from "../useApi";
import Samples from "./Samples";

export default function Dashboard() {
  const { t } = useTranslation();
  const { data } = useApi("/api/stats");
  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-(--space-3)">
        {["samplesToday", "pending", "compliant", "outOfSpec"].map((key) => (
          <div key={key} className="bg-card border border-border rounded-(--radius) p-(--space-2)">
            {t(key)}<p className="text-3xl font-bold">{data?.[key] ?? "-"}</p>
          </div>
        ))}
      </div>
      <Samples limit={10} />
    </>
  );
}
