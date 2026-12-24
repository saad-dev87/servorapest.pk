import { serviceSlug } from "../business";

export const locations = (
  [
    {
      city: "Islamabad",
      name: "Pest control",
      image: "kitchen",
      intro:
        "Seeing cockroaches around the sink in a G-11 apartment or ants along a kitchen window in F-10? Book a free pest inspection in Islamabad.",
      check:
        "Note which cupboards or drains are close to the activity. In a flat, check whether insects also appear near the pipes that run between floors.",
      approach:
        "Share your sector, floor and the rooms affected. If a shared utility shaft needs inspection, ask building management about access before the visit.",
      question: "Should I book for my flat or the whole building?",
      answer:
        "Start with your flat. If neighbours have seen the same signs, mention that when booking so we can discuss whether shared spaces also need a check.",
    },
    {
      city: "Rawalpindi",
      name: "Pest control",
      image: "pests",
      intro:
        "From a shop in Saddar to a house in Satellite Town, arrange a free inspection for rodents, cockroaches or other pests in Rawalpindi.",
      check:
        "Look for gnawed packaging near stock, droppings along walls or insects behind appliances. Note whether signs appear after closing or when a delivery arrives.",
      approach:
        "Tell us if a storeroom opens onto a shared lane or connects to living quarters. Include business hours and any restrictions around food preparation.",
      question: "What if I find droppings near stored food?",
      answer:
        "Keep people and pets away from the area. Avoid sweeping or vacuuming dry droppings. Tell us where you found them and whether any packaging is damaged.",
    },
    {
      city: "Islamabad",
      name: "Termite control",
      image: "inspection",
      intro:
        "Building in Islamabad? Arrange a free termite inspection while the foundation or floor base is still accessible, before the next stage of construction.",
      check:
        "Check the site schedule for backfilling, pipe installation and floor casting. Note where new floors will meet existing walls, especially when extending a house.",
      approach:
        "Send your sector or housing society, plot size and current construction stage. Ask your contractor when the prepared ground will be accessible for treatment.",
      question: "Can I still request treatment if part of the floor is cast?",
      answer:
        "Yes. Identify which rooms are finished and which areas remain open. An inspection can help separate the work possible before casting from treatment needed in finished rooms.",
    },
    {
      city: "Rawalpindi",
      name: "Termite control",
      image: "inspection",
      intro:
        "Found mud trails on a door frame or damaged wood behind a cupboard? Request a free termite inspection for an existing property in Rawalpindi.",
      check:
        "Trace visible trails by sight from skirting boards to the nearest frame. Check the other side of the wall if accessible. Leave the tubes intact for inspection.",
      approach:
        "For a house divided into portions, mention which floor shows damage and whether the ground floor is accessible. Share your neighbourhood, such as Chaklala or Westridge.",
      question: "Should I replace the affected door frame first?",
      answer:
        "If it is safe to leave in place, have it inspected before replacement. New timber can be damaged again if termites still have a route into the frame.",
    },
    {
      city: "Islamabad",
      name: "Waterproofing",
      image: "basement",
      intro:
        "Does a basement wall in Islamabad turn damp after rain? Request a free inspection to check the pattern of seepage before choosing a waterproofing treatment.",
      check:
        "Photograph the highest point of the stain and the joint between the wall and floor. From a safe spot outside, check whether a downpipe empties beside that wall.",
      approach:
        "Include your sector and explain whether the outside wall faces a garden, paved driveway or adjoining property. Exterior access affects which repairs are possible.",
      question: "What if the basement stays damp through dry weather?",
      answer:
        "Mention nearby water lines, bathrooms and signs of condensation. A plumbing leak or poor ventilation may need attention before any waterproofing work.",
    },
    {
      city: "Rawalpindi",
      name: "Waterproofing",
      image: "rooftop",
      intro:
        "Ceiling stains after rain or a leak below an upstairs bathroom? Book a free waterproofing inspection for your Rawalpindi home or business.",
      check:
        "Record when fresh marks appear. Compare the position of the stain with the roof drain, water tank or bathroom above. Water can travel along a slab before dripping.",
      approach:
        "Share your locality and a photo of the ceiling. If another household uses the upper portion, arrange permission to check the space above the leak.",
      question:
        "Can the inspection start if I only have access to the lower portion?",
      answer:
        "Photos and a check from below can help narrow down the source. Confirming the cause may require access to the roof, terrace or bathroom above.",
    },
  ] as const
).map((page) => ({ ...page, slug: serviceSlug(page.name, page.city) }));
