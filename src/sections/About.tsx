import { about } from "@/content/profile";
import { Section, SectionHeading } from "@/components/Section";

export function About() {
  const [lead, ...rest] = about.paragraphs;
  return (
    <Section id="about">
      <SectionHeading id="about" index="01" eyebrow="About" title="Software that works for people, in their own language." />
      <div data-reveal>
        <p className="max-w-[60ch] text-step-2 leading-snug text-ink">{lead}</p>
        <div className="mt-10 grid gap-6 border-t border-border pt-10 text-step-1 text-slate *:min-w-0 md:grid-cols-2 md:gap-12">
          {rest.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}
