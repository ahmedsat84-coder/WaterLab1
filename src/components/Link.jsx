import { NavLink } from "react-router";
import { useTranslation } from "react-i18next";

export default function Link({ item, onSelect }) {
  const { t } = useTranslation();
  return (
    <li>
      <NavLink to={item.to} end onClick={onSelect}
        className={({ isActive }) => `flex items-center gap-(--space-1) p-(--space-1) rounded-(--radius) ${isActive ? "bg-primary text-primary-foreground" : ""}`}>
        <item.icon size={15} /> {t(item.label)}
      </NavLink>
    </li>
  );
}
