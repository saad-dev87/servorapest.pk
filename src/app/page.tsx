import { Directory } from "./services/directory";
import Image from "next/image";
import { House, ClipboardCheck, MapPin, Plus } from "lucide-react";
import { Contact, Footer } from "./contact";
import { TermiteLink } from "./enquiry";
import { Showcase } from "./showcase";
import { LocalSearch, pageMetadata } from "./seo";
import { cities } from "./business";

export const metadata = pageMetadata(
  "SERVORA | Pest Control & Property Care in Rawalpindi and Islamabad",
  "Request a free inspection for pest and termite control, waterproofing, heat proofing or water tank cleaning in Rawalpindi and Islamabad.",
  "villa",
);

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
      <LocalSearch questions={questions} />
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
              sizes="(max-width: 700px) 90vw, 45vw"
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
              <div className="flex flex-wrap gap-4 mt-3 text-sm font-bold underline underline-offset-4">
                {cities.map((city) => (
                  <a
                    key={city}
                    href={
                      "https://www.google.com/maps/search/?api=1&query=" +
                      city +
                      "%2C+Pakistan"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={"View " + city + " on Google Maps"}
                  >
                    {city} ↗
                  </a>
                ))}
              </div>
            </article>
          </div>
        </section>
        <Directory />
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
