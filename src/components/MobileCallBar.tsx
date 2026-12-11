import { Link, useLocation } from "react-router-dom";
import { CalendarCheck, Phone } from "lucide-react";
import { site } from "../content/site";

// Sticky call/consult bar shown only on phones, so the two main actions are always one tap away.
export function MobileCallBar() {
  const { pathname } = useLocation();
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-background/90 backdrop-blur-lg border-t border-border shadow-[0_-2px_12px_rgba(15,40,80,0.08)] px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] flex gap-2.5">
      <a href={site.phoneHref} className="flex-1 h-12 inline-flex items-center justify-center gap-2 rounded-full border border-border bg-white text-primary font-semibold text-sm">
        <Phone className="w-4 h-4" />Call Us
      </a>
      {pathname !== "/contact" ? (
        <Link to="/contact" className="flex-1 h-12 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground font-semibold text-sm shadow-sm">
          <CalendarCheck className="w-4 h-4" />Free Consultation
        </Link>
      ) : (
        <a href="#contact-form" className="flex-1 h-12 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground font-semibold text-sm shadow-sm">
          <CalendarCheck className="w-4 h-4" />Fill Out Form
        </a>
      )}
    </div>
  );
}
