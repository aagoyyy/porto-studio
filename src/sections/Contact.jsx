import { ArrowUpRight } from "lucide-react";
import { about, contact } from "../data/profile";

const links = [
  { label: "WhatsApp", href: `https://wa.me/${contact.whatsapp}`, color: "green" },
  { label: "Email", href: `mailto:${contact.email}`, color: "coral" },
  { label: "Instagram", href: `https://www.instagram.com/${contact.instagram}/`, color: "violet" },
  { label: "LinkedIn", href: contact.linkedin, color: "amber" },
  { label: "CV", href: contact.cv, color: "coral" },
].filter(({ href }) => href);

function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Let’s make something worth watching</h2>
      <p>
        I’m open to freelance projects and job opportunities. Got a project?
        Message me on WhatsApp. Hiring? Email works best.
      </p>
      <ul>
        {links.map(({ label, href, color }) => (
          <li key={label} className={`is-${color}`}>
            <a
              href={href}
              {...(href.startsWith("mailto:")
                ? {}
                : { target: "_blank", rel: "noopener noreferrer" })}
            >
              {label}
              <ArrowUpRight aria-hidden="true" size={32} />
            </a>
          </li>
        ))}
      </ul>
      <footer>
        <span>© 2026 {about.name}</span>
        <a href="/">Back to top</a>
      </footer>
    </section>
  );
}

export default Contact;
