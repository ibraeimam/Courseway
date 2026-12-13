import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { LogOut, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { useApp } from "../../context/AppContext";

const links = [["dashboard", "Dashboard"], ["catalog", "Browse courses"], ["courses", "My courses"], ["schedule", "My schedule"]];

export default function Topbar({ active }) {
  const { dark, setDark, student } = useApp();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const toggle = () => setDark((value) => !value);
  const logout = () => {
    setOpen(false);
    navigate("/login");
  };
  return (
    <>
      <header className="h-[88px] border-b border-[var(--border)] bg-[var(--white)] flex items-center max-md:h-[76px]">
        <div className="mx-auto flex h-full w-[calc(100%-160px)] max-w-[1280px] items-center max-xl:w-[calc(100%-48px)]">
          <Link to={isAdmin ? "/admin" : "/dashboard"} className="text-[26px] leading-[38px] font-extrabold tracking-[-0.5px] text-[var(--navy)] no-underline">courseway</Link>
          <nav className="ml-[84px] flex h-full items-center gap-10 max-[900px]:hidden" aria-label="Primary">
            {isAdmin ? <NavLink to="/admin" className="relative flex h-full items-center text-sm font-semibold no-underline text-[var(--blue)] after:absolute after:bottom-0 after:left-[-8px] after:right-[-8px] after:h-[3px] after:rounded-lg after:bg-[var(--blue)]">Admin dashboard</NavLink> :
              links.map(([route, label]) => <NavLink key={route} to={`/${route}`} className={({ isActive }) => `relative flex h-full items-center text-sm font-semibold no-underline text-[var(--muted)] ${isActive || active === route ? "text-[var(--blue)] after:absolute after:bottom-0 after:left-[-8px] after:right-[-8px] after:h-[3px] after:rounded-lg after:bg-[var(--blue)]" : ""}`}>{label}</NavLink>)}
          </nav>
          <div className="ml-auto flex items-center gap-[22px] max-[900px]:hidden">
            <button className="grid size-8 place-items-center border-0 bg-transparent text-[var(--navy)]" onClick={toggle} aria-label="Toggle dark mode">{dark ? <Moon size={21} /> : <Sun size={21} />}</button>
            <div className="grid gap-0.5"><strong className="text-sm text-[var(--slate)]">{student.name}</strong><span className="text-xs text-[var(--muted)]">ID {student.id}</span></div>
          </div>
          <button className="ml-auto hidden border-0 bg-transparent text-[var(--navy)] max-[900px]:block" onClick={() => setOpen(true)} aria-label="Open navigation"><Menu size={25} /></button>
        </div>
      </header>
      {open && <div className="fixed inset-0 z-40 bg-slate-900/30" onMouseDown={(event) => event.target === event.currentTarget && setOpen(false)}>
        <aside className="drawer-enter absolute right-0 top-0 bottom-0 w-[320px] bg-[var(--white)] p-6">
          <div className="flex items-center justify-between"><div className="text-[26px] font-extrabold text-[var(--navy)]">courseway</div><button className="border-0 bg-transparent text-[var(--navy)]" onClick={() => setOpen(false)} aria-label="Close navigation"><X /></button></div>
          <nav className="mt-[30px] grid">
            {isAdmin ? <Link to="/admin" onClick={() => setOpen(false)} className="flex h-[52px] items-center border-b border-[var(--border)] text-sm font-bold no-underline text-[var(--blue)]">Admin dashboard</Link> :
              links.map(([route, label]) => <Link key={route} to={`/${route}`} onClick={() => setOpen(false)} className={`flex h-[52px] items-center border-b border-[var(--border)] text-sm font-bold no-underline ${location.pathname === `/${route}` ? "text-[var(--blue)]" : "text-[var(--muted)]"}`}>{label}</Link>)}
            <button className="mt-6 min-h-12 rounded-lg border border-[var(--border)] bg-[var(--white)] text-[var(--blue)] font-bold" onClick={toggle}>{dark ? "Light mode" : "Dark mode"}</button>
            <button className="mt-3 flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--white)] text-sm font-bold text-[var(--muted)]" onClick={logout}><LogOut size={17} />Log out</button>
          </nav>
        </aside>
      </div>}
    </>
  );
}
