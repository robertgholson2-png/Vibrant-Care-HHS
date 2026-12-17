import { useState, type FormEvent } from "react";
import { ArrowRight, Briefcase, ChevronDown, CalendarClock, CircleCheckBig, GraduationCap, HandCoins, HeartHandshake, LifeBuoy, MapPin, UserCheck } from "lucide-react";
import { Container, Eyebrow, PageHero, h2, tones } from "../components/Section";
import { images, pages, sendForm, site } from "../content/site";

const careers = pages.careers;
// Job openings live in pages.json; when the list is empty the Openings section and Position field are hidden.
type Opening = { id: string; title: string; type: string; location: string; description: string; requirements: { id: string; text: string }[] };
const openings = careers.openings as Opening[];
const perkIcons = [HandCoins, GraduationCap, HeartHandshake, CalendarClock, LifeBuoy, UserCheck];
const field = "w-full rounded-lg border border-border bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary";
const chip = "cursor-pointer select-none rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-foreground/80 hover:border-primary has-[:checked]:bg-primary has-[:checked]:border-primary has-[:checked]:text-primary-foreground has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary";

// Availability options used to match caregivers with clients' schedules.
const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const shifts = ["Mornings (7am–12pm)", "Afternoons (12pm–5pm)", "Evenings (5pm–10pm)", "Overnight (10pm–7am)", "Live-in / 24-hour"];
const counties = ["Harris", "Fort Bend", "Waller", "Montgomery", "Liberty", "Brazoria"];

function Chips({ name, options, short }: { name: string; options: string[]; short?: (o: string) => string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <label key={o} className={chip}>
          <input type="checkbox" name={name} value={o} className="sr-only" />
          {short ? short(o) : o}
        </label>
      ))}
    </div>
  );
}

export default function Careers() {
  const [sent, setSent] = useState(false);
  const [open, setOpen] = useState(0);

  const [status, setStatus] = useState<"idle" | "sending" | "error" | "missing">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const list = (k: string) => d.getAll(k).join(", ");
    if (!d.getAll("days").length || !d.getAll("shifts").length) {
      setStatus("missing");
      document.getElementById("availability")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setStatus("sending");
    try {
      await sendForm("application", {
        Name: d.get("name"), Email: d.get("email"), Phone: d.get("phone"),
        Position: d.get("position") || "General application", Experience: d.get("experience"), "Work Type": d.get("worktype"),
        "Days Available": list("days"), "Shifts Available": list("shifts"), "Hours Per Week": d.get("hours"),
        "Earliest Start Date": d.get("start") || "Not given", "Counties Willing to Work": list("counties") || "Not given",
        "Reliable Transportation": d.get("transport"), "Schedule Notes": d.get("schedule_notes") || "None",
        Message: d.get("message"), company: d.get("company"),
      });
      setSent(true);
    } catch {
      setStatus("error");
    }
  }


  return (
    <>
      <PageHero title={careers.hero.headline} intro={careers.hero.subheadline} image={images.careersHero} alt="Vibrant Care caregiver team">
        <a href="#apply" className="inline-flex items-center gap-2 h-11 rounded-full px-7 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold shadow-md">Apply Now <ArrowRight className="w-4 h-4" /></a>
      </PageHero>

      <section className="py-16 md:py-24 bg-secondary/30">
        <Container>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Eyebrow>{careers.why.section_label}</Eyebrow>
            <h2 className={h2}>{careers.why.headline}</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">{careers.why.body}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {careers.why.perks.map((p, i) => {
              const Icon = perkIcons[i % perkIcons.length];
              return (
                <div key={p.id} className="bg-card rounded-2xl border border-border p-5 sm:p-7 hover:shadow-md transition-shadow">
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl ring-1 flex items-center justify-center mb-4 sm:mb-5 ${tones[i % tones.length]}`} aria-hidden><Icon className="w-7 h-7" strokeWidth={1.75} /></div>
                  <h3 className="text-foreground font-semibold mb-2 text-lg">{p.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{p.description}</p>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-12">
            <a href="#apply" className="inline-flex items-center gap-2 h-11 rounded-full px-8 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold shadow-md">Apply for the Family Caregiver Program <ArrowRight className="w-4 h-4" /></a>
          </div>
        </Container>
      </section>

      {openings.length > 0 && (
      <section className="py-16 md:py-24 bg-muted">
        <Container>
          <h2 className={`${h2} mb-10 text-center`}>Current Openings in Houston</h2>
          <div className="flex flex-col gap-4 max-w-4xl mx-auto">
            {openings.map((j, idx) => {
              const isOpen = open === idx;
              return (
                <article key={j.id} className="bg-card rounded-2xl border border-border overflow-hidden">
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : idx)}
                    className="w-full text-left px-6 py-5 flex items-start justify-between gap-4 hover:bg-muted/40 transition-colors">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-foreground font-semibold text-lg mb-2">{j.title}</h3>
                      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1.5"><Briefcase className="w-3.5 h-3.5 text-primary" />{j.type}</span>
                        <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-primary" />{j.location}</span>
                      </div>
                    </div>
                    <ChevronDown className={`w-5 h-5 mt-1 shrink-0 text-primary transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 border-t border-border pt-5">
                      <p className="text-muted-foreground text-sm leading-relaxed mb-5">{j.description}</p>
                      <p className="font-semibold text-foreground text-sm mb-3">Requirements</p>
                      <ul className="flex flex-col gap-2 mb-6">
                        {j.requirements.map((r) => (
                          <li key={r.id} className="flex gap-2 text-sm text-foreground/80"><CircleCheckBig className="w-4 h-4 shrink-0 mt-0.5 text-primary" />{r.text}</li>
                        ))}
                      </ul>
                      <a href="#apply" className="inline-flex items-center gap-2 h-9 rounded-full px-6 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold">Apply for This Role <ArrowRight className="w-3.5 h-3.5" /></a>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </Container>
      </section>
      )}

      <section id="apply" className="py-16 md:py-24 bg-background scroll-mt-16">
        <Container className="max-w-2xl">
          <div className="text-center mb-10">
            <h2 className={h2}>{careers.form.headline}</h2>
            <p className="text-muted-foreground leading-relaxed">{careers.form.subheadline}</p>
          </div>
          {sent ? (
            <div className="rounded-2xl bg-secondary p-8 text-center">
              <h3 className="font-semibold text-xl mb-2">{careers.form.success_title}</h3>
              <p className="text-foreground/80">{careers.form.success_body}</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="bg-card border border-border rounded-2xl p-6 sm:p-9 grid gap-5 shadow-sm">
              <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <label className="grid gap-1.5 text-sm font-semibold">Full Name *<input name="name" required className={field} autoComplete="name" /></label>
              <div className="grid sm:grid-cols-2 gap-5">
                <label className="grid gap-1.5 text-sm font-semibold">Email Address *<input name="email" type="email" required className={field} autoComplete="email" /></label>
                <label className="grid gap-1.5 text-sm font-semibold">Phone Number *<input name="phone" type="tel" required className={field} autoComplete="tel" /></label>
              </div>
{openings.length > 0 && (
              <label className="grid gap-1.5 text-sm font-semibold">Position of Interest *
                <select name="position" required defaultValue="" className={field}>
                  <option value="" disabled>Select a position</option>
                  {openings.map((j) => <option key={j.id}>{j.title}</option>)}
                  <option>Open to Any Role</option>
                </select>
              </label>
              )}
              <div className="grid sm:grid-cols-2 gap-5">
                <label className="grid gap-1.5 text-sm font-semibold">Years of Experience
                  <select name="experience" className={field}>
                    <option>No experience (will train)</option><option>Less than 1 year</option><option>1–3 years</option><option>3–5 years</option><option>5+ years</option>
                  </select>
                </label>
                <label className="grid gap-1.5 text-sm font-semibold">Work Type
                  <select name="worktype" className={field}>
                    <option>Full-time</option><option>Part-time</option><option>Weekends only</option><option>Flexible</option>
                  </select>
                </label>
              </div>

              <fieldset id="availability" className="grid gap-5 rounded-xl border border-border bg-secondary/30 p-5 sm:p-6 scroll-mt-24">
                <legend className="px-2 text-base font-semibold text-foreground">Your Availability</legend>
                <p className="-mt-2 text-sm text-muted-foreground">We match caregivers with clients whose schedules fit yours. Pick every day and time you can work.</p>
                <div className="grid gap-2">
                  <p className="text-sm font-semibold">Days You Can Work *</p>
                  <Chips name="days" options={days} short={(o) => o.slice(0, 3)} />
                </div>
                <div className="grid gap-2">
                  <p className="text-sm font-semibold">Times You Can Work *</p>
                  <Chips name="shifts" options={shifts} />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <label className="grid gap-1.5 text-sm font-semibold">Hours Per Week
                    <select name="hours" className={field}>
                      <option>Under 20 hours</option><option>20–30 hours</option><option>30–40 hours</option><option>40+ hours</option>
                    </select>
                  </label>
                  <label className="grid gap-1.5 text-sm font-semibold">Earliest Start Date
                    <input name="start" type="date" className={field} />
                  </label>
                </div>
                <div className="grid gap-2">
                  <p className="text-sm font-semibold">Counties You're Willing to Work In</p>
                  <Chips name="counties" options={counties} />
                </div>
                <label className="grid gap-1.5 text-sm font-semibold">Do you have reliable transportation?
                  <select name="transport" className={field}>
                    <option>Yes</option><option>No</option>
                  </select>
                </label>
                <label className="grid gap-1.5 text-sm font-semibold">Schedule Details
                  <textarea name="schedule_notes" rows={3} className={field} placeholder="Example: Mon, Wed, Fri 8am–2pm. Can't work Sunday mornings." />
                </label>
                {status === "missing" && <p role="alert" className="text-sm text-red-700">Please pick at least one day and one time you can work.</p>}
              </fieldset>
              <label className="grid gap-1.5 text-sm font-semibold">Tell Us About Yourself
                <textarea name="message" rows={5} className={field} placeholder="Share a little about your caregiving experience and why you want to join Vibrant Care…" />
              </label>
              <button type="submit" className="w-full h-11 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-md" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Submit Application"}</button>
              {status === "error" && <p role="alert" className="text-sm text-red-700 text-center">Sorry, that didn't go through. Please call us at {site.phone} or email {site.email}.</p>}
              <p className="text-xs text-muted-foreground text-center">By submitting, you agree to be contacted by Vibrant Care regarding your application.</p>
            </form>
          )}
        </Container>
      </section>
    </>
  );
}
