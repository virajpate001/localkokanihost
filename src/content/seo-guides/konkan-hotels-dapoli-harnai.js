// src/content/seo-guides/konkan-hotels-dapoli-harnai.js
import { SITE_NAME } from "@/lib/siteConfig";

const guide = {
  slug: "konkan-hotels-dapoli-harnai",
  metaTitle: "Best Hotels in Dapoli and Murud-Harnai: Beach Stays and Dolphin Trips",
  metaDescription:
    "Where to stay in Dapoli, Murud and Harnai, Ratnagiri: beach resorts, homestays and hotels, dolphin trips, Suvarnadurg fort, how to get there from Mumbai and the best time to visit.",
  trail: [
    { name: "Best Hotels in Konkan", slug: "best-hotels-in-konkan" },
    { name: "Dapoli and Murud-Harnai" },
  ],
  hero: {
    h1: "Best hotels in Dapoli and Murud-Harnai",
    lead:
      "Quiet beaches, orchards, forts and a working fishing port in Ratnagiri district. Here is where to stay around Dapoli, Murud, Karde and Harnai, and how to plan the trip.",
    buttons: [
      { label: "Hotels and stays", variant: "primary", href: "#picks" },
      { label: "Which Murud?", variant: "ghost", href: "#note" },
    ],
  },
  blocks: [
    {
      type: "answer",
      heading: "The short answer",
      md: `Dapoli and Murud-Harnai suit a slower trip of two to three days, about 4.5\u20135.5 hours from Mumbai. Stay on the coast near Murud or Karde for beaches and dolphin trips, or in Dapoli for orchards and homestays. Travel between October and February.`,
    },

    {
      type: "regionStays",
      id: "picks",
      heading: "Hotels and stays around Dapoli and Harnai",
      sub:
        "Filter by area and stay type. Each listing is booked directly with the property over WhatsApp, with no booking fee.",
      typeFilterLabel: "Stay type",
      placeFilterLabel: "Area",
      allTypesLabel: "Any stay type",
      allPlacesLabel: "All areas",
      sampleLabel: "Sample listing",
      viewLabel: "View details",
      waLabel: "WhatsApp",
      empty:
        "No stays match yet. Try another area or type, or browse all hotels.",
      emptyCtaLabel: "Browse all Konkan hotels",
      fine: null,
      listings: [
       {
    name: "Lotus an Eco Beach Resort, Murud",
    place: "Murud-Dapoli",
    types: ["Beach resort"],
    note: "Eco-friendly beachfront resort on Murud Beach near Suvarnadurg Fort with direct beach access, spacious rooms, and scenic coastal views.",
    href: "konkan-hotels-lotus-eco-beach-resort-dapoli",
    whatsappMessage: `Hi, I am interested in Lotus an Eco Beach Resort, Murud from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Lemon Tree Hotel, Dapoli",
    place: "Harnai",
    types: ["Beach resort"],
    note: "Hilltop resort on Harnai Bypass Road (Exotica Suvarna Samudra) offering panoramic ocean views, a clean swimming pool, and breakfast spread.",
    href: "konkan-hotels-lemon-tree-hotel-dapoli",
    whatsappMessage: `Hi, I am interested in Lemon Tree Hotel, Dapoli from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "VITS ExcellenSea, Karde Beach",
    place: "Dapoli",
    types: ["Beach resort"],
    note: "Beachfront 3-star resort right on Karde Beach featuring large rooms, a well-kept swimming pool, and easy access to Murud and Harnai beaches.",
    href: "konkan-hotels-vits-excellensea-karde-dapoli",
    whatsappMessage: `Hi, I am interested in VITS ExcellenSea, Karde Beach from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Coastal Bay Beach Resort, Dapoli",
    place: "Dapoli",
    types: ["Beach resort"],
    note: "Well-rated beachfront resort with direct beach access, sea-facing views, and praised on-site dining and hospitality.",
    href: "konkan-hotels-coastal-bay-beach-resort-dapoli",
    whatsappMessage: `Hi, I am interested in Coastal Bay Beach Resort, Dapoli from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Sea Princess Beach Resort, Dapoli",
    place: "Dapoli",
    types: ["Beach resort"],
    note: "Sea-facing property offering direct access to a quiet stretch of beach and popular vegetarian Konkani food.",
    href: "konkan-hotels-sea-princess-beach-resort-dapoli",
    whatsappMessage: `Hi, I am interested in Sea Princess Beach Resort, Dapoli from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Aaryan Beach Resort, Murud",
    place: "Murud-Dapoli",
    types: ["Beach resort"],
    note: "Cottage-style beach resort about a 1.1 km drive from Murud Beach (tariffs typically ₹3,773–₹4,500 / night + taxes).",
    href: "konkan-hotels-aaryan-beach-resort-murud-dapoli",
    whatsappMessage: `Hi, I am interested in Aaryan Beach Resort, Murud from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Beach Croft Resort, Harnai-Palande",
    place: "Harnai",
    types: ["Beach resort"],
    note: "Economy beach-facing cottage resort near Harnai Beach offering AC and non-AC rooms, parking, room service, and hot water (tariffs typically from ₹1,500 / night).",
    href: "konkan-hotels-beach-croft-resort-harnai",
    whatsappMessage: `Hi, I am interested in Beach Croft Resort, Harnai-Palande from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Royal Homestay, Harnai",
    place: "Harnai",
    types: ["Homestay"],
    note: "Well-rated couple-friendly homestay a 9-minute walk from Harnai Beach offering private rooms (tariffs typically around ₹1,892 / night + taxes).",
    href: "konkan-hotels-royal-homestay-harnai",
    whatsappMessage: `Hi, I am interested in Royal Homestay, Harnai from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Sai Gajanan Niwas Homestay, Murud",
    place: "Murud-Dapoli",
    types: ["Homestay"],
    note: "Homely stay about a 990 m drive from Murud Beach known for friendly hosts, delicious home-style food, and couple-friendly rooms (tariffs typically around ₹1,760 / night + taxes).",
    href: "konkan-hotels-sai-gajanan-niwas-homestay-murud",
    whatsappMessage: `Hi, I am interested in Sai Gajanan Niwas Homestay, Murud from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Swapnanagari Homestay, Murud",
    place: "Murud-Dapoli",
    types: ["Homestay"],
    note: "Family-friendly homestay about a 1.3 km drive from Murud Beach with AC/non-AC rooms, restaurant, and free parking (tariffs typically ₹1,376–₹1,799 / night + taxes).",
    href: "konkan-hotels-swapnanagari-homestay-murud",
    whatsappMessage: `Hi, I am interested in Swapnanagari Homestay, Murud from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Anandi Niwas Homestay, Karde",
    place: "Dapoli",
    types: ["Homestay"],
    note: "Private room homestay a 9-minute walk from Karde Beach and ~1.2 km from Murud Beach (tariffs typically around ₹2,634 / night + taxes).",
    href: "konkan-hotels-anandi-niwas-homestay-karde",
    whatsappMessage: `Hi, I am interested in Anandi Niwas Homestay, Karde from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Manisha Nivas, Harnai Beach",
    place: "Harnai",
    types: ["Homestay"],
    note: "Simple budget homestay near Harnai Beach serving traditional Konkani veg and non-veg meals with parking and hot water (tariffs typically from ₹1,500 / night).",
    href: "konkan-hotels-manisha-nivas-harnai",
    whatsappMessage: `Hi, I am interested in Manisha Nivas, Harnai Beach from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "SaffronStays Amavi Beach House, Murud",
    place: "Murud-Dapoli",
    types: ["Homestay"],
    note: "Upscale beach-house homestay about an 870 m drive from Murud Beach offering ocean views and spacious modern family rooms (tariffs typically around ₹5,377 / night + taxes).",
    href: "konkan-hotels-saffronstays-amavi-beach-house-murud",
    whatsappMessage: `Hi, I am interested in SaffronStays Amavi Beach House, Murud from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },

  {
    name: "Arihant Agro Tourism, Sukondi",
    place: "Dapoli",
    types: ["Farm stay"],
    note: "Agro-tourism farm stay near Anjarle Ganpati Temple in Sukondi featuring rooms, a swimming pool, kitchenette, and quiet village greenery.",
    href: "konkan-hotels-arihant-agro-tourism-dapoli",
    whatsappMessage: `Hi, I am interested in Arihant Agro Tourism, Sukondi from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Chaitanya Srushti Agro-Health Resort",
    place: "Dapoli",
    types: ["Farm stay"],
    note: "Calm agro-health retreat in Ladghar surrounded by mango trees, offering cosy AC huts and traditional vegetarian Konkani meals.",
    href: "konkan-hotels-chaitanya-srushti-agro-resort-dapoli",
    whatsappMessage: `Hi, I am interested in Chaitanya Srushti Agro-Health Resort from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Pitambari Resorts and Agro Tourism",
    place: "Dapoli",
    types: ["Farm stay"],
    note: "Nature-focused agro-tourism resort in Sakhloli near Dapoli town, positioned conveniently for Parshuram Bhumi and Anjarle visits.",
    href: "konkan-hotels-pitambari-agro-tourism-dapoli",
    whatsappMessage: `Hi, I am interested in Pitambari Resorts and Agro Tourism from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Krushnai Farm Stays, Dapoli",
    place: "Dapoli",
    types: ["Farm stay"],
    note: "3-star rustic farm stay in Dapoli offering a peaceful rural base for families and small groups exploring nearby beaches.",
    href: "konkan-hotels-krushnai-farm-stays-dapoli",
    whatsappMessage: `Hi, I am interested in Krushnai Farm Stays, Dapoli from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },

  {
    name: "Hotel Royal Usi, Jogele",
    place: "Dapoli",
    types: ["Budget hotel"],
    note: "Practical couple-friendly budget hotel in Jogele (~1.6 km from Dapoli town centre) with early check-in/late check-out options (tariffs typically from ₹1,200 / night + taxes).",
    href: "konkan-hotels-hotel-royal-usi-dapoli",
    whatsappMessage: `Hi, I am interested in Hotel Royal Usi, Jogele from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Volga Residency, Jalgaon",
    place: "Dapoli",
    types: ["Budget hotel"],
    note: "3-star budget hotel in Jalgaon near Karde and Murud beaches featuring a restaurant, kids' play area, and couple-friendly rooms (tariffs typically from ₹1,500 / night + taxes).",
    href: "konkan-hotels-volga-residency-dapoli",
    whatsappMessage: `Hi, I am interested in Volga Residency, Jalgaon from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Ocean Breeze Resort, Murud",
    place: "Murud-Dapoli",
    types: ["Budget hotel"],
    note: "Value beach hotel right at Murud Beach offering AC and non-AC rooms with parking, hot water, and room service (tariffs typically from ₹1,500 / night).",
    href: "konkan-hotels-ocean-breeze-resort-murud",
    whatsappMessage: `Hi, I am interested in Ocean Breeze Resort, Murud from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
  {
    name: "Kokan Gharte, Kolthare",
    place: "Dapoli",
    types: ["Budget hotel"],
    note: "Peaceful village budget stay in Kolthare offering sea views and authentic home-style Konkani food (tariffs typically around ₹1,425 / night + taxes).",
    href: "konkan-hotels-kokan-gharte-kolthare-dapoli",
    whatsappMessage: `Hi, I am interested in Kokan Gharte, Kolthare from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
  },
      ],
    },

    {
      type: "answer",
      id: "note",
      heading: "Which Murud? A quick note",
      md: `There are two places called Murud on the Konkan coast. **Murud-Harnai**, covered here, is near Dapoli in Ratnagiri district. **Murud-Janjira**, with its sea fort, is further north in Raigad district and is covered on our [Alibaug, Kashid and Murud page](guide:konkan-hotels-alibaug-kashid-murud). Check the district before you book.`,
    },

    {
      type: "guide",
      id: "compare",
      heading: "Dapoli, Murud, Karde, Harnai and Anjarle compared",
      toc: [],
      sections: [
        {
          id: "compare-table",
          title: "How the areas differ",
          body: [
            `These places are close together, but each has a different feel. Use this to choose a base.

| Area | Known for | Best for |
| --- | --- | --- |
| **Dapoli** | A hill-town feel, orchards and the agricultural university | Homestays, farm stays and a cooler base |
| **Murud** | A beach town beside Dapoli | Beach stays and dolphin trips |
| **Karde** | A beach on the same coast, popular with visitors | Beach days and relaxed stays |
| **Harnai** | A working fishing port with sea forts nearby | Fish market, forts and local food |
| **Anjarle** | A quiet coastal village with a well-known Ganesh temple | Quiet stays and temple visits |`,
          ],
        },
      ],
    },

    {
      type: "guide",
      id: "why",
      heading: "Why stay here",
      toc: [],
      sections: [
        {
          id: "why-list",
          title: "Four reasons Dapoli and Harnai suit a slower trip",
          body: [
            `- **Quieter coast.** The beaches here are generally less crowded than those nearest Mumbai.
- **Things beyond the beach.** Dolphin-watching trips, sea forts and a fishing port give the trip variety.
- **Homestays and farm stays.** Dapoli is a good area for local stays. See [Konkan homestays and agro-tourism](guide:konkan-best-hotels-homestays).
- **Good for couples and families.** See [family and couple resorts](guide:konkan-best-hotels-family-couples).`,
          ],
        },
      ],
    },

    {
      type: "guide",
      id: "reach",
      heading: "How to get to Dapoli and Harnai from Mumbai",
      toc: [],
      sections: [
        {
          id: "reach-table",
          title: "Getting there",
          body: [
            `| Option | Details |
| --- | --- |
| **By road** | About 215–230 km from Mumbai, usually 4.5–5.5 hours depending on traffic. The route runs along NH66 and then onto state roads towards the coast. |
| **By train** | Konkan Railway to a nearby station such as Khed, then a road transfer. Confirm the best station and transfer with your hotel. |
| **Within the area** | Beaches, forts and the port are spread out along the coast, so a car or a hired driver makes the trip easier. |
| **Last stretch** | Village roads can be narrow and hilly, so allow extra time and ask your hotel for directions and parking. |

See also [distance from Mumbai by road](guide:konkan-guide-distance-from-mumbai).`,
          ],
        },
      ],
    },

    {
      type: "guide",
      id: "near",
      heading: "Things to do near Dapoli and Harnai",
      toc: [],
      sections: [
        {
          id: "near-table",
          title: "Nearby places and tips",
          body: [
            `| Place | Why go | Tip |
| --- | --- | --- |
| **Dolphin-watching trips** | Boat trips from the Murud and Harnai coast | Sightings are not guaranteed; best in calm weather, not in monsoon |
| **Suvarnadurg fort** | A sea fort near Harnai, reached by boat | Check boat timings and sea conditions |
| **Harnai fishing port** | A busy port with a morning fish market | Go early for the most activity |
| **Beaches** | Murud, Karde and nearby stretches of coast | Check conditions before swimming |
| **Anjarle Ganesh temple** | A well-known temple in a quiet village | Dress modestly and check visiting hours |
| **Orchards and farms** | Mango, coconut and cashew country around Dapoli | Ask your host about visits and seasons |

More ideas: [things to see in Konkan](guide:konkan-guide-things-to-see) and [best places to visit in Konkan](guide:konkan-guide-best-places-to-visit).`,
          ],
        },
      ],
    },

    {
      type: "seasonBar",
      id: "when",
      heading: "Best time to visit",
      sub:
        "October to February is best for comfortable weather, calm seas and boat trips. March to May is hot, and many farms are in fruit season. June to September is monsoon, when the sea is rough, boat trips stop and the countryside is green.",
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
            { label: "Hotels in Harihareshwar", guide: "konkan-hotels-harihareshwar", desc: "Temple town, to the north" },
            { label: "Hotels in Ganpatipule", guide: "konkan-hotels-ganpatipule", desc: "Beach and temple, further south" },
            { label: "Best beach hotels", guide: "konkan-best-hotels-beach", desc: "On the sand or a short walk away" },
            { label: "Homestays and agro-tourism", guide: "konkan-best-hotels-homestays", desc: "Local food, local hosts" },
            { label: "Best places to visit", guide: "konkan-guide-best-places-to-visit", desc: "Beyond Dapoli" },
          ],
        },
      ],
    },

    {
      type: "faq",
      id: "faq",
      heading: "Dapoli and Harnai questions",
      groups: [
        {
          items: [
            {
              q: "What are the best hotels in Dapoli?",
              a: "Dapoli has homestays, farm stays and small hotels, while the nearby coast around Murud and Karde has beach resorts. Compare room category, beach access and what the price includes before booking. See [best hotels in Konkan](guide:best-hotels-in-konkan).",
              open: true,
            },
            {
              q: "What is Murud-Harnai known for?",
              a: "The area is known for quieter beaches, dolphin-watching boat trips, sea forts such as Suvarnadurg and the Harnai fishing port. See [things to see in Konkan](guide:konkan-guide-things-to-see).",
            },
            {
              q: "Is Murud near Dapoli the same as Murud-Janjira?",
              a: "No. Murud near Dapoli is in Ratnagiri district. Murud-Janjira, with its sea fort, is further north in Raigad district. See [Alibaug, Kashid and Murud](guide:konkan-hotels-alibaug-kashid-murud).",
            },
            {
              q: "How far is Dapoli from Mumbai?",
              a: "Roughly 215–230 km by road, usually 4.5–5.5 hours depending on traffic. See [distance from Mumbai by road](guide:konkan-guide-distance-from-mumbai).",
            },
            {
              q: "Can I see dolphins near Dapoli?",
              a: "Dolphin-watching trips run from the Murud and Harnai coast, but sightings are not guaranteed and trips stop in monsoon. Go in calm weather between October and February. See [best time to visit Konkan](guide:konkan-guide-best-time-to-visit).",
            },
            {
              q: "What is the best time to visit Dapoli and Harnai?",
              a: "October to February has the most comfortable weather and calm seas. Monsoon is green but the sea is rough and boat trips stop. See [best time to visit Konkan](guide:konkan-guide-best-time-to-visit).",
            },
          ],
        },
      ],
    },

    {
      type: "cta",
      heading: "Plan your Dapoli and Harnai stay",
      text:
        "Message the property directly on WhatsApp. Prices are in INR and there are no booking fees.",
      button: { label: "Browse all Konkan hotels", guide: "best-hotels-in-konkan" },
    },
  ],
};

export default guide;