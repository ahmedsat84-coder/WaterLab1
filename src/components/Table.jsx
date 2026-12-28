import { useTranslation } from "react-i18next";

export default function Table({ head, rows }) {
  const { t } = useTranslation();
  return (
    <table className="w-full border border-border bg-card">
      <thead><tr>{head.map((h) => <th key={h} className="p-(--space-1) text-start">{t(h)}</th>)}</tr></thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className="border-t border-border">
            {row.map((cell, j) => <td key={j} className="p-(--space-1)">{cell}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
