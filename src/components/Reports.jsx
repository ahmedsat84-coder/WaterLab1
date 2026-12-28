import { useTranslation } from "react-i18next";
import LabTests from "./LabTests";

export default function Reports() {
  const { t } = useTranslation();
  return (
    <>
      <fieldset disabled><LabTests /></fieldset>
      <button className="btn mt-(--space-2)" onClick={() => window.print()}>{t("print")}</button>
    </>
  );
}
