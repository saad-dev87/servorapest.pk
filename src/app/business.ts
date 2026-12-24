export const phone = "03469618293";
export const cities = ["Rawalpindi", "Islamabad"];
const international = "92" + phone.slice(1);
export const call = "tel:+" + international;
export const email = "servora.pk@gmail.com";

export function whatsapp(
  message = "Hello SERVORA, I’d like to discuss a free inspection.",
) {
  return (
    "https://wa.me/" + international + "?text=" + encodeURIComponent(message)
  );
}

export const categories = [
  {
    title: "Pest control",
    image: "pests",
    details:
      "Choose the pest you’ve spotted, or request a general inspection if you’re unsure.",
    options: [
      "General pest control",
      "Termite control",
      "Cockroach control",
      "Mosquito control",
      "Rodent control",
      "Bed bug treatment",
      "Fumigation services",
    ],
  },
  {
    title: "Waterproofing",
    image: "water",
    details:
      "Tell us where you’ve noticed damp patches, leaks or seepage so we can inspect the affected area.",
    options: [
      "Roof waterproofing",
      "Bathroom waterproofing",
      "Basement waterproofing",
      "Wall seepage treatment",
    ],
  },
  {
    title: "Heat proofing",
    image: "heat",
    details:
      "If rooms beneath your roof become uncomfortable in summer, request an assessment for a heat-reflective roof treatment.",
    options: ["Roof heat proofing"],
  },
  {
    title: "Water tank cleaning",
    image: "tank",
    details:
      "Request cleaning for a residential or commercial water storage tank. Include its size and location if you know them.",
    options: ["Water tank cleaning"],
  },
] as const;

export const services = categories.map((category) => category.options).flat();
export type Service = (typeof services)[number];

export type BookingService = Service | "Pest control" | "Waterproofing";
export function serviceSlug(name: BookingService, city?: string) {
  return (city ? name + "-" + city : name).toLowerCase().replaceAll(" ", "-");
}

export function serviceWhatsApp(name: BookingService, city?: string) {
  return whatsapp(
    "Hello SERVORA, I’d like a free inspection for " +
      name.toLowerCase() +
      (city ? " in " + city : "") +
      ".",
  );
}
