// src/content/seo-guides/konkan-hotels-tarkarli-malvan.js
import { SITE_NAME } from "@/lib/siteConfig";

const guide = {
  slug: "konkan-hotels-tarkarli-malvan",
  metaTitle: "Best Hotels in Tarkarli and Malvan: Beach Stays and Water Sports",
  metaDescription:
    "Where to stay in Tarkarli and Malvan, Sindhudurg: beach resorts, homestays and hotels, water sports, Sindhudurg fort, Malvani food, how to get there from Mumbai and the best time to visit.",
  trail: [
    { name: "Best Hotels in Konkan", slug: "best-hotels-in-konkan" },
    { name: "Tarkarli and Malvan" },
  ],
  hero: {
    h1: "Best hotels in Tarkarli and Malvan",
    lead: "Clear water, a sea fort and the home of Malvani food in Sindhudurg district. Here is where to stay in Tarkarli and Malvan, what to do and how to get there.",
    buttons: [
      { label: "Hotels and stays", variant: "primary", href: "#picks" },
      { label: "Water sports and safety", variant: "ghost", href: "#water" },
    ],
  },
  blocks: [
    {
      type: "answer",
      heading: "The short answer",
      md: `Tarkarli suits beach and water-sports stays, and Malvan is the nearby town with Sindhudurg fort and the best local food. It is a long way from Mumbai, about 9\u201311 hours by road, so plan three or more days. Visit between October and May, and avoid the monsoon.`,
    },

    {
      type: "regionStays",
      id: "picks",
      heading: "Hotels and stays in Tarkarli and Malvan",
      sub: "Filter by area and stay type. Each listing is booked directly with the property over WhatsApp, with no booking fee.",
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
          name: "Aabhai Beach Resort, Tarkarli",
          place: "Tarkarli",
          types: ["Beach resort"],
          note: "Beach-access resort in Tarkarli featuring pet-friendly stays, AC rooms, Wi-Fi, parking, and TV (listed starting tariffs typically from ₹1,900 / night).",
          href: "konkan-hotels-aabhai-beach-resort-tarkarli",
          whatsappMessage: `Hi, I am interested in Aabhai Beach Resort, Tarkarli, Tarkarli from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Sanvi Resort, Tarkarli",
          place: "Tarkarli",
          types: ["Beach resort"],
          note: "Private-room coastal stay about a 2.1 km drive to Tarkarli Beach and ~6.8 km from Devbag Beach (tariffs typically ₹3,670–₹3,695 / night + taxes).",
          href: "konkan-hotels-sanvi-resort-tarkarli",
          whatsappMessage: `Hi, I am interested in Sanvi Resort, Tarkarli, Tarkarli from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "The Dhanish Resort, Tarkarli",
          place: "Tarkarli",
          types: ["Beach resort"],
          note: "Garden resort about a 1.6 km drive to Tarkarli Beach known for authentic Konkani food and easy access to water sports (tariffs typically ₹3,166–₹3,250 / night + taxes).",
          href: "konkan-hotels-the-dhanish-resort-tarkarli",
          whatsappMessage: `Hi, I am interested in The Dhanish Resort, Tarkarli, Tarkarli from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Laxmi Homestay Mayekars House, Tarkarli",
          place: "Tarkarli",
          types: ["Homestay"],
          note: "Entire 1-bedroom homestay about a 1-minute walk to Tarkarli Beach (~2.7 km from Devbag Beach) suited for families and couples (tariffs typically ₹4,334–₹4,999 / night + taxes).",
          href: "konkan-hotels-laxmi-homestay-tarkarli",
          whatsappMessage: `Hi, I am interested in Laxmi Homestay Mayekars House, Tarkarli, Tarkarli from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Tarkarli Sea Home's, Tarkarli",
          place: "Tarkarli",
          types: ["Homestay"],
          note: "3-star homestay about a 5-minute walk to Tarkarli Beach featuring bonfire, caretaker service, and luggage storage (tariffs typically around ₹3,000 / night).",
          href: "konkan-hotels-tarkarli-sea-homes",
          whatsappMessage: `Hi, I am interested in Tarkarli Sea Home's, Tarkarli, Tarkarli from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Shree Yog Home Stay, Tarkarli",
          place: "Tarkarli",
          types: ["Homestay"],
          note: "3-star homestay about a 340 m drive to Tarkarli Beach offering private rooms, kitchenette, living room, and caretaker assistance (tariffs typically around ₹2,500 / night).",
          href: "konkan-hotels-shree-yog-homestay-tarkarli",
          whatsappMessage: `Hi, I am interested in Shree Yog Home Stay, Tarkarli, Tarkarli from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Anandi Residency Nyahari Niwas, Tarkarli",
          place: "Tarkarli",
          types: ["Budget hotel"],
          note: "Budget AC stay about a 1-minute walk to Tarkarli Beach featuring bonfire, caretaker service, and an on-site restaurant (tariffs typically ₹1,069–₹1,500 / night + taxes).",
          href: "konkan-hotels-anandi-residency-tarkarli",
          whatsappMessage: `Hi, I am interested in Anandi Residency Nyahari Niwas, Tarkarli, Tarkarli from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Hotel Brighten Konkan, Tarkarli",
          place: "Tarkarli",
          types: ["Budget hotel"],
          note: "Well-rated value stay about a 1.4 km drive to Tarkarli Beach offering clean private rooms with flexible booking (tariffs typically ₹2,244–₹2,299 / night + taxes).",
          href: "konkan-hotels-hotel-brighten-konkan-tarkarli",
          whatsappMessage: `Hi, I am interested in Hotel Brighten Konkan, Tarkarli, Tarkarli from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Coastal konkan, Tarkarli",
          place: "Tarkarli",
          types: ["Budget hotel"],
          note: "Affordable private-room stay about a 1.8 km drive to Tarkarli Beach with highly rated breakfast (tariffs typically ₹1,666–₹1,677 / night + taxes).",
          href: "konkan-hotels-coastal-konkan-tarkarli",
          whatsappMessage: `Hi, I am interested in Coastal konkan, Tarkarli, Tarkarli from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },

        // ================= AREA: MALVAN =================
        {
          name: "Sagarika Beach Resort, Malvan",
          place: "Malvan",
          types: ["Beach resort"],
          note: "Beach-access resort in the Malvan and Chivla area offering AC rooms, Wi-Fi, parking, and TV (listed starting tariffs typically from ₹2,300 / night).",
          href: "konkan-hotels-sagarika-beach-resort-malvan",
          whatsappMessage: `Hi, I am interested in Sagarika Beach Resort, Malvan, Malvan from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Chivla Paradise, Malvan",
          place: "Malvan",
          types: ["Beach resort"],
          note: "Pet-friendly beach resort near Chivla Beach featuring AC rooms, Wi-Fi, parking, TV, and breakfast options (listed starting tariffs typically from ₹3,100 / night).",
          href: "konkan-hotels-chivla-paradise-malvan",
          whatsappMessage: `Hi, I am interested in Chivla Paradise, Malvan, Malvan from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Raapan Beach Resort, Malvan",
          place: "Malvan",
          types: ["Beach resort"],
          note: "Coastal resort steps from Talashil Beach and close to Tondavali Beach offering a garden, terrace, restaurant, and free private parking.",
          href: "konkan-hotels-raapan-beach-resort-malvan",
          whatsappMessage: `Hi, I am interested in Raapan Beach Resort, Malvan, Malvan from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Sai Homestay, Malvan",
          place: "Malvan",
          types: ["Homestay"],
          note: "Popular family-friendly homestay on Jai Ganesh Mandir Road (~1.1 km from Chivla Beach) with garden views, picnic area, and 24-hour front desk.",
          href: "konkan-hotels-sai-homestay-malvan",
          whatsappMessage: `Hi, I am interested in Sai Homestay, Malvan, Malvan from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Holiday Homestay, Malvan",
          place: "Malvan",
          types: ["Homestay"],
          note: "3-star beach-access homestay about a 970 m drive to Chivla Beach offering AC rooms, Wi-Fi, caretaker service, luggage storage, and shared parking (tariffs typically ₹2,100–₹3,000 / night).",
          href: "konkan-hotels-holiday-homestay-malvan",
          whatsappMessage: `Hi, I am interested in Holiday Homestay, Malvan, Malvan from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Anand Nivas Homestay, Malvan",
          place: "Malvan",
          types: ["Homestay"],
          note: "Highly rated homestay about 1.6 km from Chivla Beach featuring a garden, terrace, free private parking, and warm family hospitality.",
          href: "konkan-hotels-anand-nivas-homestay-malvan",
          whatsappMessage: `Hi, I am interested in Anand Nivas Homestay, Malvan, Malvan from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Dichwalkar Cottage, Malvan",
          place: "Malvan",
          types: ["Budget hotel"],
          note: "Economy beach-access cottage in the Malvan and Chivla area offering AC rooms, Wi-Fi, and parking (listed starting tariffs typically from ₹1,500 / night).",
          href: "konkan-hotels-dichwalkar-cottage-malvan",
          whatsappMessage: `Hi, I am interested in Dichwalkar Cottage, Malvan, Malvan from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Adarsh Niwas, Malvan",
          place: "Malvan",
          types: ["Budget hotel"],
          note: "Affordable, clean guesthouse-style stay near Tarkarli Beach featuring a terrace, free private parking, and a 24-hour front desk.",
          href: "konkan-hotels-adarsh-niwas-malvan",
          whatsappMessage: `Hi, I am interested in Adarsh Niwas, Malvan, Malvan from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },

        // ================= AREA: DEVBAG =================
        {
          name: "Sea Horizon Luxury Resort, Devbag",
          place: "Devbag",
          types: ["Beach resort"],
          note: "Upscale beachfront resort on the Devbag peninsula featuring a swimming pool, AC rooms, Wi-Fi, parking, and TV (listed starting tariffs typically from ₹7,200 / night).",
          href: "konkan-hotels-sea-horizon-luxury-resort-devbag",
          whatsappMessage: `Hi, I am interested in Sea Horizon Luxury Resort, Devbag, Devbag from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "SAMSUNPRIDE BEACH RESORT, Devbag",
          place: "Devbag",
          types: ["Beach resort"],
          note: "Beachfront property at Devbag Beach (~1.7 km drive to Tarkarli Beach) offering sea-facing wooden cottages with dolphin spotting right from the shoreline (tariffs typically ₹5,381 / night + taxes).",
          href: "konkan-hotels-samsunpride-beach-resort-devbag",
          whatsappMessage: `Hi, I am interested in SAMSUNPRIDE BEACH RESORT, Devbag, Devbag from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Breezywood Resort, Devbag",
          place: "Devbag",
          types: ["Beach resort"],
          note: "Pet-friendly beachfront resort in Devbag offering a swimming pool, AC rooms, Wi-Fi, parking, and TV (listed starting tariffs typically from ₹5,000 / night).",
          href: "konkan-hotels-breezywood-resort-devbag",
          whatsappMessage: `Hi, I am interested in Breezywood Resort, Devbag, Devbag from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Mitray Holiday Homes | Wooden Cottages, Devbag",
          place: "Devbag",
          types: ["Homestay"],
          note: "Highly rated wooden-cottage homestay at Devbag Beach (~2.9 km drive to Tarkarli Beach) known for serene river views, swimming pool access, and homemade Malvani cuisine (tariffs typically ₹3,900–₹6,619 / night).",
          href: "konkan-hotels-mitray-holiday-homes-devbag",
          whatsappMessage: `Hi, I am interested in Mitray Holiday Homes, Devbag, Devbag from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Adinarayan Wooden Cottages, Devbag",
          place: "Devbag",
          types: ["Homestay"],
          note: "Private wooden-cottage stay at Devbag Beach (~1.7 km drive to Tarkarli Beach) well suited for couples and families (tariffs typically around ₹3,799 / night + taxes).",
          href: "konkan-hotels-adinarayan-wooden-cottages-devbag",
          whatsappMessage: `Hi, I am interested in Adinarayan Wooden Cottages, Devbag, Devbag from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Coco Hut Devbaug, Devbag",
          place: "Devbag",
          types: ["Homestay"],
          note: "3-star private-room homestay in Devbag (~3.6 km drive to Tarkarli Beach) positioned conveniently for Tarkarli, Wairy, and Chivla excursions (tariffs typically around ₹3,500 / night).",
          href: "konkan-hotels-coco-hut-devbaug-devbag",
          whatsappMessage: `Hi, I am interested in Coco Hut Devbaug, Devbag, Devbag from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Devbag Coastal Homestay, Devbag",
          place: "Devbag",
          types: ["Budget hotel"],
          note: "Budget, pet-friendly beachfront stay in Devbag offering AC rooms, Wi-Fi, parking, and TV (listed starting tariffs typically from ₹1,200 / night).",
          href: "konkan-hotels-devbag-coastal-homestay",
          whatsappMessage: `Hi, I am interested in Devbag Coastal Homestay, Devbag, Devbag from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
        {
          name: "Mahalaxmi Beach Resort, Devbag",
          place: "Devbag",
          types: ["Budget hotel"],
          note: "Value beach-access stay in Devbag featuring AC rooms, Wi-Fi, parking, and TV (listed starting tariffs typically from ₹3,400 / night).",
          href: "konkan-hotels-mahalaxmi-beach-resort-devbag",
          whatsappMessage: `Hi, I am interested in Mahalaxmi Beach Resort, Devbag, Devbag from ${SITE_NAME}. Please share availability and rates. Dates: ___ . Guests: ___ .`,
        },
      ],
    },

    {
      type: "guide",
      id: "compare",
      heading: "Tarkarli vs Malvan vs Devbag",
      toc: [],
      sections: [
        {
          id: "compare-table",
          title: "How the three areas differ",
          body: [
            `These places are close together, so it helps to know the difference.

| Area | Known for | Best for |
| --- | --- | --- |
| **Tarkarli** | Clear water, a long beach and the water-sports hub | Beach stays and activities |
| **Malvan** | The town with Sindhudurg fort, markets and Malvani restaurants | Food, the fort and local life |
| **Devbag** | Where the Karli river meets the sea, with quieter stretches | Quiet stays and backwater views |`,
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
          title: "Five reasons Tarkarli and Malvan draw travellers",
          body: [
            `- **Clear water.** Tarkarli is known for some of the clearest water on the Konkan coast. Compare it in [best beach hotels in Konkan](guide:konkan-best-hotels-beach).
- **Water sports.** Snorkelling, scuba diving and boat rides are available in season.
- **Sindhudurg fort.** A sea fort off the coast at Malvan, reached by boat.
- **Malvani food.** The area is the heart of Malvani cooking. See [Malvani and Konkani food](guide:konkan-guide-malvani-food).
- **Homestays.** Local family stays are common. See [Konkan homestays and agro-tourism](guide:konkan-best-hotels-homestays).`,
          ],
        },
      ],
    },

    {
      type: "guide",
      id: "water",
      heading: "Water sports and safety",
      toc: [],
      sections: [
        {
          id: "water-body",
          title: "What to know before you go out on the water",
          body: [
            `Water sports such as snorkelling, scuba diving, parasailing and jet-ski rides are popular here, usually from around October to May.

- Use licensed, well-reviewed operators, and ask what safety gear and instruction they provide.
- Always wear a life jacket on boats and during water activities.
- Activities and boat trips are limited or stopped during monsoon, so check what is running on your dates. See [is Konkan open for tourism](guide:konkan-guide-is-konkan-open-for-tourism).
- Follow staff and local advice on sea conditions, and avoid swimming alone.`,
          ],
        },
      ],
    },

    {
      type: "guide",
      id: "reach",
      heading: "How to get to Tarkarli and Malvan from Mumbai",
      toc: [],
      sections: [
        {
          id: "reach-table",
          title: "Getting there",
          body: [
            `| Option | Details |
| --- | --- |
| **By road** | About 500–530 km from Mumbai, usually 9–11 hours depending on traffic. The route runs along NH66 and then onto state roads towards the coast. |
| **By train** | Konkan Railway to a station such as Kudal, then a road transfer to Malvan or Tarkarli. Confirm the best station and transfer time with your hotel. |
| **By air** | Check current flights to Sindhudurg's Chipi airport, and also consider flying into Goa and driving. Confirm distances and schedules before booking. |
| **Last stretch** | Village roads can be narrow, so ask your hotel for directions and whether they offer pickup. |

See also [distance from Mumbai by road](guide:konkan-guide-distance-from-mumbai).`,
          ],
        },
      ],
    },

    {
      type: "guide",
      id: "near",
      heading: "Things to do near Tarkarli and Malvan",
      toc: [],
      sections: [
        {
          id: "near-table",
          title: "Nearby places and tips",
          body: [
            `| Place | Why go | Tip |
| --- | --- | --- |
| **Sindhudurg fort** | A sea fort off the coast at Malvan, reached by boat | Check boat timings and sea conditions |
| **Tarkarli beach** | Clear water and a long beach | Swim only where it feels safe |
| **Snorkelling and scuba** | Marine life in clear water | Use licensed operators; not in monsoon |
| **Devbag and the river mouth** | Where the Karli river meets the sea | Go with local guides |
| **Rock Garden, Malvan** | A rocky shoreline and viewpoint in Malvan | Visit in daylight |
| **Malvani food** | Fish thali, sol kadhi and local snacks | Ask your host or hotel where to eat |

More ideas: [things to see in Konkan](guide:konkan-guide-things-to-see) and [best places to visit in Konkan](guide:konkan-guide-best-places-to-visit).`,
          ],
        },
      ],
    },

    {
      type: "seasonBar",
      id: "when",
      heading: "Best time to visit",
      sub: "October to February is best, with calm water, good visibility and water sports running. March to May is hot but still suitable for the coast. June to September is monsoon, when the sea is rough and most water sports and boat trips stop.",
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
              label: "Hotels in Vengurla and Sindhudurg",
              guide: "konkan-hotels-vengurla-sindhudurg",
              desc: "Further south",
            },
            {
              label: "Hotels in Ganpatipule",
              guide: "konkan-hotels-ganpatipule",
              desc: "To the north",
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
              label: "Family and couple resorts",
              guide: "konkan-best-hotels-family-couples",
              desc: "Activities, privacy and quiet",
            },
          ],
        },
      ],
    },

    {
      type: "faq",
      id: "faq",
      heading: "Tarkarli and Malvan questions",
      groups: [
        {
          items: [
            {
              q: "What are the best hotels in Tarkarli?",
              a: "Tarkarli has beach resorts, homestays and budget hotels. Compare room category, distance to the beach, meals and what water activities the property can arrange. See [best hotels in Konkan](guide:best-hotels-in-konkan).",
              open: true,
            },
            {
              q: "Is Tarkarli good for water sports?",
              a: "Yes. It is known for snorkelling, scuba diving and boat rides, usually from around October to May. Use licensed operators and check what is running on your dates. See [best beach hotels](guide:konkan-best-hotels-beach).",
            },
            {
              q: "What is the difference between Tarkarli and Malvan?",
              a: "Tarkarli is the beach and water-sports area, while Malvan is the nearby town with Sindhudurg fort and many Malvani restaurants. They are only a short drive apart. See [things to see in Konkan](guide:konkan-guide-things-to-see).",
            },
            {
              q: "How far is Tarkarli from Mumbai?",
              a: "Roughly 500–530 km by road, usually 9–11 hours, so plan at least three days or break the journey. See [distance from Mumbai by road](guide:konkan-guide-distance-from-mumbai).",
            },
            {
              q: "What is the best time to visit Tarkarli?",
              a: "October to February has calm water and good visibility. Monsoon brings a rough sea, and most water sports and boat trips stop. See [best time to visit Konkan](guide:konkan-guide-best-time-to-visit).",
            },
            {
              q: "How do I get to Sindhudurg fort?",
              a: "The fort is on an island off Malvan and is reached by boat. Check timings and sea conditions with your hotel or the boat operators. See [is Konkan open for tourism](guide:konkan-guide-is-konkan-open-for-tourism).",
            },
          ],
        },
      ],
    },

    {
      type: "cta",
      heading: "Plan your Tarkarli stay",
      text: "Message the property directly on WhatsApp. Prices are in INR and there are no booking fees.",
      button: {
        label: "Browse all Konkan hotels",
        guide: "best-hotels-in-konkan",
      },
    },
  ],
};

export default guide;
