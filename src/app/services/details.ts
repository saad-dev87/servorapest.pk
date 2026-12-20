import type { Service } from "../business";

type Detail = {
  image: string;
  intro: string;
  check: string;
  approach: string;
  question: string;
  answer: string;
};

export const details: Record<Service, Detail> = {
  "General pest control": {
    image: "pests",
    intro:
      "Found signs of pests but unsure what’s behind them? Start with an inspection of the rooms where you’ve noticed activity.",
    check:
      "Note where you see insects, droppings or damage and whether activity changes at night. A photo can help narrow down the cause.",
    approach:
      "Different pests need different treatment. Identifying food sources, hiding places and entry points helps determine where to treat and what to seal.",
    question: "Do I need to identify the pest before booking?",
    answer:
      "No. Describe the signs you’ve seen and the rooms affected. You can send photos in WhatsApp after opening your request.",
  },
  "Termite control": {
    image: "inspection",
    intro:
      "Plan termite protection before you build, or arrange an inspection for signs of damage in an existing home or business.",
    check:
      "Look for thin mud tubes along walls, discarded wings near windows and timber that sounds hollow. Leave visible trails intact for inspection.",
    approach:
      "Pre-construction treatment targets areas beneath floors and around foundations. In a finished building, access to affected wood and soil guides the treatment plan.",
    question: "When should I request a visit for a new build?",
    answer:
      "Get in touch while planning the foundation, before flooring covers the soil. Share your construction stage so the visit can be coordinated with your contractor.",
  },
  "Cockroach control": {
    image: "kitchen",
    intro:
      "Repeated sightings in kitchens, pantries or washrooms can point to hidden activity around food, warmth and moisture.",
    check:
      "Look for dark specks around hinges, egg cases inside cupboards and activity behind appliances after lights go out.",
    approach:
      "Targeted bait or treatment of cracks may be appropriate near hiding places. Fixing leaks and keeping food sealed helps reduce the chance of a return.",
    question: "Should I empty my kitchen before the inspection?",
    answer:
      "Keep food covered and leave access to sinks and cabinets. Ask which shelves need clearing before any treatment begins.",
  },
  "Mosquito control": {
    image: "garden",
    intro:
      "Find out where mosquitoes may be breeding around your garden, roof or courtyard and how to reduce activity near living areas.",
    check:
      "Check accessible plant trays, uncovered containers and blocked drains for standing water, especially after rain.",
    approach:
      "Removing breeding sites comes first. Where appropriate, targeted outdoor treatment can address adult mosquitoes resting in shaded vegetation.",
    question: "Will spraying alone solve the problem?",
    answer:
      "Mosquitoes can return if water continues to collect. Emptying containers regularly and covering storage tanks can help limit breeding.",
  },
  "Rodent control": {
    image: "rodent",
    intro:
      "Scratching above a ceiling or gnawed food packets can be early signs of a rodent problem. Arrange a check of likely entry routes.",
    check:
      "Note noises, chewed packaging and gaps around pipes. Keep people and pets away from droppings and avoid sweeping or vacuuming them dry.",
    approach:
      "Activity patterns help guide trap placement and monitoring. Closing entry points and protecting stored food helps prevent further access.",
    question: "What if there are children or pets on site?",
    answer:
      "Tell us before the visit. Discuss placement, restricted areas and any precautions needed before agreeing to a control method.",
  },
  "Bed bug treatment": {
    image: "bed",
    intro:
      "If you’ve found dark spots along mattress seams or insects near a headboard, an inspection can help confirm whether bed bugs are present.",
    check:
      "Look along seams, bed frames and nearby upholstery for shed skins or small dark marks. Bite patterns alone cannot confirm bed bugs.",
    approach:
      "Treatment depends on which rooms and furnishings are affected. Preparation can include laundering suitable fabrics and keeping treated items separate.",
    question: "Should I move furniture into another room?",
    answer:
      "Leave items in the affected room until you have preparation instructions. Moving bedding and furniture can spread bed bugs elsewhere.",
  },
  "Fumigation services": {
    image: "warehouse",
    intro:
      "Discuss the pest, the space and your operating hours before deciding whether fumigation is appropriate for your premises.",
    check:
      "Mention the affected goods, storage conditions, connected rooms and when people usually occupy the building.",
    approach:
      "Suitability depends on the pest and whether the space can be safely isolated. Confirm preparation, evacuation and clearance requirements before scheduling work.",
    question: "When can people return after fumigation?",
    answer:
      "There is no single waiting period for every site. Re-enter only after the qualified professional responsible for the treatment gives clearance.",
  },
  "Roof waterproofing": {
    image: "water",
    intro:
      "Ceiling stains after a storm or persistent pooling on a flat roof can signal a drainage or waterproofing problem.",
    check:
      "Note when leaks start after rain and where the dampness appears indoors. Photos taken from a safe location can help trace the source.",
    approach:
      "The roof surface, drain outlets and joints guide the choice of repair. Cracks and drainage problems may need attention before a waterproof layer is applied.",
    question: "Can work start while the roof is wet?",
    answer:
      "Many systems need a dry surface. An inspection helps determine what preparation and dry weather window the selected material requires.",
  },
  "Bathroom waterproofing": {
    image: "bathroom",
    intro:
      "Damp walls next to a shower or stains on the ceiling below a bathroom deserve a closer look before you replace tiles.",
    check:
      "Note whether dampness increases after showering or persists when the bathroom is unused. Check adjoining walls for discolouration.",
    approach:
      "Leaks around plumbing, floor drains and joints can look similar. Identifying the source helps determine whether local repairs or a new waterproof layer are needed.",
    question: "Will the tiles need to come up?",
    answer:
      "That depends on where the water enters. A failed layer beneath the tiles can require access below the surface, while a leaking fitting may need a different repair.",
  },
  "Basement waterproofing": {
    image: "basement",
    intro:
      "Trace moisture entering below ground level before restoring plaster, paint or flooring in your basement.",
    check:
      "Look for damp bands along floor edges, water at wall joints and patches that spread after heavy rain. Note the highest water level you’ve seen.",
    approach:
      "The direction of water entry and access to exterior walls affect the options. Drainage, joint repairs or a suitable waterproof barrier may be needed.",
    question: "Can I book in dry weather?",
    answer:
      "Yes. Photos of wet corners and water levels after rain are useful even if surfaces have dried by the time of the visit.",
  },
  "Wall seepage treatment": {
    image: "wall",
    intro:
      "Peeling paint, chalky white deposits and recurring damp patches can point to moisture behind the finish.",
    check:
      "Record the height of damp patches and what lies on the other side of the wall. Note changes after rainfall or nearby plumbing use.",
    approach:
      "A leaking pipe, exterior crack and rising moisture require different repairs. Addressing the source and allowing the wall to dry should come before refinishing.",
    question: "Should I repaint before the inspection?",
    answer:
      "Leave the affected area visible if possible. Fresh paint can hide the shape and extent of a damp patch.",
  },
  "Roof heat proofing": {
    image: "heat",
    intro:
      "If top-floor rooms stay hot into the evening, find out whether a reflective roof treatment suits your property.",
    check:
      "Note which rooms heat up first, how much direct sunlight the roof receives and whether existing coatings are peeling.",
    approach:
      "A compatible reflective coating can reduce the heat absorbed by a roof. Surface preparation and the condition of existing finishes affect which system is suitable.",
    question: "Will heat proofing also stop a roof leak?",
    answer:
      "Heat reflection and water resistance serve different purposes. Mention any leaks so waterproofing needs can be assessed separately.",
  },
  "Water tank cleaning": {
    image: "tank",
    intro:
      "Arrange cleaning for overhead or underground water tanks at your home, office or commercial property.",
    check:
      "Share the number of tanks, their approximate capacity and where they are located. Mention sediment or changes in the water’s appearance.",
    approach:
      "Access and tank construction guide how water is isolated, sediment is removed and surfaces are cleaned and rinsed. Plan for a temporary interruption to supply.",
    question: "Should I drain the tank before the visit?",
    answer:
      "Confirm preparation when arranging your visit. This helps you plan water use and avoid draining a tank unnecessarily.",
  },
};
