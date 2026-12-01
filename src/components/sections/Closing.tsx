import Image from "next/image";
import { AtSign, Mail } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { closing } from "@/content/site";

const contactIcons = { instagram: AtSign, email: Mail } as const;

export function Closing() {
  return (
    <section id="contacto" aria-labelledby="closing-title" className="editorial-wrap contact-section">
      <Reveal className="contact-art contour-pattern">
        <Eyebrow>{closing.eyebrow}</Eyebrow>
        <h2 id="closing-title" className="editorial-title closing-title">
          {closing.title.map((line) => <span className="closing-line" key={line}>{line}</span>)}
          <strong>{closing.highlight}</strong>
          <span className="pixel-arrow" aria-hidden="true" />
        </h2>
        <p className="contact-intro">{closing.text}</p>
        <ul className="contact-links">
          {closing.contacts.map((contact) => {
            const Icon = contactIcons[contact.kind];
            return (
              <li key={contact.label}>
                <a href={contact.href}>
                  <Icon aria-hidden="true" size={16} />
                  {contact.label}
                </a>
              </li>
            );
          })}
        </ul>
        <Image src="/brand/cromo.webp" alt="" width={405} height={440} className="closing-chrome" unoptimized />
      </Reveal>
      <Reveal delay={0.1}>
        <ContactForm />
      </Reveal>
    </section>
  );
}
