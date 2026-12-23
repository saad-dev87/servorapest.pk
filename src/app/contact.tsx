import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { googleProfile } from "./seo";
import { Brand, WhatsAppIcon } from "./brand";
import {
  call,
  email,
  phone,
  serviceWhatsApp,
  whatsapp,
  type Service,
} from "./business";
import { Enquiry } from "./enquiry";

export function Contact({ service }: { service?: Service }) {
  return (
    <section id="contact">
      <div className="wrap space split">
        <div>
          <p className="label">Contact Servora</p>
          <h2>
            Book a free <em>inspection.</em>
          </h2>
          <a href={call}>
            <Phone />
            {phone}
          </a>
          <a href={"mailto:" + email}>
            <Mail />
            {email}
          </a>
          <a href={googleProfile} target="_blank" rel="noopener noreferrer">
            <MapPin />
            View SERVORA on Google
          </a>
        </div>
        <Enquiry key={service} service={service} />
      </div>
    </section>
  );
}

export function Footer({ service }: { service?: Service }) {
  return (
    <>
      <footer className="wrap">
        <Brand />
        <span>Pest control &amp; property care</span>
        <a href="#home">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
      <div
        className="mobileContact"
        role="navigation"
        aria-label="Quick contact"
      >
        <a href={call}>
          <Phone size={18} />
          Call us
        </a>
        <a
          href={service ? serviceWhatsApp(service) : whatsapp()}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon />
          WhatsApp
        </a>
      </div>
    </>
  );
}
