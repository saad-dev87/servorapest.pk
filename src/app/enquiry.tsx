"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { WhatsAppIcon } from "./brand";
import {
  cities,
  email,
  services,
  whatsapp,
  type BookingService,
} from "./business";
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

export function Enquiry({
  service,
  city,
}: {
  service?: BookingService;
  city?: string;
}) {
  const [draft, setDraft] = useState<{ url: string; channel: string }>();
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
    const byEmail =
      (event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") ===
      "email";
    const url = byEmail
      ? "mailto:" +
        email +
        "?subject=" +
        encodeURIComponent("Free inspection – " + text("service")) +
        "&body=" +
        encodeURIComponent(message)
      : whatsapp(message);
    setDraft({ url, channel: byEmail ? "email" : "WhatsApp" });
    window.open(url, "_blank", "noopener,noreferrer");
  }
  return (
    <form onSubmit={request} onChange={() => setDraft(undefined)}>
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
        <select required name="city" defaultValue={city ?? ""}>
          <option value="" disabled>
            Select city
          </option>
          {cities.map((city) => (
            <option key={city}>{city}</option>
          ))}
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
          {(service === "Pest control" || service === "Waterproofing") && (
            <option>{service}</option>
          )}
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
      <button type="submit" value="email" className="wide emailDraft">
        Use email instead
      </button>
      <small className="wide" role="status">
        {draft ? (
          <>
            Send the message in {draft.channel} to request your visit.{" "}
            <button
              type="button"
              className="underline"
              onClick={() => {
                window.open(draft.url, "_blank", "noopener,noreferrer");
              }}
            >
              Reopen {draft.channel}
            </button>
          </>
        ) : (
          "Review and send your request in WhatsApp or your email app. We’ll arrange a time with you there."
        )}
      </small>
    </form>
  );
}
