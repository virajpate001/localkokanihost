// src/content/seo-guides/konkan-hotels-alibaug-kashid-murud.js
import { SITE_NAME } from "@/lib/siteConfig";

const guide = {
  slug: "konkan-hotels-alibaug-kashid-murud",
  metaTitle: "Best Hotels in Alibaug, Kashid and Murud: Beach Stays Near Mumbai",
  metaDescription:
    "Where to stay in Alibaug, Kashid and Murud, the closest Konkan beaches to Mumbai: hotels, resorts and villas, how to get there by road or ferry, nearby places and the best time to visit.",
  trail: [
    { name: "Best Hotels in Konkan", slug: "best-hotels-in-konkan" },
    { name: "Alibaug, Kashid and Murud" },
  ],
  hero: {
    h1: "Best hotels in Alibaug, Kashid and Murud",
    lead:
      "The northern Konkan coast in Raigad district is the closest beach getaway to Mumbai. Here is how Alibaug, Kashid and Murud differ, where to stay in each and how to get there.",
    buttons: [
      { label: "Hotels and stays", variant: "primary", href: "#picks" },
      { label: "Compare the three", variant: "ghost", href: "#compare" },
    ],
  },
  blocks: [
    {
      type: "answer",
      heading: "The short answer",
      md: `Choose Alibaug for the shortest trip and the widest choice of villas and resorts, Kashid for a white-sand beach about 2.5\u20133.5 hours from Mumbai, and Murud for the sea fort at Janjira. Book early for winter weekends.`,
    },

    {
      type: "regionStays",
      id: "picks",
      heading: "Hotels and stays in Alibaug, Kashid and Murud",
      sub:
        "Filter by destination and the type of stay. Each listing is booked directly with the property over WhatsApp, with no booking fee.",
      typeFilterLabel: "Stay type",
      placeFilterLabel: "Destination",
      allTypesLabel: "Any stay type",
      allPlacesLabel: "All destinations",
      sampleLabel: "Sample listing",
      viewLabel: "View details",
      waLabel: "WhatsApp",
      empty:
        "No stays match yet. Try another destination or type, or browse all hotels.",
      emptyCtaLabel: "Browse all Konkan hotels",
      fine: null,
      listings: [
      {
    name: "amã Stays & Trails, Casa Kenzo",
    place: "Kashid",
    types: ["Private villa"],
    note: "4-bedroom luxury villa about a 1-minute walk from Kashid Beach featuring a swimming pool, caretaker service, housekeeping, and breakfast included (tariffs typically ₹37,034–₹45,000 / night + taxes).",
    href: "konkan-hotels-ama-casa-kenzo-kashid",
    whatsappMessage: `Hi, I am interested in amã Stays & Trails, Casa Kenzo from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "amã Stays & Trails, Skyfall",
    place: "Kashid",
    types: ["Private villa"],
    note: "5-bedroom villa a 3-minute walk from Kashid Beach with a swimming pool, Wi-Fi, housekeeping, and breakfast included (tariffs typically ₹44,441–₹54,000 / night + taxes).",
    href: "konkan-hotels-ama-skyfall-kashid",
    whatsappMessage: `Hi, I am interested in amã Stays & Trails, Skyfall from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "SaffronStays Alma Grove",
    place: "Kashid",
    types: ["Private villa"],
    note: "3-bedroom private villa roughly a 1.7 km drive from Kashid Beach offering a swimming pool, caretaker, and housekeeping services (tariffs typically from ₹24,033 / night).",
    href: "konkan-hotels-saffronstays-alma-grove-kashid",
    whatsappMessage: `Hi, I am interested in SaffronStays Alma Grove from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "StayVista | Casa Bella",
    place: "Kashid",
    types: ["Private villa"],
    note: "Spacious 6-bedroom villa in Barashiv (~5.2 km drive from Kashid Beach) with a swimming pool, caretaker service, and welcome drinks (tariffs typically ₹77,577+ / night + taxes).",
    href: "konkan-hotels-stayvista-casa-bella-kashid",
    whatsappMessage: `Hi, I am interested in StayVista | Casa Bella from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "SaffronStays Salt Rim on the Beach",
    place: "Alibaug",
    types: ["Private villa"],
    note: "2-bedroom beachfront villa in Borli (~5.6 km drive from Revdanda Beach) with a spacious green lawn, welcome drinks, and all meals included (tariffs typically from ₹14,630 / night + taxes).",
    href: "konkan-hotels-saffronstays-salt-rim-alibaug",
    whatsappMessage: `Hi, I am interested in SaffronStays Salt Rim on the Beach from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Aqua Arina Holiday Farm House",
    place: "Murud",
    types: ["Private villa"],
    note: "3-bedroom villa on Bhogeshwar Lane (~990 m drive to Murud Beach) suited for families and groups (tariffs typically from ₹17,766 / night + taxes).",
    href: "konkan-hotels-aqua-arina-holiday-farm-house-murud",
    whatsappMessage: `Hi, I am interested in Aqua Arina Holiday Farm House from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },

  {
    name: "Taj Alibaug Resort & Spa",
    place: "Alibaug",
    types: ["Luxury resort"],
    note: "5-star resort in Gondhalpada near Varsoli Beach offering 4 restaurants, full-service spa, 2 swimming pools, kids' club, tennis court, and valet parking (tariffs typically ₹13,860–₹33,000+ / night depending on season).",
    href: "konkan-hotels-taj-alibaug-resort-and-spa",
    whatsappMessage: `Hi, I am interested in Taj Alibaug Resort & Spa from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Silvanus Forest Retreat (The Fern Silvanus)",
    place: "Alibaug",
    types: ["Luxury resort"],
    note: "Nature resort in Chaul (~3 km drive to Revdanda Beach) with 32 spacious cottages, indoor and outdoor swimming pools, gym, games room, and free parking (tariffs typically from ₹6,264 / night + taxes).",
    href: "konkan-hotels-silvanus-forest-retreat-alibaug",
    whatsappMessage: `Hi, I am interested in Silvanus Forest Retreat from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Prakruti Resorts",
    place: "Kashid",
    types: ["Luxury resort"],
    note: "Upscale coastal resort a 5-minute walk from Kashid Beach featuring private beach access, spacious rooms amidst greenery, spa, bullock cart rides, and all-meal packages (tariffs typically ₹17,179–₹18,000 / night + taxes).",
    href: "konkan-hotels-prakruti-resorts-kashid",
    whatsappMessage: `Hi, I am interested in Prakruti Resorts, Kashid from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Cocos Inn Resort",
    place: "Kashid",
    types: ["Luxury resort"],
    note: "Sea-view resort in Barashiv (~2.7 km drive from Kashid Beach) offering a well-maintained swimming pool and couple-friendly rooms (tariffs typically ₹6,301–₹9,538 / night + taxes).",
    href: "konkan-hotels-cocos-inn-resort-kashid",
    whatsappMessage: `Hi, I am interested in Cocos Inn Resort, Kashid from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Sea Breeze Beach Resort",
    place: "Murud",
    types: ["Luxury resort"],
    note: "Coastal resort a 9-minute walk from Murud Beach offering couple-friendly stays, welcome drinks, and flexible early check-in/late check-out options (tariffs typically ₹2,992–₹3,800 / night + taxes).",
    href: "konkan-hotels-sea-breeze-beach-resort-murud",
    whatsappMessage: `Hi, I am interested in Sea Breeze Beach Resort, Murud from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },

  {
    name: "Elysium Resort Alibaug",
    place: "Alibaug",
    types: ["Budget hotel"],
    note: "Budget couple-friendly stay in Yesade (~8.6 km drive to Revdanda Beach) suited for value weekend getaways (tariffs typically from ₹1,000 / night + taxes).",
    href: "konkan-hotels-elysium-resort-alibaug",
    whatsappMessage: `Hi, I am interested in Elysium Resort Alibaug from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Laxmi Resort",
    place: "Kashid",
    types: ["Budget hotel"],
    note: "Simple value stay just a 2-minute walk from Kashid Beach with couple-friendly rooms and free cancellation options (tariffs typically ₹4,177–₹4,500 / night + taxes).",
    href: "konkan-hotels-laxmi-resort-kashid",
    whatsappMessage: `Hi, I am interested in Laxmi Resort, Kashid from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Aashray Guest House",
    place: "Kashid",
    types: ["Budget hotel"],
    note: "Economy couple-friendly guesthouse about a 1.5 km drive from Kashid Beach (tariffs typically ₹912–₹1,200 / night + taxes).",
    href: "konkan-hotels-aashray-guest-house-kashid",
    whatsappMessage: `Hi, I am interested in Aashray Guest House, Kashid from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Hotel Sea Face (Near Murud Beach)",
    place: "Murud",
    types: ["Budget hotel"],
    note: "Budget beachfront hotel in Bhandarwada about a 1-minute walk from Murud Beach with couple-friendly rooms and welcome drinks (tariffs typically ₹1,884–₹2,500 / night + taxes).",
    href: "konkan-hotels-hotel-sea-face-murud",
    whatsappMessage: `Hi, I am interested in Hotel Sea Face, Murud from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "SA Golden Resort",
    place: "Murud",
    types: ["Budget hotel"],
    note: "Value resort in Vihour (~2.6 km drive to Murud Beach) offering couple-friendly rooms, welcome drinks, and early check-in/late check-out options (tariffs typically ₹2,560–₹3,700 / night + taxes).",
    href: "konkan-hotels-sa-golden-resort-murud",
    whatsappMessage: `Hi, I am interested in SA Golden Resort, Murud from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },

  {
    name: "The Mango Valley Nature's Stay",
    place: "Alibaug",
    types: ["Homestay"],
    note: "Peaceful homestay in Yesade (~11.1 km drive to Revdanda Beach) with private couple-friendly rooms amidst greenery (tariffs typically from ₹1,915 / night + taxes).",
    href: "konkan-hotels-mango-valley-natures-stay-alibaug",
    whatsappMessage: `Hi, I am interested in The Mango Valley Nature's Stay from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Beach Heaven Villa",
    place: "Kashid",
    types: ["Homestay"],
    note: "Highly rated homestay in Nandgaon (~6.6 km drive to Kashid Beach) with balcony rooms and Maharashtrian home-style cuisine (tariffs typically from ₹1,750 / night + taxes).",
    href: "konkan-hotels-beach-heaven-villa-kashid",
    whatsappMessage: `Hi, I am interested in Beach Heaven Villa, Nandgaon from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Suvarna Holiday Home",
    place: "Kashid",
    types: ["Homestay"],
    note: "Clean budget homestay in Nandgaon (~6.9 km drive to Kashid Beach) offering private rooms with flexible cancellation (tariffs typically from ₹1,547 / night + taxes).",
    href: "konkan-hotels-suvarna-holiday-home-kashid",
    whatsappMessage: `Hi, I am interested in Suvarna Holiday Home, Kashid from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "sea touch | Holiday Homes",
    place: "Murud",
    types: ["Homestay"],
    note: "Entire 1-bedroom homestay about a 1-minute walk from Murud Beach, well suited for couples and small families (tariffs typically from ₹1,654 / night + taxes).",
    href: "konkan-hotels-sea-touch-holiday-homes-murud",
    whatsappMessage: `Hi, I am interested in sea touch | Holiday Homes, Murud from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Ocean Facing Single Room Holiday Homes",
    place: "Murud",
    types: ["Homestay"],
    note: "Private ocean-facing homestay room about a 1-minute walk from Murud Beach (tariffs typically from ₹1,626 / night + taxes).",
    href: "konkan-hotels-ocean-facing-holiday-home-murud",
    whatsappMessage: `Hi, I am interested in Ocean Facing Single Room Holiday Homes, Murud from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
      ],
    },

    {
      type: "guide",
      id: "compare",
      heading: "Alibaug vs Kashid vs Murud",
      toc: [],
      sections: [
        {
          id: "compare-table",
          title: "How the three compare",
          body: [
            `These three sit along the same stretch of coast, but each suits a different trip.

| | Alibaug | Kashid | Murud |
| --- | --- | --- | --- |
| **Distance from Mumbai** | About 95–110 km by road, shorter by ferry | About 125–135 km | About 160–170 km |
| **Typical drive** | 2–3 hours | 2.5–3.5 hours | 3.5–4.5 hours |
| **Known for** | Beaches, villas and Kolaba fort | A long white-sand beach | Janjira sea fort and quiet beaches |
| **Best for** | Short trips and premium stays | Beach weekends | Fort visits and a slower pace |
| **Crowds** | Very busy on winter weekends | Busy on weekends | Moderate |`,
          ],
        },
      ],
    },

    {
      type: "guide",
      id: "why",
      heading: "Why choose the northern Konkan coast",
      toc: [],
      sections: [
        {
          id: "why-list",
          title: "Four reasons this stretch suits a weekend",
          body: [
            `- **Closest to Mumbai.** A weekend trip is practical, and Alibaug can be reached by road or by ferry from Mumbai.
- **The widest range of stays.** Resorts, villas, budget hotels and homestays are all available. See [luxury and 5-star resorts](guide:konkan-best-hotels-luxury) and [budget hotels](guide:konkan-best-hotels-budget).
- **Easy to combine.** Kashid and Murud are close together, and [Diveagar](guide:konkan-hotels-diveagar) is a short way further south.
- **Weekend-friendly.** See [weekend getaways from Mumbai and Pune](guide:konkan-guide-weekend-getaways).`,
          ],
        },
      ],
    },

    {
      type: "guide",
      id: "reach",
      heading: "How to get there from Mumbai",
      toc: [],
      sections: [
        {
          id: "reach-table",
          title: "Getting there",
          body: [
            `| Option | Details |
| --- | --- |
| **By road** | Roads from Mumbai via Panvel lead to Alibaug and onward to Kashid and Murud. Weekend traffic can add a lot to journey times. |
| **By ferry** | Ferries run from Mumbai's harbour side to the Alibaug coast, such as the Mandwa route, followed by a short road transfer. Check current operators and timings. |
| **By train** | The nearest railway options are around Panvel or Pen, then a road transfer. Confirm the best option with your hotel. |
| **Last stretch** | Coastal and village roads can be narrow, so confirm directions and parking with the property. |

See also [distance from Mumbai by road](guide:konkan-guide-distance-from-mumbai).`,
          ],
        },
      ],
    },

    {
      type: "guide",
      id: "near",
      heading: "Things to do in Alibaug, Kashid and Murud",
      toc: [],
      sections: [
        {
          id: "near-table",
          title: "Nearby places",
          body: [
            `| Place | Why go | Where |
| --- | --- | --- |
| **Alibaug beaches** | A range of beaches for walks and sunsets | Alibaug |
| **Kolaba fort** | A sea fort near Alibaug beach, often reached on foot at low tide; check conditions | Alibaug |
| **Kashid beach** | A long stretch of pale sand, popular for weekends | Kashid |
| **Murud-Janjira fort** | A sea fort reached by boat; check timings and sea conditions | Murud |
| **Murud beach** | A quieter beach beside the town | Murud |

More ideas: [things to see in Konkan](guide:konkan-guide-things-to-see).`,
          ],
        },
      ],
    },

    {
      type: "seasonBar",
      id: "when",
      heading: "Best time to visit",
      sub:
        "October to February is best, with dry weather and a calmer sea, but weekends and festivals are crowded and prices rise. March to May is hot, and June to September is monsoon, when the sea is rough and water activities are limited, though rooms are cheaper.",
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
            { label: "Hotels in Diveagar", guide: "konkan-hotels-diveagar", desc: "Open beach, further south" },
            { label: "Best beach hotels", guide: "konkan-best-hotels-beach", desc: "On the sand or a short walk away" },
            { label: "Luxury and 5-star resorts", guide: "konkan-best-hotels-luxury", desc: "Pools, spas, villas" },
            { label: "Weekend getaways", guide: "konkan-guide-weekend-getaways", desc: "From Mumbai and Pune" },
            { label: "Distance from Mumbai", guide: "konkan-guide-distance-from-mumbai", desc: "By road, by destination" },
          ],
        },
      ],
    },

    {
      type: "faq",
      id: "faq",
      heading: "Alibaug, Kashid and Murud questions",
      groups: [
        {
          items: [
            {
              q: "What are the best hotels in Alibaug?",
              a: "Alibaug has the widest range, from private villas and resorts to budget hotels. Compare room category, beach access and what the price includes before booking. See [luxury and 5-star resorts](guide:konkan-best-hotels-luxury).",
              open: true,
            },
            {
              q: "How far is Alibaug from Mumbai?",
              a: "Roughly 95–110 km by road, usually 2–3 hours, and the journey can be shorter by ferry. Traffic affects road times a lot. See [distance from Mumbai by road](guide:konkan-guide-distance-from-mumbai).",
            },
            {
              q: "Which is better, Alibaug or Kashid?",
              a: "Alibaug is closer and has more stays, including villas. Kashid is known for a long white-sand beach and is further away. Choose by distance and the kind of stay you want. See [best beach hotels](guide:konkan-best-hotels-beach).",
            },
            {
              q: "What is Murud known for?",
              a: "Murud is known for Murud-Janjira, a sea fort reached by boat, and for quieter beaches near the town. See [things to see in Konkan](guide:konkan-guide-things-to-see).",
            },
            {
              q: "Is this area good for a weekend trip from Mumbai?",
              a: "Yes. It is the closest Konkan coast to Mumbai, so many travellers visit for a weekend. Book early for winter weekends. See [weekend getaways](guide:konkan-guide-weekend-getaways).",
            },
            {
              q: "When is the best time to visit?",
              a: "October to February is best. Monsoon brings a rough sea and limits water activities. See [best time to visit Konkan](guide:konkan-guide-best-time-to-visit).",
            },
          ],
        },
      ],
    },

    {
      type: "cta",
      heading: "Plan your weekend stay",
      text:
        "Message the property directly on WhatsApp. Prices are in INR and there are no booking fees.",
      button: { label: "Browse all Konkan hotels", guide: "best-hotels-in-konkan" },
    },
  ],
};

export default guide;