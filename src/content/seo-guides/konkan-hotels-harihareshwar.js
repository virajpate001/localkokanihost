// src/content/seo-guides/konkan-hotels-harihareshwar.js
import { SITE_NAME } from "@/lib/siteConfig";

const guide = {
  slug: "konkan-hotels-harihareshwar",
  metaTitle: "Best Hotels in Harihareshwar: Stays Near the Temple and Beach",
  metaDescription:
    "Where to stay in Harihareshwar, Raigad: hotels and homestays near the temple and beach, how to get there from Mumbai, parikrama tips, nearby places and the best time to visit.",
  trail: [
    { name: "Best Hotels in Konkan", slug: "best-hotels-in-konkan" },
    { name: "Harihareshwar" },
  ],
  hero: {
    h1: "Best hotels in Harihareshwar",
    lead:
      "A temple town on the Raigad coast with a rocky shoreline, a hill circuit and quiet beaches. Here is where to stay in Harihareshwar and how to plan the trip.",
    buttons: [
      { label: "Hotels and stays", variant: "primary", href: "#picks" },
      { label: "Temple and parikrama", variant: "ghost", href: "#temple" },
    ],
  },
  blocks: [
    {
      type: "answer",
      heading: "The short answer",
      md: `Harihareshwar suits a spiritual and scenic weekend, about 4\u20135 hours from Mumbai by road. Most stays are simple and affordable, and it pairs well with [Shrivardhan](guide:konkan-hotels-shrivardhan) and [Diveagar](guide:konkan-hotels-diveagar). Travel between October and February.`,
    },

    {
      type: "regionStays",
      id: "picks",
      heading: "Hotels and stays in Harihareshwar",
      sub:
        "Filter by stay type and how close the stay is to the temple or beach. Each listing is booked directly with the property over WhatsApp, with no booking fee.",
      typeFilterLabel: "Stay type",
      placeFilterLabel: "Close to",
      allTypesLabel: "Any stay type",
      allPlacesLabel: "Anywhere",
      sampleLabel: "Sample listing",
      viewLabel: "View details",
      waLabel: "WhatsApp",
      empty:
        "No stays match yet. Try another type or location, or browse all hotels.",
      emptyCtaLabel: "Browse all Konkan hotels",
      fine: null,
      listings: [
       {
    name: "Gokul Paryatak Niwas, Harihareshwar",
    place: "Temple",
    types: ["Guesthouse"],
    note: "Comfortable guesthouse-style stay in Devaghar about 380 m from Shree Harihareshwar Temple (~1.8 km drive to the beach) with private rooms (tariffs typically around ₹3,170 / night + taxes).",
    href: "konkan-hotels-gokul-paryatak-niwas-harihareshwar",
    whatsappMessage: `Hi, I am interested in Gokul Paryatak Niwas, Harihareshwar from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Harihareshwar Om Shree - Bed and Breakfast",
    place: "Temple",
    types: ["Guesthouse"],
    note: "Highly rated bed-and-breakfast in Devaghar ~850 m from Shree Harihareshwar Temple (~1.3 km drive to the beach), praised for warm hosts and tasty breakfast (tariffs typically around ₹2,488 / night + taxes).",
    href: "konkan-hotels-om-shree-harihareshwar",
    whatsappMessage: `Hi, I am interested in Harihareshwar Om Shree - Bed and Breakfast from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Aarush Cottage, Harihareshwar",
    place: "Temple",
    types: ["Budget hotel"],
    note: "Couple-friendly private cottage stay in Devaghar ~770 m from Shree Harihareshwar Temple (~1.2 km drive to the beach) with free cancellation options (tariffs typically around ₹3,170 / night + taxes).",
    href: "konkan-hotels-aarush-cottage-harihareshwar",
    whatsappMessage: `Hi, I am interested in Aarush Cottage, Harihareshwar from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Royale Greens, Harihareshwar",
    place: "Temple",
    types: ["Budget hotel"],
    note: "Hotel in Devaghar ~850 m from Shree Harihareshwar Temple (~1.3 km drive to the beach) with pool access and flexible early check-in/late check-out options (tariffs typically ₹3,770–₹5,000 / night + taxes).",
    href: "konkan-hotels-royale-greens-harihareshwar",
    whatsappMessage: `Hi, I am interested in Royale Greens, Harihareshwar from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "SHATTARAKA HOME STAY, Harihareshwar",
    place: "Temple",
    types: ["Homestay"],
    note: "Well-rated homestay in Devaghar ~390 m from Shree Harihareshwar Temple (~1.1 km drive to the beach) offering private rooms with free cancellation (tariffs typically ₹2,460–₹2,566 / night + taxes).",
    href: "konkan-hotels-shattaraka-homestay-harihareshwar",
    whatsappMessage: `Hi, I am interested in SHATTARAKA HOME STAY, Harihareshwar from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Dakshin Kashi Home Stay, Harihareshwar",
    place: "Temple",
    types: ["Homestay"],
    note: "Highly rated AC homestay in Devaghar with free Wi-Fi and parking, walking distance to sunrise point with calm farm views (~1.8 km drive to the beach; tariffs typically ₹2,860–₹3,500 / night + taxes).",
    href: "konkan-hotels-dakshin-kashi-homestay-harihareshwar",
    whatsappMessage: `Hi, I am interested in Dakshin Kashi Home Stay, Harihareshwar from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Shivank Palace, Harihareshwar",
    place: "Temple",
    types: ["Homestay"],
    note: "Couple-friendly AC homestay in Devaghar ~1.3 km from Shree Harihareshwar Temple featuring free parking, kids' play area, and homemade food (tariffs typically ₹2,002–₹2,200 / night + taxes).",
    href: "konkan-hotels-shivank-palace-harihareshwar",
    whatsappMessage: `Hi, I am interested in Shivank Palace, Harihareshwar from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Sanskar Homestay, Harihareshwar",
    place: "Temple",
    types: ["Homestay"],
    note: "Clean, calm couple-friendly homestay in Devaghar (~1.9 km drive to the beach) with caretaker assistance, luggage storage, and free parking (tariffs typically ₹1,977–₹2,500 / night + taxes).",
    href: "konkan-hotels-sanskar-homestay-harihareshwar",
    whatsappMessage: `Hi, I am interested in Sanskar Homestay, Harihareshwar from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },

  // ================= CLOSE TO: BEACH =================
  {
    name: "Tranquil Beach Resort, Harihareshwar",
    place: "Beach",
    types: ["Beach resort"],
    note: "Beachfront 3-star resort about a 6-minute walk to Harihareshwar Beach (~1.4 km from the temple) featuring private beach access, garden, bonfire, water sports, and coastal seafood dining (tariffs typically ₹7,461–₹8,200 / night + taxes).",
    href: "konkan-hotels-tranquil-beach-resort-harihareshwar",
    whatsappMessage: `Hi, I am interested in Tranquil Beach Resort, Harihareshwar from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "MTDC Resort, Harihareshwar",
    place: "Beach",
    types: ["Beach resort"],
    note: "Classic coastal property in Devaghar (~1.1 km from Shree Harihareshwar Temple) featuring sea views, spacious rooms, and private beach access (tariffs typically ₹4,750–₹5,000 / night + taxes).",
    href: "konkan-hotels-mtdc-resort-harihareshwar",
    whatsappMessage: `Hi, I am interested in MTDC Resort, Harihareshwar from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Sea Touch Beach Resort, Harihareshwar",
    place: "Beach",
    types: ["Budget hotel"],
    note: "Value couple-friendly coastal stay (~3.2 km drive to Harihareshwar Beach) offering private rooms, kitchenette, luggage storage, and free parking (tariffs typically ₹1,878–₹2,500 / night + taxes).",
    href: "konkan-hotels-sea-touch-beach-resort-harihareshwar",
    whatsappMessage: `Hi, I am interested in Sea Touch Beach Resort, Harihareshwar from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "SAHYADRI HOMESTAY, Harihareshwar",
    place: "Beach",
    types: ["Homestay"],
    note: "Couple-friendly homestay in Devaghar just a 4-minute walk to Harihareshwar Beach (~1.1 km from Shree Harihareshwar Temple) with free cancellation (tariffs typically around ₹3,284 / night + taxes).",
    href: "konkan-hotels-sahyadri-homestay-harihareshwar",
    whatsappMessage: `Hi, I am interested in SAHYADRI HOMESTAY, Harihareshwar from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "SHIVOHAM HOME STAY, Harihareshwar",
    place: "Beach",
    types: ["Homestay"],
    note: "Well-rated private-room homestay in Devaghar (~1.1 km from Shree Harihareshwar Temple and ~1.6 km drive to the beach) suited for families and pilgrims (tariffs typically around ₹3,300 / night + taxes).",
    href: "konkan-hotels-shivoham-homestay-harihareshwar",
    whatsappMessage: `Hi, I am interested in SHIVOHAM HOME STAY, Harihareshwar from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
      ],
    },

    {
      type: "guide",
      id: "why",
      heading: "Why stay in Harihareshwar",
      toc: [],
      sections: [
        {
          id: "why-list",
          title: "Four reasons Harihareshwar draws travellers",
          body: [
            `- **A well-known temple town.** The Harihareshwar temple, dedicated to Shiva, is often called the Kashi of the South, and draws pilgrims throughout the year.
- **A scenic coast.** The shore here is more rocky than sandy, with sea views and a hill circuit.
- **Affordable stays.** Many properties are simple guesthouses and small hotels. See [budget hotels in Konkan](guide:konkan-best-hotels-budget).
- **A good base.** [Shrivardhan](guide:konkan-hotels-shrivardhan) and [Diveagar](guide:konkan-hotels-diveagar) are a short drive away.`,
          ],
        },
      ],
    },

    {
      type: "guide",
      id: "temple",
      heading: "Visiting the temple and doing the parikrama",
      toc: [],
      sections: [
        {
          id: "temple-body",
          title: "What to know before the circuit",
          body: [
            `Many visitors walk the parikrama, a circuit around the hill that runs partly along the coast. It is scenic, but it needs care.

- Wear sturdy footwear, because rocks and steps can be uneven and wet.
- Ask locals or your hotel about conditions and tide before you set out, and avoid the circuit in heavy rain, rough seas or after dark.
- Dress modestly at the temple and follow the temple's rules on footwear and photography.
- Expect crowds on festival days and long weekends. Early mornings are calmer.
- Carry water, and keep children and older family members close.

Always check current darshan timings and local conditions before you go.`,
          ],
        },
      ],
    },

    {
      type: "guide",
      id: "reach",
      heading: "How to get to Harihareshwar from Mumbai",
      toc: [],
      sections: [
        {
          id: "reach-table",
          title: "Getting there",
          body: [
            `| Option | Details |
| --- | --- |
| **By road** | About 185–205 km from Mumbai, usually 4–5 hours depending on traffic. The route runs along NH66 and then onto state roads towards the coast. |
| **By train** | Konkan Railway to a nearby station such as Mangaon, then a road transfer. Confirm the best station and transfer with your hotel. |
| **By ferry** | A ferry across the creek near Murud and Dighi can shorten some routes. Check current timings before relying on it. |
| **Last stretch** | Coastal roads can be narrow and busy on festival days, so allow extra time and confirm parking with the hotel. |

See also [distance from Mumbai by road](guide:konkan-guide-distance-from-mumbai).`,
          ],
        },
      ],
    },

    {
      type: "guide",
      id: "near",
      heading: "Things to do near Harihareshwar",
      toc: [],
      sections: [
        {
          id: "near-table",
          title: "Nearby places and how far",
          body: [
            `| Place | Why go | Roughly how far |
| --- | --- | --- |
| **Harihareshwar temple** | Shiva temple and the town's main attraction | In town |
| **Parikrama (hill circuit)** | A scenic walk around the hill, partly along the coast | In town |
| **Harihareshwar beach** | A quieter, rockier beach for views and walks | In town |
| **Shrivardhan** | A quieter beach and the town's Peshwa connections | About 12–20 km |
| **Diveagar** | A long, open beach and a Ganesh temple | About 25–40 km |

More ideas: [things to see in Konkan](guide:konkan-guide-things-to-see) and [best places to visit in Konkan](guide:konkan-guide-best-places-to-visit).`,
          ],
        },
      ],
    },

    {
      type: "seasonBar",
      id: "when",
      heading: "Best time to visit Harihareshwar",
      sub:
        "October to February is best for comfortable weather and safer walking. Mahashivratri and other festival days are very busy. March to May is hot, and June to September is monsoon, when the sea is rough and the rocky shore is slippery, so take extra care.",
      ariaLabel:
        "Month by month: October to February best, March to May hot, June to September monsoon",
      months: [
        { label: "Jan", band: "best" },
        { label: "Feb", band: "best" },
        { label: "Mar", band: "fair" },
        { label: "Apr", band: "fair" },
        { label: "May", band: "fair" },
        { label: "Jun", band: "monsoon" },
        { label: "Jul", band: "monsoon" },
        { label: "Aug", band: "monsoon" },
        { label: "Sep", band: "monsoon" },
        { label: "Oct", band: "best" },
        { label: "Nov", band: "best" },
        { label: "Dec", band: "best" },
      ],
      legend: [
        { band: "best", label: "Best" },
        { band: "fair", label: "Hot, still fine" },
        { band: "monsoon", label: "Monsoon" },
      ],
      fine:
        "See [best time to visit Konkan](guide:konkan-guide-best-time-to-visit).",
    },

    {
      type: "clusters",
      id: "related",
      heading: "Nearby destinations and stay types",
      sub: "",
      clusters: [
        {
          heading: "Explore more",
          desc: "",
          links: [
            { label: "Best hotels in Konkan", guide: "best-hotels-in-konkan", desc: "The full guide" },
            { label: "Hotels in Shrivardhan", guide: "konkan-hotels-shrivardhan", desc: "Quiet beach, close by" },
            { label: "Hotels in Diveagar", guide: "konkan-hotels-diveagar", desc: "Open beach and Ganesh temple" },
            { label: "Budget hotels", guide: "konkan-best-hotels-budget", desc: "Simple stays near the beach" },
            { label: "Best beach hotels", guide: "konkan-best-hotels-beach", desc: "On the sand or a short walk away" },
            { label: "Best places to visit", guide: "konkan-guide-best-places-to-visit", desc: "Beyond Harihareshwar" },
          ],
        },
      ],
    },

    {
      type: "faq",
      id: "faq",
      heading: "Harihareshwar questions",
      groups: [
        {
          items: [
            {
              q: "What are the best hotels in Harihareshwar?",
              a: "Most stays are simple guesthouses and small hotels near the temple or beach. Compare room category, distance to the temple and what the price includes before booking. See [best hotels in Konkan](guide:best-hotels-in-konkan).",
              open: true,
            },
            {
              q: "Why is Harihareshwar famous?",
              a: "It is known for the Harihareshwar temple, dedicated to Shiva and often called the Kashi of the South, and for its scenic rocky coast and hill circuit. See [best places to visit in Konkan](guide:konkan-guide-best-places-to-visit).",
            },
            {
              q: "How far is Harihareshwar from Mumbai?",
              a: "Roughly 185–205 km by road, usually 4–5 hours depending on traffic. See [distance from Mumbai by road](guide:konkan-guide-distance-from-mumbai).",
            },
            {
              q: "Is Harihareshwar good for swimming?",
              a: "The shore is rocky in places, and currents can be strong. Swim only where locals do and where it feels safe, and avoid the sea during monsoon. See [is Konkan open for tourism](guide:konkan-guide-is-konkan-open-for-tourism).",
            },
            {
              q: "What is the best time to visit Harihareshwar?",
              a: "October to February has comfortable weather. Festival days are very busy, and monsoon makes the rocky shore slippery. See [best time to visit Konkan](guide:konkan-guide-best-time-to-visit).",
            },
            {
              q: "Can I visit Harihareshwar, Shrivardhan and Diveagar together?",
              a: "Yes. They are a short drive apart, so many travellers cover all three in a two-to-three-day trip. See [how to plan a Konkan trip](guide:konkan-guide-how-to-plan-a-trip).",
            },
          ],
        },
      ],
    },

    {
      type: "cta",
      heading: "Plan your Harihareshwar stay",
      text:
        "Message the property directly on WhatsApp. Prices are in INR and there are no booking fees.",
      button: { label: "Browse all Konkan hotels", guide: "best-hotels-in-konkan" },
    },
  ],
};

export default guide;