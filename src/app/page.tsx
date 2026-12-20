import Image from "next/image";
import { House, ClipboardCheck, MapPin, Plus } from "lucide-react";
import { Contact, Footer } from "./contact";
import { TermiteLink } from "./enquiry";
import { Showcase } from "./showcase";

const questions = [
  [
    "Is the inspection free?",
    "Yes. You can request a free inspection in Rawalpindi or Islamabad. Treatment prices depend on the service and the condition of your property.",
  ],
  [
    "What if I don’t know which pest I have?",
    "Select “Help me choose” in the form and describe what you’ve seen. You can also share a photo in WhatsApp.",
  ],
  [
    "Can you treat an existing home for termites?",
    "Yes. We offer post-construction treatment for existing buildings and pre-construction treatment for new projects.",
  ],
  [
    "Which areas can you waterproof?",
    "We handle roofs, bathrooms, basements and wall seepage. Tell us where the dampness appears and whether it gets worse after rain.",
  ],
  [
    "Do you inspect commercial properties?",
    "Yes. When requesting an inspection, mention your business type and any access or scheduling requirements.",
  ],
];

export default function Home() {
  return (
    <div id="home">
      <a href="#services" className="skip">
        Skip to services
      </a>
      <Showcase />
      <main>
        <section className="feature wrap">
          <div className="featurePhoto">
            <Image
              src="/inspection.webp"
              alt="Illustration of a technician inspecting a wooden door frame for termite damage"
              fill
              unoptimized
            />
          </div>
          <div>
            <p className="label">Termite control</p>
            <h2>Protection from the ground up.</h2>
            <p>
              Building a new home? Ask about pre-construction termite treatment
              before the floors go in.
            </p>
            <p>
              For existing buildings, mud tubes along walls or hollow-sounding
              wood are reasons to request a post-construction inspection.
            </p>
            <TermiteLink />
          </div>
        </section>
        <section className="wrap space" id="why">
          <p className="label">Why Servora</p>
          <h2>Care for your whole property.</h2>
          <div className="reasons">
            <article>
              <ClipboardCheck />
              <h3>Free inspections</h3>
              <p>
                Show us the problem in person, even if you’re unsure which
                treatment to request.
              </p>
            </article>
            <article>
              <House />
              <h3>Homes and businesses</h3>
              <p>
                Arrange pest control, roof care and water tank cleaning through
                one point of contact.
              </p>
            </article>
            <article id="areas">
              <MapPin />
              <h3>Rawalpindi &amp; Islamabad</h3>
              <p>
                We serve both cities. Share your neighbourhood on WhatsApp to
                arrange a visit.
              </p>
            </article>
          </div>
        </section>
        <section id="faqs" className="wrap space split">
          <div>
            <p className="label">FAQs</p>
            <h2>Before your visit</h2>
          </div>
          <div>
            {questions.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <Plus size={20} />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
