import { useEffect, useState } from "react";
import { Routes, Route } from "react-router";
import { useTranslation } from "react-i18next";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Login from "./components/Login";
import { pages } from "./pages";

export default function App() {
  const { i18n } = useTranslation();
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : null))
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setChecking(false));
  }, []);

  async function logout() {
    const res = await fetch("/api/auth/logout", { method: "POST" });
    if (res.ok || res.status === 401) setUser(null);
  }

  useEffect(() => {
    document.documentElement.lang = i18n.language;
    document.documentElement.dir = i18n.dir(i18n.language);
  }, [i18n, i18n.language]);

  if (checking) return null;

  // Show only the pages this role may open (the server checks the role again)
  const allowed = pages.filter((p) => !p.roles || p.roles.includes(user?.role));

  return (
    <div className="min-h-screen flex flex-col">
      <Header loggedIn={!!user} userName={user?.name} onLogout={logout} onMenu={() => setOpen(!open)} />
      {user ? (
        <div className="flex flex-1 flex-col md:flex-row">
          <Sidebar links={allowed} open={open} onSelect={() => setOpen(false)} />
          <main className="flex-1 p-(--space-3) overflow-x-auto">
            <Routes>
              {allowed.map(({ to, component: Page }) => <Route key={to} path={to} element={<Page user={user} />} />)}
            </Routes>
          </main>
        </div>
      ) : (
        <Login onLogin={setUser} />
      )}
    </div>
  );
}
