import { HandHeart, Heart, House, ShieldCheck } from "lucide-react";
import { CtaSplit } from "../components/CtaSplit";
import { Container, Eyebrow, PageHero, h2, tones } from "../components/Section";
import { images, pages } from "../content/site";

const about = pages.about;
const valueIcons = [Heart, HandHeart, House, ShieldCheck];

export default function About() {
  return (
    <>
      <PageHero title={about.hero.headline} intro={about.hero.subheadline} image={images.aboutHero} alt="Vibrant Care team with senior clients" />

      <section className="py-16 md:py-24 bg-background">
        <Container className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <Eyebrow>{about.story.section_label}</Eyebrow>
            <h2 className={h2}>{about.story.headline}</h2>
            {about.story.paragraphs.map((p) => <p key={p.id} className="text-muted-foreground leading-relaxed mb-4">{p.text}</p>)}
          </div>
          <div className="relative">
            <img src={images.aboutStory} alt="Caregiver and senior client sharing a warm moment" className="rounded-2xl w-full aspect-[4/3] object-cover" loading="lazy" />
            <div className="absolute -bottom-6 left-6 bg-primary text-primary-foreground rounded-2xl px-6 py-4 shadow-lg">
              <div className="font-heading text-3xl font-bold leading-none">{about.story.stat.value}</div>
              <div className="text-sm text-white/85 mt-1">{about.story.stat.label}</div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24 bg-muted">
        <Container>
          <div className="max-w-3xl mx-auto text-center mb-12">
            <Eyebrow>{about.mission.section_label}</Eyebrow>
            <h2 className={h2}>{about.mission.headline}</h2>
            <p className="text-foreground/80 text-lg leading-relaxed">{about.mission.statement}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {about.mission.values.map((v, i) => {
              const Icon = valueIcons[i % valueIcons.length];
              return (
                <div key={v.id} className="bg-card rounded-2xl p-7 border border-border">
                  <div className={`w-12 h-12 rounded-2xl ring-1 flex items-center justify-center mb-4 ${tones[i % tones.length]}`} aria-hidden><Icon className="w-6 h-6" strokeWidth={1.75} /></div>
                  <h3 className="text-foreground mb-2 font-semibold text-lg">{v.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{v.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <CtaSplit cta={about.cta} muted />
    </>
  );
}
