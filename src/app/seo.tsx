import type { Metadata } from "next";
import {
  call,
  cities,
  email,
  serviceSlug,
  services,
  type BookingService,
} from "./business";

export const googleProfile =
  process.env.GOOGLE_BUSINESS_URL || "https://share.google/7sCyeOxlxSxKZqpKY";
export const origin = new URL(
  process.env.SITE_URL || "https://servorapest.netlify.app",
).origin;
export const serviceUrl = (name: BookingService, city?: string) =>
  origin + "/services/" + serviceSlug(name, city);

export function pageMetadata(
  title: string,
  description: string,
  image: string,
  service?: BookingService,
  city?: string,
): Metadata {
  const url = service ? serviceUrl(service, city) : origin + "/";
  const images = [origin + "/" + image + ".webp"];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_PK",
      siteName: "SERVORA",
      title,
      description,
      url,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export function LocalSearch({
  service,
  city,
  questions,
}: {
  service?: BookingService;
  city?: string;
  questions: string[][];
}) {
  const areaServed = cities.map((name) => ({
    "@type": "City",
    name,
    containedInPlace: { "@type": "Country", name: "Pakistan" },
  }));
  const provider = { "@id": origin + "/#business" };
  const graph: object[] = [
    {
      ...provider,
      "@type": "LocalBusiness",
      name: "SERVORA",
      url: origin + "/",
      telephone: call.slice(4),
      email,
      areaServed,
      logo: origin + "/servora.svg",
      image: origin + "/villa.webp",
      sameAs: [googleProfile],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Pest control and property care",
        itemListElement: services.map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name, url: serviceUrl(name) },
        })),
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: questions.map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    },
  ];
  if (service) {
    graph.push(
      {
        "@type": "Service",
        name: city ? service + " in " + city : service,
        serviceType: service,
        url: serviceUrl(service, city),
        provider,
        areaServed: city
          ? areaServed.filter((area) => area.name === city)
          : areaServed,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: origin + "/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: origin + "/#services",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: city ? service + " in " + city : service,
            item: serviceUrl(service, city),
          },
        ],
      },
    );
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": graph,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
