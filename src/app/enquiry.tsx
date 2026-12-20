"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { WhatsAppIcon } from "./brand";
import { services, whatsapp, type Service } from "./business";
import { chooseService } from "./showcase";

export function TermiteLink() {
  return (
    <a
      className="btn gold"
      href="#contact"
      onClick={() => chooseService("Termite control")}
    >
      Request a termite inspection <ArrowUpRight size={19} />
    </a>
  );
}

export function Enquiry({ service }: { service?: Service }) {
  const [link, setLink] = useState("");
  function request(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = (name: string) => String(form.get(name)).trim();
    const message = [
      "Hello SERVORA, I’d like a free inspection.",
      "Name: " + text("name"),
      "City: " + text("city"),
      "Service: " + text("service"),
      text("details"),
    ]
      .filter(Boolean)
      .join("\n");
    const url = whatsapp(message);
    setLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }
  return (
    <form onSubmit={request} onChange={() => setLink("")}>
      <label>
        Your name
        <input
          required
          pattern=".*\S.*"
          maxLength={80}
          name="name"
          placeholder="Full name"
          autoComplete="name"
        />
      </label>
      <label>
        City
        <select required name="city" defaultValue="">
          <option value="" disabled>
            Select city
          </option>
          <option>Rawalpindi</option>
          <option>Islamabad</option>
        </select>
      </label>
      <label className="wide">
        Service
        <select
          id="service"
          name="service"
          defaultValue={service ?? "Help me choose"}
        >
          <option>Help me choose</option>
          {services.map((service) => (
            <option key={service}>{service}</option>
          ))}
        </select>
      </label>
      <label className="wide">
        Details (optional)
        <textarea
          name="details"
          maxLength={500}
          rows={3}
          placeholder="Your area and what you’ve noticed"
        />
      </label>
      <button className="btn gold wide">
        <WhatsAppIcon /> Continue to WhatsApp
      </button>
      <small className="wide" role="status">
        {link ? (
          <>
            Send the message in WhatsApp to request your visit.{" "}
            <a href={link}>Reopen WhatsApp</a>
          </>
        ) : (
          "Review and send your request in WhatsApp. We’ll arrange a time with you there."
        )}
      </small>
    </form>
  );
}
