import { Link } from "react-router-dom";
import { Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { footerServices, nav, site } from "../content/site";
import { Logo } from "./Logo";

// Matches the footer from the original GoDaddy site: one stacked column on phones,
// four columns on desktop, serif section headings, roomy 16px links.
const quickLinks = nav.map((n) => (n.to === "/about" ? { ...n, label: "About Us" } : n));

function Heading({ children }: { children: string }) {
  return (
    <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.12em] mb-6 text-white/40">
      {children}
    </h3>
  );
}

export function Footer() {
  const socials = [
    { href: site.social.facebook, label: "Facebook", Icon: Facebook },
    { href: site.social.instagram, label: "Instagram", Icon: Instagram },
    { href: site.social.linkedin, label: "LinkedIn", Icon: Linkedin },
  ].filter((s) => s.href);

  return (
    <footer className="bg-footer-bg text-footer-fg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-14">
        <div>
          <Link to="/" className="inline-block mb-8"><Logo light /></Link>
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-accent leading-loose mb-6">
            {site.taglines.map((t, i) => (
              <span key={t}>
                {i > 0 && <span className="mx-2.5 text-white/40" aria-hidden="true">•</span>}
                {t}
              </span>
            ))}
          </p>
          <p className="text-base leading-relaxed mb-8 text-white/60">
            Compassionate home care for Houston's seniors — helping families find peace of mind.
          </p>
          {socials.length > 0 && (
            <div className="flex gap-3">
              {socials.map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-primary flex items-center justify-center transition-colors">
                  <Icon className="w-4 h-4 text-white/80" />
                </a>
              ))}
            </div>
          )}
        </div>
        <div>
          <Heading>Our Services</Heading>
          <ul className="flex flex-col gap-3">
            {footerServices.map((s) => (
              <li key={s.id}><Link to={`/services#${s.id}`} className="text-base text-white/60 hover:text-white">{s.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <Heading>Quick Links</Heading>
          <ul className="flex flex-col gap-3">
            {quickLinks.map((n) => <li key={n.to}><Link to={n.to} className="text-base text-white/60 hover:text-white">{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <Heading>Contact Us</Heading>
          <ul className="flex flex-col gap-7 text-base text-white/60">
            <li className="flex gap-4"><MapPin className="w-5 h-5 mt-0.5 shrink-0 text-accent" /><span className="leading-snug">{site.address[0]}<br />{site.address[1]}</span></li>
            <li className="flex gap-4"><Phone className="w-5 h-5 mt-0.5 shrink-0 text-accent" /><a href={site.phoneHref} className="hover:text-white">{site.phone}</a></li>
            <li className="flex gap-4"><Mail className="w-5 h-5 mt-0.5 shrink-0 text-accent" /><span className="flex flex-col gap-1 min-w-0 break-words">{site.emails.map((e) => <a key={e} href={`mailto:${e}`} className="hover:text-white">{e}</a>)}</span></li>
            <li className="flex gap-4"><Clock className="w-5 h-5 mt-0.5 shrink-0 text-accent" /><span className="leading-snug">{site.hours[0]}<br />{site.hours[1]}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm text-white/40">
          <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved. Licensed &amp; Insured in Texas.</p>
          <div className="flex gap-6 justify-center">
            <Link to="/privacy" className="hover:text-white/70">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white/70">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
