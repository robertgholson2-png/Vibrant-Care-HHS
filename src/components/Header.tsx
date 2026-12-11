import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import { nav, site } from "../content/site";
import { Logo } from "./Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `text-sm transition-colors hover:text-primary ${isActive ? "text-primary font-semibold" : "font-medium text-foreground/70"}`;

  return (
    <header className="fixed top-0 inset-x-0 z-50 transition-all duration-300 bg-background/85 md:bg-background/60 backdrop-blur-lg backdrop-saturate-150 border-b border-white/60 shadow-[0_1px_12px_rgba(15,40,80,0.06)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link to="/" aria-label={`${site.legalName} home`}><Logo /></Link>
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          {nav.map((n) => <NavLink key={n.to} to={n.to} end className={linkCls}>{n.label}</NavLink>)}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <a href={site.phoneHref} className="flex items-center gap-1.5 text-sm font-medium text-foreground/70 hover:text-primary">
            <Phone className="w-3.5 h-3.5" />{site.phone}
          </a>
          <Link to="/contact" className="h-9 inline-flex items-center rounded-full px-5 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold shadow-sm">
            Get Care Now
          </Link>
        </div>
        <button className="md:hidden -mr-2 w-11 h-11 grid place-items-center text-foreground/80" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      {open && (
        <nav className="md:hidden border-t border-border bg-background px-4 pt-2 pb-5 flex flex-col shadow-lg max-h-[calc(100dvh-4rem)] overflow-y-auto">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end
              className={({ isActive }) => `py-3.5 border-b border-border/60 text-base ${isActive ? "text-primary font-semibold" : "font-medium text-foreground/80"}`}>
              {n.label}
            </NavLink>
          ))}
          <Link to="/contact" className="mt-5 h-12 inline-flex items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold shadow-sm">Get Care Now</Link>
          <a href={site.phoneHref} className="mt-3 h-12 inline-flex items-center justify-center gap-2 rounded-full border border-border font-medium text-primary"><Phone className="w-4 h-4" />Call {site.phone}</a>
        </nav>
      )}
    </header>
  );
}
