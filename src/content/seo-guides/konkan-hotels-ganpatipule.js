// src/content/seo-guides/konkan-hotels-ganpatipule.js
import { SITE_NAME } from "@/lib/siteConfig";

const guide = {
  slug: "konkan-hotels-ganpatipule",
  metaTitle:
    "Best Hotels in Ganpatipule: Beach Resorts and Stays Near the Temple",
  metaDescription:
    "Where to stay in Ganpatipule, Ratnagiri: beachfront resorts, budget hotels and homestays near the Ganpati temple, how to get there from Mumbai, nearby places and the best time to visit.",
  trail: [
    { name: "Best Hotels in Konkan", slug: "best-hotels-in-konkan" },
    { name: "Ganpatipule" },
  ],
  hero: {
    h1: "Best hotels in Ganpatipule",
    lead: "A famous seaside temple and a long beach in Ratnagiri district. Here is where to stay in Ganpatipule, how to get there and what to see nearby.",
    buttons: [
      { label: "Hotels and stays", variant: "primary", href: "#picks" },
      { label: "Temple visit", variant: "ghost", href: "#temple" },
    ],
  },
  blocks: [
    {
      type: "answer",
      heading: "The short answer",
      md: `Ganpatipule combines a beach holiday with a temple visit, and works best for a trip of two to three days. It is about 7\u20138 hours from Mumbai by road, so plan an overnight stay on the way or travel by train to Ratnagiri. Visit between October and February.`,
    },

    {
      type: "regionStays",
      id: "picks",
      heading: "Hotels and stays in Ganpatipule",
      sub: "Filter by stay type and how close the stay is to the temple or beach. Each listing is booked directly with the property over WhatsApp, with no booking fee.",
      typeFilterLabel: "Stay type",
      placeFilterLabel: "Location",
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
          name: "Westbay Resort & Spa, Ganpatipule",
          place: "Beachfront",
          types: ["Beach resort"],
          note: "4-star beachfront resort about a 4-minute walk from Ganpatipule Beach and ~1.3 km from Ganapati Temple, featuring a spa, swimming pool, and gym (tariffs typically ₹5,253–₹6,700 / night + taxes).",
          href: "konkan-hotels-westbay-resort-spa-ganpatipule",
          whatsappMessage: `Hi, I am interested in Westbay Resort & Spa, Ganpatipule from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "MTDC Resort, Ganpatipule",
          place: "Beachfront",
          types: ["Beach resort"],
          note: "Classic coastal resort right next to Ganpatipule Beach with private beach access, sea-view rooms, water sports, gym, and restaurant (tariffs typically ₹4,275–₹4,500 / night + taxes).",
          href: "konkan-hotels-mtdc-resort-ganpatipule",
          whatsappMessage: `Hi, I am interested in MTDC Resort, Ganpatipule from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Deluxe Krishna Sea View, Ganpatipule",
          place: "Beachfront",
          types: ["Budget hotel"],
          note: "Value 3-star sea-view hotel ~1.4 km from Ganapati Temple and ~1.6 km from Ganpatipule Beach featuring a swimming pool, water sports, and restaurant (tariffs typically around ₹3,000 / night).",
          href: "konkan-hotels-deluxe-krishna-sea-view-ganpatipule",
          whatsappMessage: `Hi, I am interested in Deluxe Krishna Sea View, Ganpatipule from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },

        {
          name: "Kaular Atithi's The Grand Kokan Resort",
          place: "Near temple",
          types: ["Beach resort"],
          note: "Centrally located resort near Ganpatipule Temple (~6-minute walk to Ganpatipule ST Bus Stop), known for Malvani cuisine and natural surroundings (tariffs typically ₹6,033–₹6,499 / night + taxes).",
          href: "konkan-hotels-kaular-atithis-grand-kokan-ganpatipule",
          whatsappMessage: `Hi, I am interested in Kaular Atithi's The Grand Kokan Resort from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Hotel Durvankur, Ganpatipule",
          place: "Near temple",
          types: ["Budget hotel"],
          note: "3-star hotel ~760 m from Ganapati Temple and an 8-minute walk to the ST Bus Stop, featuring an in-house restaurant and indoor games (tariffs typically ₹2,900–₹5,000 / night + taxes).",
          href: "konkan-hotels-hotel-durvankur-ganpatipule",
          whatsappMessage: `Hi, I am interested in Hotel Durvankur, Ganpatipule from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Ganeshkrupa Deluxe, Ganpatipule",
          place: "Near temple",
          types: ["Budget hotel"],
          note: "Well-rated 3-star stay ~1.2 km from Ganapati Temple and a 5-minute walk to the ST Bus Stop, offering AC and non-AC deluxe rooms (tariffs typically ₹3,333–₹4,040 / night + taxes).",
          href: "konkan-hotels-ganeshkrupa-deluxe-ganpatipule",
          whatsappMessage: `Hi, I am interested in Ganeshkrupa Deluxe, Ganpatipule from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Hotel Atithi Lodge, Ganpatipule",
          place: "Near temple",
          types: ["Budget hotel"],
          note: "Practical stay in the heart of Ganpatipule (~6-minute walk to the ST Bus Stop, ~890 m from the beach) with easy access to Ganapati Temple and parking (tariffs typically ₹2,395–₹3,749 / night).",
          href: "konkan-hotels-hotel-atithi-lodge-ganpatipule",
          whatsappMessage: `Hi, I am interested in Hotel Atithi Lodge, Ganpatipule from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Bapat Niwas Homestay, Ganpatipule",
          place: "Near temple",
          types: ["Homestay"],
          note: "Peaceful homestay near Ganpatipule Temple (~1-minute walk to the ST Bus Stop) offering spacious family rooms amidst greenery and caretaker service (tariffs typically ₹1,754–₹2,193 / night + taxes).",
          href: "konkan-hotels-bapat-niwas-homestay-ganpatipule",
          whatsappMessage: `Hi, I am interested in Bapat Niwas Homestay, Ganpatipule from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },

        {
          name: "Blue Ocean The Fern Resort & Spa, Malgund",
          place: "Malgund or Aare Ware",
          types: ["Beach resort"],
          note: "Upscale Marriott-series resort in Malgund (~20 m to Malgund Beach) featuring private beach access, swimming pool, fitness centre, bar, and free breakfast (tariffs typically ₹11,000 / night + taxes).",
          href: "konkan-hotels-blue-ocean-the-fern-ganpatipule",
          whatsappMessage: `Hi, I am interested in Blue Ocean The Fern Resort & Spa, Malgund from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Suprabha Residency, Malgund",
          place: "Malgund or Aare Ware",
          types: ["Budget hotel"],
          note: "Highly rated budget stay ~320 m from Malgund Beach (~2.3 km drive to Ganpatipule ST Bus Stop) offering clean, spacious rooms in a quiet setting (tariffs typically ₹2,385–₹2,500 / night + taxes).",
          href: "konkan-hotels-suprabha-residency-malgund",
          whatsappMessage: `Hi, I am interested in Suprabha Residency, Malgund from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Hotel Royal Stay, Malgund",
          place: "Malgund or Aare Ware",
          types: ["Budget hotel"],
          note: "Couple-friendly budget hotel in Malgund (~1.5 km drive to Ganpatipule ST Bus Stop and ~2.6 km from Malgund Beach) with free cancellation (tariffs typically ₹1,993–₹2,700 / night + taxes).",
          href: "konkan-hotels-hotel-royal-stay-malgund",
          whatsappMessage: `Hi, I am interested in Hotel Royal Stay, Malgund from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Beachfront Villas & Cottages, Malgund",
          place: "Malgund or Aare Ware",
          types: ["Homestay"],
          note: "Spacious beachfront villa and cottage homestay ~200 m from Malgund Beach (9-minute walk), offering a peaceful coastal setting (tariffs typically ₹7,902–₹9,000 / night + taxes).",
          href: "konkan-hotels-beachfront-villas-cottages-malgund",
          whatsappMessage: `Hi, I am interested in Beachfront Villas & Cottages, Malgund from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Aare Ware Beach Resort, Sea View Homestay",
          place: "Malgund or Aare Ware",
          types: ["Homestay"],
          note: "Beach-touch homestay directly on Aare Ware Beach (~10 km from Ganpatipule) offering sea-view AC/non-AC rooms, free Wi-Fi, and parking (tariffs typically ₹2,500–₹4,500 / night).",
          href: "konkan-hotels-aare-ware-beach-resort-homestay",
          whatsappMessage: `Hi, I am interested in Aare Ware Beach Resort, Sea View Homestay from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Shantai Luxury Homestay, Malgund",
          place: "Malgund or Aare Ware",
          types: ["Homestay"],
          note: "Well-rated homestay on Marathwadi Road in Malgund (~3.1 km from Malgund Beach) offering private rooms with breakfast and Wi-Fi (tariffs typically ₹4,513–₹5,500 / night + taxes).",
          href: "konkan-hotels-shantai-luxury-homestay-malgund",
          whatsappMessage: `Hi, I am interested in Shantai Luxury Homestay, Malgund from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
      ],
    },

    {
      type: "guide",
      id: "why",
      heading: "Why stay in Ganpatipule",
      toc: [],
      sections: [
        {
          id: "why-list",
          title:
            "Four reasons Ganpatipule suits a combined beach and temple trip",
          body: [
            `- **Temple and beach together.** The Ganpati temple stands beside the sea, so one trip covers both. See [best beach hotels in Konkan](guide:konkan-best-hotels-beach).
- **A wide range of stays.** Beach resorts, budget hotels and homestays are all available. See [budget hotels](guide:konkan-best-hotels-budget) and [sea-facing and sea-view hotels](guide:konkan-best-hotels-sea-view).
- **A good base in southern Ratnagiri.** Nearby sights are an easy day out, and [Tarkarli and Malvan](guide:konkan-hotels-tarkarli-malvan) are further south.
- **Family-friendly.** See [family and couple resorts](guide:konkan-best-hotels-family-couples).`,
          ],
        },
      ],
    },

    {
      type: "guide",
      id: "temple",
      heading: "Visiting the Ganpati temple",
      toc: [],
      sections: [
        {
          id: "temple-body",
          title: "What to know before you visit",
          body: [
            `The temple is the town's main attraction and draws visitors all year. Many people also walk around the hill beside it.

- Dress modestly and follow the temple's rules on footwear and photography.
- Expect big crowds on Ganesh festival days, Chaturthi dates and long weekends. Early mornings are calmer.
- Check current darshan timings before you go, because they can change.
- Carry water, and keep children and older family members close in crowds.`,
          ],
        },
      ],
    },

    {
      type: "guide",
      id: "reach",
      heading: "How to get to Ganpatipule from Mumbai",
      toc: [],
      sections: [
        {
          id: "reach-table",
          title: "Getting there",
          body: [
            `| Option | Details |
| --- | --- |
| **By road** | About 375 km from Mumbai, usually 7–8 hours depending on traffic. The route runs along NH66 and then onto state roads towards the coast. |
| **By train** | Konkan Railway to Ratnagiri, then a road transfer to Ganpatipule. Confirm the transfer time and options with your hotel. |
| **Overnight stop** | Because the drive is long, many travellers break the journey or travel overnight. Check road conditions before you set out. |
| **Last stretch** | Coastal roads can be narrow and busy on festival days, so allow extra time and confirm parking with the hotel. |

See also [distance from Mumbai by road](guide:konkan-guide-distance-from-mumbai) and [Konkan road-trip routes](guide:konkan-guide-road-trip-routes).`,
          ],
        },
      ],
    },

    {
      type: "guide",
      id: "near",
      heading: "Things to do near Ganpatipule",
      toc: [],
      sections: [
        {
          id: "near-table",
          title: "Nearby places and tips",
          body: [
            `| Place | Why go | Tip |
| --- | --- | --- |
| **Ganpati temple** | The town's main attraction, beside the sea | Dress modestly; check timings |
| **Ganpatipule beach** | A long beach for walks and sunsets | Swim only where it feels safe |
| **Aare Ware** | A scenic coastal road and viewpoints | Go in daylight, and watch for traffic |
| **Malgund** | A quiet village close to Ganpatipule | A short drive from the temple |
| **Jaigad fort** | A coastal fort and creek mouth to the north | Check distance and opening hours |
| **Ratnagiri** | A larger town with shops and services | About 25–30 km away |

More ideas: [things to see in Konkan](guide:konkan-guide-things-to-see) and [best places to visit in Konkan](guide:konkan-guide-best-places-to-visit).`,
          ],
        },
      ],
    },

    {
      type: "seasonBar",
      id: "when",
      heading: "Best time to visit Ganpatipule",
      sub: "October to February is best, with dry weather and a calmer sea. Festival dates are very busy. March to May is hot and humid, and June to September is monsoon, when the sea is rough and the beach is not suitable for swimming.",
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
      fine: "See [best time to visit Konkan](guide:konkan-guide-best-time-to-visit).",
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
            {
              label: "Best hotels in Konkan",
              guide: "best-hotels-in-konkan",
              desc: "The full guide",
            },
            {
              label: "Hotels in Dapoli and Murud-Harnai",
              guide: "konkan-hotels-dapoli-harnai",
              desc: "Further north",
            },
            {
              label: "Hotels in Tarkarli and Malvan",
              guide: "konkan-hotels-tarkarli-malvan",
              desc: "Further south",
            },
            {
              label: "Best beach hotels",
              guide: "konkan-best-hotels-beach",
              desc: "On the sand or a short walk away",
            },
            {
              label: "Sea-facing and sea-view hotels",
              guide: "konkan-best-hotels-sea-view",
              desc: "Rooms that look at the water",
            },
            {
              label: "Best places to visit",
              guide: "konkan-guide-best-places-to-visit",
              desc: "Beyond Ganpatipule",
            },
          ],
        },
      ],
    },

    {
      type: "faq",
      id: "faq",
      heading: "Ganpatipule questions",
      groups: [
        {
          items: [
            {
              q: "What are the best hotels in Ganpatipule?",
              a: "Ganpatipule has beachfront resorts, budget hotels and homestays. Compare room category, beach access and what the price includes before booking. See [best hotels in Konkan](guide:best-hotels-in-konkan).",
              open: true,
            },
            {
              q: "How far is Ganpatipule from Mumbai?",
              a: "Roughly 375 km by road, usually 7–8 hours depending on traffic. Many travellers also come by train to Ratnagiri and take a road transfer. See [distance from Mumbai by road](guide:konkan-guide-distance-from-mumbai).",
            },
            {
              q: "Is Ganpatipule good for a beach holiday?",
              a: "Yes, it has a long beach and a range of stays, and the temple adds a cultural stop. Check sea conditions before swimming, and avoid the monsoon months for the beach. See [best beach hotels](guide:konkan-best-hotels-beach).",
            },
            {
              q: "What is the best time to visit Ganpatipule?",
              a: "October to February has dry weather and a calmer sea. Festival days are very busy. See [best time to visit Konkan](guide:konkan-guide-best-time-to-visit).",
            },
            {
              q: "Can I visit Ganpatipule as a weekend trip from Mumbai?",
              a: "It is a long drive, so it works better as a three-day trip. Closer options include Alibaug, Kashid and Diveagar. See [weekend getaways](guide:konkan-guide-weekend-getaways).",
            },
            {
              q: "What else is there to see near Ganpatipule?",
              a: "Nearby sights include Aare Ware, Malgund, Jaigad fort and Ratnagiri. Check distances and opening hours before you go. See [things to see in Konkan](guide:konkan-guide-things-to-see).",
            },
          ],
        },
      ],
    },

    {
      type: "cta",
      heading: "Plan your Ganpatipule stay",
      text: "Message the property directly on WhatsApp. Prices are in INR and there are no booking fees.",
      button: {
        label: "Browse all Konkan hotels",
        guide: "best-hotels-in-konkan",
      },
    },
  ],
};

export default guide;
