import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Moon, Sun, Menu } from "lucide-react";

export default function Header({ loggedIn, userName, onLogout, onMenu }) {
  const { t, i18n } = useTranslation();
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <header className="bg-card flex items-center gap-(--space-2) py-(--space-2) px-(--space-3) border-b border-border">
      {loggedIn && <button className="md:hidden" onClick={onMenu} aria-label={t("menu")}><Menu /></button>}
      <h1 className="text-primary font-bold me-auto">WaterLab</h1>
      <select className="rounded border border-border bg-card" value={i18n.resolvedLanguage?.slice(0, 2)}
        onChange={(e) => i18n.changeLanguage(e.target.value)}>
        <option value="en">EN</option>
        <option value="ar">عربي</option>
      </select>
      <button onClick={() => setDark(!dark)} aria-label={t("theme")}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
      {loggedIn && <bdi>{userName}</bdi>}
      {loggedIn && <button className="btn" onClick={onLogout}>{t("logout")}</button>}
    </header>
  );
}
