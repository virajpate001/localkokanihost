// src/content/seo-guides/konkan-best-hotels-family-couples.js
import { SITE_NAME } from "@/lib/siteConfig";

const guide = {
  slug: "konkan-best-hotels-family-couples",
  metaTitle: "Best Family and Couple Resorts in Konkan",
  metaDescription:
    "The best family resorts and couple stays in Konkan, Maharashtra: what to look for, where to go for kids or for quiet, activities by destination, and booking tips.",
  trail: [
    { name: "Best Hotels in Konkan", slug: "best-hotels-in-konkan" },
    { name: "Family and Couple Resorts" },
  ],
  hero: {
    h1: "Best family and couple resorts in Konkan",
    lead:
      "Whether you are travelling with children or planning a quiet escape for two, here is what to look for in a resort and which Konkan destinations suit each trip.",
    buttons: [
      { label: "Family and couple stays", variant: "primary", href: "#picks" },
      { label: "What matters most", variant: "ghost", href: "#compare" },
    ],
  },
  blocks: [
    {
      type: "answer",
      heading: "The short answer",
      md: `For families, choose a resort with a safe pool, family rooms and activities nearby, in a place like [Diveagar](guide:konkan-hotels-diveagar) or [Tarkarli](guide:konkan-hotels-tarkarli-malvan). For couples, pick a quiet beach such as [Shrivardhan](guide:konkan-hotels-shrivardhan) and a sea-view room, and avoid peak weekends.`,
    },

    {
      type: "regionStays",
      id: "picks",
      heading: "Family and couple stays in Konkan to book",
      sub:
        "Filter by destination and by who you are travelling with. Each listing is booked directly with the property over WhatsApp, with no booking fee.",
      typeFilterLabel: "Travelling as",
      placeFilterLabel: "Destination",
      allTypesLabel: "Anyone",
      allPlacesLabel: "All destinations",
      sampleLabel: "Sample listing",
      viewLabel: "View details",
      waLabel: "WhatsApp",
      empty:
        "No stays match yet. Try another destination or traveller type, or browse all hotels.",
      emptyCtaLabel: "Browse all Konkan hotels",
      fine: null,
      listings: [
       {
    name: "Sea View Beach Resort, Shekhadi",
    place: "Shrivardhan",
    types: ["Couple", "Family"],
    note: "Beachfront resort in Shekhadi near Shrivardhan and Aaravi Beach, offering sea-view and garden-view cottages with balconies, lawn, parking, and in-house dining (tariffs typically ₹4,500–₹8,000 / night).",
    href: "konkan-hotels-sea-view-beach-resort-shekhadi",
    whatsappMessage: `Hi, I am interested in Sea View Beach Resort, Shekhadi from ${SITE_NAME}. Please share availability, room types and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Exotica Beach Resort, Diveagar",
    place: "Diveagar",
    types: ["Couple", "Family"],
    note: "Peaceful resort surrounded by greenery about a 2-minute walk from Diveagar Beach. Popular with both couples and families, with free stay for kids (tariffs typically ₹4,370+ / night + taxes).",
    href: "konkan-hotels-exotica-beach-resort-diveagar",
    whatsappMessage: `Hi, I am interested in Exotica Beach Resort, Diveagar from ${SITE_NAME}. Please share availability, room types and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Sanidhya Beach Resort, Kihim",
    place: "Alibaug",
    types: ["Couple", "Family"],
    note: "Quiet retreat a 7-minute walk from Kihim Beach, well suited for couples and families with swings, welcome drinks, and homemade Maharashtrian food (tariffs typically ₹5,966+ / night + taxes).",
    href: "konkan-hotels-sanidhya-beach-resort-kassid",
    whatsappMessage: `Hi, I am interested in Sanidhya Beach Resort, Kihim from ${SITE_NAME}. Please share availability, room types and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Outpost@Alibaug, Choronde",
    place: "Alibaug",
    types: ["Couple", "Family"],
    note: "Serene resort set in greenery about a 6 km drive from Kihim Beach, offering couple-friendly privacy alongside strong family facilities and vegetarian dining (tariffs typically ₹5,557+ / night + taxes).",
    href: "konkan-hotels-outpost-alibaug",
    whatsappMessage: `Hi, I am interested in Outpost@Alibaug, Choronde from ${SITE_NAME}. Please share availability, room types and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Abhishek Beach Resort & Spa, Ganpatipule",
    place: "Ganpatipule",
    types: ["Couple", "Family"],
    note: "Coastal resort offering Portuguese-style villas, large family suites, an infinity pool, poolside bar, and the Areopagus Spa—plus campfire and camping options (tariffs typically ₹3,000+ / night).",
    href: "konkan-hotels-abhishek-beach-resort-ganpatipule",
    whatsappMessage: `Hi, I am interested in Abhishek Beach Resort & Spa, Ganpatipule from ${SITE_NAME}. Please share availability, room types and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Kohinoor Samudra Beach Resort, Bhatye",
    place: "Ratnagiri",
    types: ["Couple", "Family"],
    note: "Seafront resort on the Pawas Coastal Highway with executive rooms, private-balcony bungalows, an Infinity Sea Lounge, swimming pool, Jacuzzi, and board games (tariffs typically ₹3,800+ / night).",
    href: "konkan-hotels-kohinoor-samudra-beach-resort-ratnagiri",
    whatsappMessage: `Hi, I am interested in Kohinoor Samudra Beach Resort, Bhatye from ${SITE_NAME}. Please share availability, room types and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Radisson Blu Resort & Spa, Alibaug",
    place: "Alibaug",
    types: ["Couple"],
    note: "16-acre 5-star romantic getaway near Mumbai featuring contemporary Superior Rooms to Presidential Suites, fine dining (Aparanta, Kokum & Spice), lounge bar, and piano bar (tariffs typically ₹17,000+ / night).",
    href: "konkan-hotels-radisson-blu-resort-alibaug",
    whatsappMessage: `Hi, I am interested in Radisson Blu Resort & Spa, Alibaug from ${SITE_NAME}. Please share availability, room types and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Silver Sand Resort by ILIF Hotels, Nagaon",
    place: "Alibaug",
    types: ["Couple"],
    note: "Couple-friendly beach resort just a 3-minute walk from Nagaon Beach with complimentary welcome drinks and early check-in options (tariffs typically ₹3,172+ / night + taxes).",
    href: "konkan-hotels-silver-sand-resort-nagaon",
    whatsappMessage: `Hi, I am interested in Silver Sand Resort by ILIF Hotels, Nagaon from ${SITE_NAME}. Please share availability, room types and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Piroj Gardens, Nagaon",
    place: "Alibaug",
    types: ["Couple"],
    note: "Quiet, garden-filled couple-friendly retreat a 6-minute walk from Nagaon Beach, known for its peaceful grounds and homemade food options (tariffs typically ₹4,275+ / night + taxes).",
    href: "konkan-hotels-piroj-gardens-nagaon",
    whatsappMessage: `Hi, I am interested in Piroj Gardens, Nagaon from ${SITE_NAME}. Please share availability, room types and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Greenleaf The Resort & Spa, Ganpatipule",
    place: "Ganpatipule",
    types: ["Couple"],
    note: "4-star resort 1.9 km from Ganpatipule ST Bus Stop featuring a luxury spa, well-equipped gym, and arranged water sports for a relaxing romantic escape.",
    href: "konkan-hotels-greenleaf-resort-spa-ganpatipule",
    whatsappMessage: `Hi, I am interested in Greenleaf The Resort & Spa, Ganpatipule from ${SITE_NAME}. Please share availability, room types and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Khatu Waada - The Heritage Home",
    place: "Guhagar",
    types: ["Couple"],
    note: "Heritage-style stay about 15 km from Guhagar offering AC/non-AC modern huts, a swimming pool, lounge, and restaurant with breakfast included (tariffs typically ₹3,200+ / night).",
    href: "konkan-hotels-khatu-waada-guhagar",
    whatsappMessage: `Hi, I am interested in Khatu Waada - The Heritage Home from ${SITE_NAME}. Please share availability, room types and rates. Dates: ___ . Guests: ___ .`,
  },

  {
    name: "Lotus Holiday Resort, Diveagar",
    place: "Diveagar",
    types: ["Family"],
    note: "3-star family resort a 5-minute walk from Diveagar Beach offering a tree-lined lawn, restaurant, indoor games, kids' play area, and free stay for kids (tariffs typically ₹4,300–₹6,158 / night + taxes).",
    href: "konkan-hotels-lotus-holiday-resort-diveagar",
    whatsappMessage: `Hi, I am interested in Lotus Holiday Resort, Diveagar from ${SITE_NAME}. Please share availability, room types and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Cocohut Resort, Diveagar",
    place: "Diveagar",
    types: ["Family"],
    note: "Spacious beachfront resort about a 1-minute walk from Diveagar Beach featuring a swimming pool, water sports, seafood restaurant, and free stay for kids (tariffs typically ₹4,944+ / night + taxes).",
    href: "konkan-hotels-cocohut-resort-diveagar",
    whatsappMessage: `Hi, I am interested in Cocohut Resort, Diveagar from ${SITE_NAME}. Please share availability, room types and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Darban Resort, Diveagar",
    place: "Diveagar",
    types: ["Family"],
    note: "Family-friendly resort a 2-minute walk from Diveagar Beach and near Shree Suvarna Ganesh Temple, with free stay for kids (tariffs typically ₹5,141 / night).",
    href: "konkan-hotels-darban-resort-diveagar",
    whatsappMessage: `Hi, I am interested in Darban Resort, Diveagar from ${SITE_NAME}. Please share availability, room types and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Betelnut Resort, Diveagar",
    place: "Diveagar",
    types: ["Family"],
    note: "Serene cottage-style resort 1 km from Diveagar Beach with an outdoor pool, cycling, indoor games, and Maharashtrian dining (tariffs typically ₹3,236+ / night).",
    href: "konkan-hotels-betelnut-resort-diveagar",
    whatsappMessage: `Hi, I am interested in Betelnut Resort, Diveagar from ${SITE_NAME}. Please share availability, room types and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Shaant Beach Resort, Sasawane",
    place: "Alibaug",
    types: ["Family"],
    note: "Designed for family holidays amidst coconut groves, featuring AC rooms, a sea-facing swimming pool, sunset deck, on-site games, and bonfire nights (tariffs typically from ₹2,400 / night).",
    href: "konkan-hotels-shaant-beach-resort-alibaug",
    whatsappMessage: `Hi, I am interested in Shaant Beach Resort, Sasawane from ${SITE_NAME}. Please share availability, room types and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "VITS ExcellenSea, Karde Beach",
    place: "Dapoli",
    types: ["Family"],
    note: "Beachfront 3-star resort a 1-minute walk from Karde Beach (close to Murud and Harnai Beaches) with a swimming pool, restaurant, and complimentary breakfast.",
    href: "konkan-hotels-vits-excellensea-karde-dapoli",
    whatsappMessage: `Hi, I am interested in VITS ExcellenSea, Karde Beach from ${SITE_NAME}. Please share availability, room types and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Nakshatra Beach Resort by O'NEST",
    place: "Ganpatipule",
    types: ["Family"],
    note: "Affordable family resort about 1 km from Ganpatipule Temple offering deluxe sea-view rooms, family rooms with indoor activities, private lawn, and multi-cuisine dining (tariffs typically from ₹2,400 / night).",
    href: "konkan-hotels-nakshatra-beach-resort-ganpatipule",
    whatsappMessage: `Hi, I am interested in Nakshatra Beach Resort by O'NEST from ${SITE_NAME}. Please share availability, room types and rates. Dates: ___ . Guests: ___ .`,
  },
      ],
    },

    {
      type: "guide",
      id: "compare",
      heading: "Family trip or couple trip: what matters most",
      toc: [],
      sections: [
        {
          id: "compare-table",
          title: "What to prioritise",
          body: [
            `The same resort can be perfect for one trip and wrong for the other. Use this to decide what to prioritise.

| What to look at | Families | Couples |
| --- | --- | --- |
| **Room** | Family room or extra bed; clear cost for extra guests | Sea-facing room, private seating or villa |
| **Atmosphere** | Lively, with other children and things to do | Quiet, small and private |
| **Beach** | Calm entry, easy access, supervised swimming | Uncrowded stretch for walks and sunsets |
| **Food** | Simple, flexible, child-friendly menus | Good on-site restaurant; private dinner on request |
| **Activities** | Water sports, boat trips, forts and short outings | Beach walks, sunsets and slow days |
| **Best timing** | School holidays; book early | Midweek and shoulder months for quiet |`,
          ],
        },
      ],
    },

    {
      type: "guide",
      id: "family",
      heading: "Choosing a family resort",
      toc: [],
      sections: [
        {
          id: "family-list",
          title: "What to look for when travelling with children",
          body: [
            `- **Room size and layout:** family rooms, connecting rooms or extra beds, with the cost of extra guests stated clearly.
- **Pool safety:** a shallow section or separate children's pool, and staff or lifeguard cover.
- **Beach safety:** a beach with calm, gradual entry. Always supervise children, because currents can be strong and the sea is rough in monsoon.
- **Food:** simple vegetarian and child-friendly options, and flexible meal timings.
- **Activities:** things to do nearby so you are not relying on the beach alone.
- **Medical access:** ask how far the nearest clinic or hospital is, since coastal towns can be small.
- **Drive time:** long road journeys are tiring with children, so check [distance from Mumbai](guide:konkan-guide-distance-from-mumbai) and consider closer destinations.`,
          ],
        },
      ],
    },

    {
      type: "guide",
      id: "couples",
      heading: "Choosing a couple stay",
      toc: [],
      sections: [
        {
          id: "couples-list",
          title: "What to look for when travelling as a couple",
          body: [
            `- **Quiet location:** uncrowded beaches and small properties give more privacy than large resorts on busy weekends.
- **The right room:** a sea-facing room or a villa with a private sitting area. See [sea-facing and sea-view hotels](guide:konkan-best-hotels-sea-view).
- **Dining:** an on-site restaurant matters in small towns, and some resorts can arrange a private dinner on request.
- **Timing:** midweek stays and shoulder months are quieter. See [best time to visit Konkan](guide:konkan-guide-best-time-to-visit).
- **Premium option:** for pools, spas and higher service, see [luxury and 5-star resorts](guide:konkan-best-hotels-luxury).`,
          ],
        },
      ],
    },

    {
      type: "clusters",
      id: "where",
      heading: "Where to go and what to do",
      sub: "",
      clusters: [
        {
          heading: "Destinations",
          desc: "",
          links: [
            { label: "Diveagar", guide: "konkan-hotels-diveagar", desc: "Open beach; relaxed for families" },
            { label: "Alibaug, Kashid and Murud", guide: "konkan-hotels-alibaug-kashid-murud", desc: "Short drive; Murud-Janjira fort nearby" },
            { label: "Dapoli and Murud-Harnai", guide: "konkan-hotels-dapoli-harnai", desc: "Dolphin trips and a fishing port" },
            { label: "Tarkarli and Malvan", guide: "konkan-hotels-tarkarli-malvan", desc: "Water sports and Sindhudurg fort" },
            { label: "Shrivardhan", guide: "konkan-hotels-shrivardhan", desc: "Quiet beach for couples" },
            { label: "Ganpatipule", guide: "konkan-hotels-ganpatipule", desc: "Beach and a temple visit" },
          ],
        },
      ],
    },

    {
      type: "prose",
      heading: "More things to see and do",
      md: `For more to see, read [things to see in Konkan](guide:konkan-guide-things-to-see). Water sports and boat trips can stop in monsoon, so check [is Konkan open for tourism](guide:konkan-guide-is-konkan-open-for-tourism).`,
    },

    {
      type: "clusters",
      id: "related",
      heading: "More Konkan stays",
      sub: "",
      clusters: [
        {
          heading: "Other stay types",
          desc: "",
          links: [
            { label: "Best hotels in Konkan", guide: "best-hotels-in-konkan", desc: "The full guide" },
            { label: "Best beach hotels", guide: "konkan-best-hotels-beach", desc: "On the sand or a short walk away" },
            { label: "Luxury and 5-star resorts", guide: "konkan-best-hotels-luxury", desc: "Pools, spas, premium service" },
            { label: "Homestays and agro-tourism", guide: "konkan-best-hotels-homestays", desc: "Local food, local hosts" },
            { label: "Weekend getaways from Mumbai and Pune", guide: "konkan-guide-weekend-getaways", desc: "Short trips" },
            { label: "How to plan a Konkan trip", guide: "konkan-guide-how-to-plan-a-trip", desc: "Itineraries" },
          ],
        },
      ],
    },

    {
      type: "faq",
      id: "faq",
      heading: "Family and couple resort questions",
      groups: [
        {
          items: [
            {
              q: "What are the best family resorts in Konkan?",
              a: "Look for resorts with family rooms, a safe pool and activities nearby in destinations like Diveagar, Kashid, Dapoli and Tarkarli. Compare room type, pool safety and food options before booking. See [best hotels in Konkan](guide:best-hotels-in-konkan).",
              open: true,
            },
            {
              q: "Where should couples stay in Konkan?",
              a: "Quiet beaches such as Shrivardhan and Dapoli suit couples best, ideally in a sea-view room. Choose small properties and avoid peak weekends for more privacy. See [Shrivardhan hotels](guide:konkan-hotels-shrivardhan).",
            },
            {
              q: "Is Konkan safe for children?",
              a: "Konkan is a popular family destination, but beaches can have strong currents and the sea is rough in monsoon. Supervise children closely and swim only in calm, safe areas. See [is Konkan open for tourism](guide:konkan-guide-is-konkan-open-for-tourism).",
            },
            {
              q: "What can we do in Konkan besides the beach?",
              a: "Visit forts such as Murud-Janjira and Sindhudurg, take dolphin-spotting boat trips near Dapoli, try water sports at Tarkarli, and eat local Malvani food. See [things to see in Konkan](guide:konkan-guide-things-to-see).",
            },
            {
              q: "Which Konkan destination is closest to Mumbai for a short family trip?",
              a: "Alibaug, Kashid and Murud are the closest, followed by Diveagar and Shrivardhan. Check drive times, which vary with traffic. See [weekend getaways from Mumbai and Pune](guide:konkan-guide-weekend-getaways).",
            },
            {
              q: "When is the best time for a family or couple trip to Konkan?",
              a: "October to February has the best weather and calm seas. School holidays and winter weekends are busiest, so book early. See [best time to visit Konkan](guide:konkan-guide-best-time-to-visit).",
            },
          ],
        },
      ],
    },

    {
      type: "cta",
      heading: "Find your family or couple stay",
      text:
        "Message the property directly on WhatsApp. Prices are in INR and there are no booking fees.",
      button: { label: "Browse all Konkan hotels", guide: "best-hotels-in-konkan" },
    },
  ],
};

export default guide;