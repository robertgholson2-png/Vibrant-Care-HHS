// Contact details and shared settings. Page copy lives in pages.json (copied from the live site).
import pages from "./pages.json";
export { pages };

export const site = {
  name: "Vibrant Care",
  legalName: "Vibrant Care Home Health",
  phone: "(832) 308-8532",
  phoneHref: "tel:+18323088532",
  email: "admin@vibrantcare.health",
  emails: ["admin@vibrantcare.health", "Rgholson@vibrantcare.health", "ar@vibrantcare.health", "ap@vibrantcare.health"],
  address: ["1 Riverway Dr #1700", "Houston, TX 77056"],
  hours: ["Mon – Fri: 8am – 6pm", "24/7 Care Available"],
  taglines: ["Compassionate Care", "Vibrant Lives", "Better Together"],
  // TODO: add real profile URLs. The live site links to the bare facebook.com / instagram.com / linkedin.com homepages.
  social: { facebook: "https://www.facebook.com/", instagram: "https://www.instagram.com/", linkedin: "https://www.linkedin.com/" },
};

// Photos from the original vibrantcare.health site (Getty stock licensed through GoDaddy).
export const images = {
  homeHero: "/images/home-hero.jpg",
  homeCta: "/images/home-cta-split.jpg",
  aboutHero: "/images/about-hero.jpg",
  aboutStory: "/images/about-story.jpg",
  careersHero: "/images/careers-hero.jpg",
  servicesHero: "/images/services-hero.jpg",
  services: {
    s1: "/images/services-personal-care.jpg",
    s2: "/images/services-companionship.jpg",
    s3: "/images/services-meal-prep.jpg",
    s4: "/images/services-housekeeping.jpg",
    s5: "/images/services-supervision-safety.jpg",
    s6: "/images/services-alzheimers-dementia.jpg",
    s7: "/images/services-post-surgery-care.jpg",
  } as Record<string, string>,
};

export const nav = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
];

export const insurers = [
  { name: "Community Health Choice", logo: "/images/insurers/community-health-choice.png" },
  { name: "Molina Healthcare of Texas", logo: "/images/insurers/molina.png" },
  { name: "UnitedHealthcare Community Plan", logo: "/images/insurers/unitedhealthcare.png" },
  { name: "Texas Children's Health Plan", logo: "/images/insurers/texas-childrens.png" },
  { name: "Amerigroup / Wellpoint", logo: "/images/insurers/wellpoint.png" },
];

// Footer service links → anchors on the Services page.
export const footerServices = [
  { id: "s1", label: "Personal Care" },
  { id: "s2", label: "Companionship" },
  { id: "s3", label: "Meal Prep & Grocery Shopping" },
  { id: "s5", label: "Supervision & Safety" },
  { id: "s4", label: "Light Housekeeping" },
];

// Sends a form to the /api/contact function, which emails it to the office.
export async function sendForm(kind: "contact" | "application", fields: Record<string, FormDataEntryValue | null>) {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind, fields }),
  });
  if (!res.ok) throw new Error(`Form failed (${res.status})`);
}
