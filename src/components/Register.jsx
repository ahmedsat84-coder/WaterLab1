import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { parameters } from "../data";

export default function Register() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  return (
    <form className="max-w-md space-y-4" onSubmit={(e) => { e.preventDefault(); navigate("/lab-tests"); }}>
      <label className="block">{t("source")}<input className="field" required /></label>
      {parameters.map((p) => <label key={p.id} className="flex gap-2"><input type="checkbox" defaultChecked />{t(p.id)}</label>)}
      <button className="btn">{t("save")}</button>
    </form>
  );
}
