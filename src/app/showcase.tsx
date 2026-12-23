"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { Brand, WhatsAppIcon } from "./brand";
import {
  call,
  categories,
  phone,
  serviceSlug,
  serviceWhatsApp,
  whatsapp,
} from "./business";

const links = [
  ["Home", "home"],
  ["Services", "services"],
  ["Why Servora", "why"],
  ["FAQs", "faqs"],
  ["Contact", "contact"],
];

const slides = [
  {
    image: "villa",
    service: undefined,
    heading: "Protect what",
    accent: "matters most.",
    description:
      "Professional pest control and property care for homes and businesses in Rawalpindi and Islamabad.",
  },
  {
    image: "inspection",
    heading: "Stop termites",
    accent: "at the source.",
    description:
      "Explore pre-construction and post-construction termite treatment for your property.",
    service: "Termite control",
  },
  {
    image: "rooftop",
    heading: "A roof ready",
    accent: "for summer.",
    description:
      "Find out how heat proofing can help keep rooms beneath a sun-exposed roof cooler.",
    service: "Roof heat proofing",
  },
] as const;

export function Showcase({ servicePage = false }: { servicePage?: boolean }) {
  const [slide, setSlide] = useState(0);
  const [menu, setMenu] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const [active, setActive] = useState(servicePage ? "services" : "home");
  const [category, setCategory] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const header = useRef<HTMLElement>(null);
  const current = slides[slide];
  const group = category === null ? null : categories[category];

  function closeMenu() {
    setMenu(false);
    setDropdown(false);
  }

  useEffect(() => {
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) closeMenu();
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      const toggle = header.current?.querySelector<HTMLButtonElement>(
        "button.hamburger[aria-expanded=true], nav button[aria-expanded=true]",
      );
      toggle?.focus();
      closeMenu();
    }
    function trackSection() {
      const visible = links.filter(
        ([, id]) =>
          (header.current?.parentElement
            ?.querySelector("#" + id)
            ?.getBoundingClientRect().top ?? Infinity) <= 145,
      );
      setActive(visible.at(-1)?.[1] ?? (servicePage ? "services" : "home"));
    }
    trackSection();
    window.addEventListener("scroll", trackSection, { passive: true });
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", trackSection);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [servicePage]);

  function showServices(index: number | null) {
    closeMenu();
    setCategory(index);
    dialog.current?.showModal();
  }

  return (
    <>
      <header
        ref={header}
        onBlur={(event) => {
          if (
            event.relatedTarget &&
            !event.currentTarget.contains(event.relatedTarget)
          )
            closeMenu();
        }}
      >
        <div className="wrap bar">
          <Brand onClick={closeMenu} />
          <button
            aria-label="Toggle navigation"
            aria-expanded={menu}
            className="hamburger"
            onClick={() => {
              setMenu(!menu);
              setDropdown(false);
            }}
          >
            {menu ? <X /> : <Menu />}
          </button>
          <nav aria-label="Main navigation" className={menu ? "expanded" : ""}>
            {links.map(([label, id]) => (
              <div key={id} className={active === id ? "active" : ""}>
                {id === "services" ? (
                  <>
                    <button
                      aria-expanded={dropdown}
                      onClick={() => setDropdown(!dropdown)}
                    >
                      Services <ChevronDown size={15} />
                    </button>
                    {dropdown && (
                      <div className="dropdown">
                        <Link href="/#services" onClick={closeMenu}>
                          Explore all services <ArrowRight size={16} />
                        </Link>
                        {categories.map((item, index) => (
                          <button
                            key={item.title}
                            onClick={() => showServices(index)}
                          >
                            {item.title}
                          </button>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={(id === "home" || id === "why" ? "/#" : "#") + id}
                    onClick={closeMenu}
                  >
                    {label}
                  </Link>
                )}
              </div>
            ))}
          </nav>
          <a href={call} className="btn green phone">
            <Phone size={17} /> {phone}
          </a>
        </div>
      </header>
      {!servicePage && (
        <>
          <section className="hero" aria-label="Featured services">
            <Image
              key={current.image}
              className="scene"
              src={"/" + current.image + ".webp"}
              fill
              sizes="(max-width: 700px) 900px, 100vw"
              alt=""
              preload={slide === 0}
              loading={slide ? "eager" : undefined}
            />
            <div className="wrap heroInner">
              <div className="location">
                <MapPin size={18} /> Rawalpindi &amp; Islamabad
              </div>
              <div aria-live="polite" aria-atomic="true">
                <h1>
                  {current.heading}
                  <em>{current.accent}</em>
                </h1>
                <p>{current.description}</p>
              </div>
              <div className="actions">
                <a
                  className="btn gold"
                  href="#contact"
                  onClick={() => chooseService(current.service)}
                >
                  Book Free Inspection <ArrowUpRight size={20} />
                </a>
                <a
                  className="btn outline"
                  href={
                    current.service
                      ? serviceWhatsApp(current.service)
                      : whatsapp()
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon /> WhatsApp Us
                </a>
              </div>
              <div className="controls">
                <span>0{slide + 1}</span>
                <span className="track">
                  <i
                    style={{ width: ((slide + 1) / slides.length) * 100 + "%" }}
                  />
                </span>
                <span>0{slides.length}</span>
                <button
                  onClick={() =>
                    setSlide((slide + slides.length - 1) % slides.length)
                  }
                  aria-label="Previous slide"
                >
                  <ArrowLeft />
                </button>
                <button
                  onClick={() => setSlide((slide + 1) % slides.length)}
                  aria-label="Next slide"
                >
                  <ArrowRight />
                </button>
              </div>
            </div>
          </section>
          <section
            id="services"
            aria-label="Our services"
            className="wrap space"
          >
            <div className="sectionHead">
              <div>
                <p className="label">What we do</p>
                <h2>Our services</h2>
              </div>
              <button className="textLink" onClick={() => showServices(null)}>
                View all services <ArrowUpRight size={19} />
              </button>
            </div>
            <div className="cards">
              {categories.map((item, index) => (
                <button
                  key={item.title}
                  className="card"
                  onClick={() => showServices(index)}
                >
                  <Image
                    width={756}
                    height={494}
                    src={"/" + item.image + ".webp"}
                    alt=""
                    sizes="(max-width: 1050px) 44vw, 22vw"
                  />
                  <span>
                    {item.title} <ArrowUpRight />
                  </span>
                </button>
              ))}
            </div>
          </section>
        </>
      )}
      <dialog
        ref={dialog}
        aria-labelledby="service-title"
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="sheet">
          <button
            className="close"
            aria-label="Close services"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <p className="label">Free inspection</p>
          <h2 id="service-title">{group?.title ?? "All services"}</h2>
          <p>
            {group?.details ??
              "Choose a service to see details or book a free inspection."}
          </p>
          {(group ? [group] : categories).map((item) => (
            <div key={item.title}>
              {!group && <h3>{item.title}</h3>}
              {item.options.map((option) => (
                <div className="serviceChoice" key={option}>
                  <Link
                    href={"/services/" + serviceSlug(option)}
                    onClick={() => dialog.current?.close()}
                  >
                    {option} <ArrowRight size={16} />
                  </Link>
                  <a
                    className="quickBook"
                    aria-label={"Book " + option}
                    href="#contact"
                    onClick={() => {
                      dialog.current?.close();
                      chooseService(option);
                    }}
                  >
                    Book
                  </a>
                </div>
              ))}
            </div>
          ))}
          {group && (
            <button
              className="textLink"
              onClick={() => {
                setCategory(null);
                dialog.current?.scrollTo(0, 0);
              }}
            >
              View all services
            </button>
          )}
        </div>
      </dialog>
    </>
  );
}

export function chooseService(service?: string) {
  const select = Array.from(
    document.querySelectorAll<HTMLSelectElement>("#service"),
  ).find((field) => field.getClientRects().length > 0);
  if (select && service) {
    select.value = service;
    select.dispatchEvent(new Event("change", { bubbles: true }));
  }
}
