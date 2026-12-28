import { useTranslation } from "react-i18next";
import Samples from "./Samples";
import { samples } from "../data";

export default function Dashboard() {
  const { t } = useTranslation();
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-(--space-3)">
        {["received", "compliant", "nonCompliant"].map((s) => (
          <div key={s} className="bg-card border border-border rounded-(--radius) p-(--space-2)">
            {t(s)}<p className="text-3xl font-bold">{samples.filter((x) => x.status === s).length}</p>
          </div>
        ))}
      </div>
      <Samples />
    </>
  );
}
