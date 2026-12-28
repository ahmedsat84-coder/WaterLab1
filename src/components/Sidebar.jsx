import Link from "./Link";

export default function Sidebar({ links, open, onSelect }) {
  return (
    <aside className={`md:w-[200px] p-(--space-2) border-e border-border md:block ${open ? "block" : "hidden"}`}>
      <ul>{links.map((link) => <Link key={link.to} item={link} onSelect={onSelect} />)}</ul>
    </aside>
  );
}
