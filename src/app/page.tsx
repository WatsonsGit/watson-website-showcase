import { Nav, Footer } from "@/components/layout";
import {
  Hero,
  AboutPreview,
  D5Method,
  IntegratedFounder,
  Ecosystem,
  ContentSection,
  Consulting,
  NewsletterCTA,
} from "@/components/sections";
import JsonLd from "@/components/JsonLd";

const personSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Watson Saintsulne",
  url: "https://imwatson.io",
  jobTitle: "Founder, Life Performance Mastery",
  description:
    "Helping multi-gifted solo founders stop living divided and start living defined.",
  sameAs: [
    "https://youtube.com/@watsonsaintsulne",
    "https://x.com/imwatson_os",
    "https://instagram.com/i.m.watson",
    "https://linkedin.com/in/watson-saintsulne",
  ],
  affiliation: [
    { "@type": "Organization", name: "Edenville Labs LLC" },
    { "@type": "Organization", name: "Covenant Real Estate Investment Group" },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={personSchema} />
      <Nav />
      <Hero />
      <AboutPreview />
      <D5Method />
      <IntegratedFounder />
      <Ecosystem />
      <ContentSection />
      <Consulting />
      <NewsletterCTA />
      <Footer />
    </>
  );
}
