import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  MapPin,
  Plus,
  ScanSearch,
  ClipboardCheck,
} from "lucide-react";
import { WhatsAppIcon } from "../../brand";
import { serviceSlug, services, serviceWhatsApp } from "../../business";
import { Contact, Footer } from "../../contact";
import { Showcase } from "../../showcase";
import { details } from "../details";
import { LocalSearch, pageMetadata } from "../../seo";
import styles from "./service.module.css";

type Props = PageProps<"/services/[slug]">;

export function generateStaticParams() {
  return services.map((name) => ({ slug: serviceSlug(name) }));
}

async function serviceFor(params: Props["params"]) {
  const { slug } = await params;
  const name = services.find((item) => serviceSlug(item) === slug);
  if (!name) notFound();
  return name;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const name = await serviceFor(params);
  return pageMetadata(
    name + " in Rawalpindi & Islamabad | SERVORA",
    "Book a free " +
      name.toLowerCase() +
      " inspection in Rawalpindi or Islamabad. " +
      details[name].intro,
    details[name].image,
    name,
  );
}

export default async function ServicePage({ params }: Props) {
  const name = await serviceFor(params);
  const detail = details[name];
  const split = name.lastIndexOf(" ");
  const questions = [
    [detail.question, detail.answer],
    [
      "How much does an inspection cost?",
      "The inspection is free in Rawalpindi and Islamabad. The cost of any work depends on the affected area and the treatment you choose.",
    ],
    [
      "How do I arrange a visit?",
      "Select your city and include your neighbourhood in the request below. Send the prepared message in WhatsApp to agree on a time, or call us directly.",
    ],
  ];

  return (
    <div id="home">
      <LocalSearch service={name} questions={questions} />
      <a className="skip" href="#main">
        Skip to service details
      </a>
      <Showcase servicePage />
      <main id="main">
        <div
          className={"wrap " + styles.trail}
          aria-label="Breadcrumb"
          role="navigation"
        >
          <Link href="/">Home</Link>
          <ChevronRight />
          <Link href="/#services">Services</Link>
          <ChevronRight />
          <span aria-current="page">{name}</span>
        </div>
        <section className={"wrap " + styles.intro}>
          <div>
            <div className="location">
              <MapPin size={18} />
              Rawalpindi &amp; Islamabad
            </div>
            <h1>
              {name.slice(0, split)} <em>{name.slice(split + 1)}</em>
            </h1>
            <p>{detail.intro}</p>
            <div className="actions">
              <a href="#contact" className="btn gold">
                Book Free Inspection <ArrowUpRight size={19} />
              </a>
              <a
                href={serviceWhatsApp(name)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn green"
              >
                <WhatsAppIcon /> WhatsApp Us
              </a>
            </div>
          </div>
          <div className={styles.photo}>
            <Image
              src={"/" + detail.image + ".webp"}
              alt=""
              fill
              preload
              sizes="(max-width: 900px) 90vw, 44vw"
            />
          </div>
        </section>
        <section className={styles.guide} aria-label="Inspection guide">
          <div className="wrap">
            <div>
              <ScanSearch />
              <h2>What to look for</h2>
              <p>{detail.check}</p>
            </div>
            <div>
              <ClipboardCheck />
              <h2>Planning the work</h2>
              <p>{detail.approach}</p>
            </div>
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
        <Contact service={name} />
        <div className={"wrap " + styles.more}>
          <Link className="textLink" href="/#services">
            Explore other services <ArrowRight size={18} />
          </Link>
        </div>
      </main>
      <Footer service={name} />
    </div>
  );
}
