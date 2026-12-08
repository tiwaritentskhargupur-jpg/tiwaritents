/**
 * Tiwari Tents & Events — the only file a client needs to edit.
 * Business name, contact details, services, packages, gallery captions,
 * testimonials, FAQ, calls to action, and SEO all live here.
 * Pages and components read this object. Do not paste this copy into components.
 * Image paths point at files in public/images. Replace those files, or change the paths.
 */

export type NavLink = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type Service = {
  id: string;
  cardTitle: string;
  cardSummary: string;
  footerLabel: string;
  image: string;
  imageAlt: string;
  showOnHome: boolean;
  showInFooter: boolean;
  detail: {
    eyebrow: string;
    title: string;
    body: string;
    points: string[];
    enquireLabel: string;
    /** WhatsApp message. Null sends the visitor to the enquiry form instead. */
    enquireMessage: string | null;
  } | null;
};

export type GalleryItem = {
  id: string;
  title: string;
  caption: string;
  category: "tent" | "mandap" | "festive" | "corporate";
  homeCategoryLabel: string;
  pageCategoryLabel: string;
  image: string;
  imageAlt: string;
  showOnHome: boolean;
  showOnPage: boolean;
  homeColumns: 7 | 5 | 4;
  homeSize: "large" | "compact";
};

export type GalleryFilter = {
  id: "all" | GalleryItem["category"];
  label: string;
};

export type PromiseItem = {
  icon: string;
  title: string;
  body: string;
};

export type Step = {
  number: string;
  title: string;
  body: string;
};

export type Package = {
  id: string;
  name: string;
  guests: string;
  price: string;
  summary: string;
  includes: string[];
  enquireLabel: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  detail: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type FormCopy = {
  eyebrow: string;
  title: string;
  intro: string;
  requirementsLabel: string;
  requirementsPlaceholder: string;
  success: string;
};

export const business = {
  name: "Tiwari Tents & Events",
  monogram: "TT",
  tagline: "तिवारी टेंट हाउस • Since 1987",
  description: "Tiwari Tents & Events has done wedding and event decoration since 1987 in Khargupur Bazar, Gonda and nearby areas: tent, stage, flowers, lighting, catering and video.",
  owner: "Alok Tiwari",
  since: 1987,
  region: "Uttar Pradesh",
  postalCode: "271204",
  city: "Khargupur, Gonda",
  phoneDisplay: "+91 88741 67418",
  phoneTel: "+918874167418",
  email: "",
  whatsappNumber: "918874167418",
  whatsappDisplay: "+91 88741 67418",
  addressLine: "Khargupur Bazar",
  country: "India",
  countryCode: "IN",
  hours: "",
  hoursShort: "शादी बुकिंग के लिए कॉल करें",
  openingHoursSchema: "",
  priceRange: "",
  siteUrl: "https://tiwaritentskhargupur-jpg.github.io/tiwaritents",
  mapsUrl: "https://share.google/FtZjsBLD2owjzCx0R",
  mapEmbedUrl: "https://maps.google.com/maps?q=Tiwari%20Tents%20%26%20Events%2C%20Khargupur%2C%20Gonda%20271204&z=14&output=embed",
  social: [] as SocialLink[],

  seo: {
    title: "Tent House in Khargupur, Gonda | Tiwari Tents & Events",
    description:
      "तिवारी टेंट हाउस, खरगूपुर — Wedding tent, stage & flower decoration, lighting, catering and video in Khargupur, Gonda since 1987. Call 8874167418.",
    pages: {
      about: {
        title: "About Us — Tiwari Tent House, Khargupur Since 1987",
        description: "Alok Tiwari and Tiwari Tents & Events: wedding and event decoration in Khargupur Bazar, Gonda and nearby areas since 1987.",
      },
      services: {
        title: "Wedding Tent, Stage, Flower, Light & Catering — Khargupur, Gonda",
        description: "Tent house, jaimala stage, flower decoration, lighting, catering and wedding video in Khargupur, Gonda. Full arrangement or single service.",
      },
      gallery: {
        title: "Wedding Decoration Photos & Videos — Tiwari Tents, Gonda",
        description: "Real photos and videos of gates, stages, tents and lighting by Tiwari Tents & Events, Khargupur.",
      },
      contact: {
        title: "Contact Tiwari Tent House — Khargupur Bazar, Gonda | 8874167418",
        description: "Call or WhatsApp Alok Tiwari to book tent and decoration in Khargupur, Gonda 271204.",
      },
      privacy: { title: "Privacy Policy — Tiwari Tents & Events", description: "How Tiwari Tents & Events handles enquiry details." },
      terms: { title: "Terms of Service — Tiwari Tents & Events", description: "Booking terms for Tiwari Tents & Events." },
    },
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavLink[],

  cta: {
    getQuote: "बुकिंग करें",
    getQuoteShort: "बुकिंग",
    planEvent: "WhatsApp पर पूछें",
    exploreWork: "हमारा काम देखें",
    enquireWhatsapp: "Enquire on WhatsApp",
    callNow: "अभी कॉल करें",
    aboutUs: "About Us",
    enquireCustom: "Enquire For Custom Requirements",
    submitEnquiry: "Submit Event Enquiry",
    whatsappBar: "WhatsApp करें",
    whatsappUs: "WhatsApp Us",
    sendEnquiry: "Send Enquiry",
    enquireSetup: "Enquire For This Setup",
    viewGoogle: "Google पर देखें",
    skipToContent: "Skip to content",
    callAria: "Direct phone call",
    whatsappAria: "Chat on WhatsApp",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    closeLightbox: "Close gallery preview",
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    quickContact: "Quick contact actions",
  },

  whatsappMessages: {
    plan: "नमस्ते तिवारी टेंट हाउस, Hello, I would like to enquire about event decoration and tent arrangements for my upcoming celebration.",
    quote:
      "नमस्ते तिवारी टेंट हाउस, I would like to discuss an event setup and request a quote.",
    floating:
      "नमस्ते तिवारी टेंट हाउस, Hello, I would like to enquire about event decoration and tent arrangements.",
    lightbox:
      "नमस्ते तिवारी टेंट हाउस, Hello, I saw the {title} setup in your gallery and would like to enquire about it.",
    package:
      "नमस्ते तिवारी टेंट हाउस, Hello, I would like a quote for the {package} package.",
    about:
      "नमस्ते तिवारी टेंट हाउस, Hello, I would like to discuss an event.",
    enquiry:
      "{intro}\n\nName: {name}\nPhone: {phone}\nEvent: {eventType}\nDate: {date}\nVenue: {location}\nNotes: {requirements}",
    notesEmpty: "Not specified",
  },

  hero: {
    eyebrow: "1987 से आपकी सेवा में • खरगूपुर, गोंडा",
    title: "शादी का टेंट और सजावट — तिवारी टेंट हाउस, खरगूपुर",
    subtitle: "Wedding tent, stage, flower decoration, lighting, catering and video in Khargupur Bazar, Gonda and nearby areas. पूरा इंतज़ाम या कोई एक सेवा — जैसी आपकी ज़रूरत।",
    image: "/images/entrance-gate.jpg",
    imageAlt: "Lit wedding entrance gate with Tiwari Tent House signboard in Khargupur",
  },

  philosophy: {
    eyebrow: "हमारे बारे में",
    title: "खरगूपुर बाज़ार का टेंट हाउस",
    paragraphs: [
      "1987 से तिवारी टेंट हाउस खरगूपुर बाज़ार, गोंडा और आस-पास के इलाकों में शादी और हर तरह के कार्यक्रम की सजावट कर रहा है।",
      "Since 1987 we have done wedding and event decoration: stage, flowers, lights, catering and video. Book the complete arrangement or only the service you need.",
    ],
    highlights: [
      { title: "1987", text: "से सेवा में" },
      { title: "All-in-one", text: "पूरा इंतज़ाम" },
    ],
    image: "/images/reception-stage.jpg",
    imageAlt: "Reception stage and guest seating set up by Tiwari Tent House",
    captionTitle: "Alok Tiwari",
    captionBody: "Owner, Tiwari Tents & Events",
  },

  servicesIntro: {
    eyebrow: "हमारी सेवाएँ",
    title: "शादी का पूरा इंतज़ाम, एक ही जगह",
    intro: "Complete event arrangements or individual services, according to your requirement.",
  },

  serviceExtras: {
    text: "बारात, तिलक, हल्दी, रिसेप्शन, जन्मदिन, धार्मिक कार्यक्रम — सबके लिए इंतज़ाम",
  },

  services: [
    {
      id: "tents",
      cardTitle: "टेंट और गेट सजावट",
      cardSummary: "Wedding tent, welcome gate, draped passage, carpet and seating.",
      footerLabel: "टेंट और गेट सजावट",
      image: "/images/gate-day.jpg",
      imageAlt: "Decorated wedding welcome gate and carpet",
      showOnHome: true,
      showInFooter: true,
      detail: {
        eyebrow: "Tent House",
        title: "Wedding Tent & Gate Decoration in Khargupur",
        body: "शादी का पंडाल, स्वागत द्वार, गलियारा, कालीन और बैठने का इंतज़ाम।",
        points: ['Welcome gate and draped passage', 'Chairs, sofas and carpet', 'Tent for lawn, field or home'],
        enquireLabel: "WhatsApp पर पूछें",
        enquireMessage: "नमस्ते तिवारी टेंट हाउस, मुझे टेंट और गेट सजावट के बारे में जानकारी चाहिए।",
      },
    },
    {
      id: "mandap",
      cardTitle: "स्टेज सजावट",
      cardSummary: "Jaimala and reception stage with backdrop and couple sofa.",
      footerLabel: "स्टेज सजावट",
      image: "/images/floral-stage.jpg",
      imageAlt: "Floral wedding stage with red sofa",
      showOnHome: true,
      showInFooter: true,
      detail: {
        eyebrow: "Stage",
        title: "Jaimala & Reception Stage Decoration",
        body: "जयमाल और रिसेप्शन का स्टेज, आपकी पसंद के रंग और डिज़ाइन में।",
        points: ['Jaimala and reception stage', 'Couple sofa and backdrop'],
        enquireLabel: "WhatsApp पर पूछें",
        enquireMessage: "नमस्ते तिवारी टेंट हाउस, मुझे स्टेज सजावट के बारे में जानकारी चाहिए।",
      },
    },
    {
      id: "floral",
      cardTitle: "फूल सजावट",
      cardSummary: "Flower decoration for stage, gate, haldi and home functions.",
      footerLabel: "फूल सजावट",
      image: "/images/haldi.jpg",
      imageAlt: "Yellow flower backdrop for a haldi ceremony",
      showOnHome: true,
      showInFooter: true,
      detail: {
        eyebrow: "Flowers",
        title: "Flower Decoration",
        body: "हल्दी, स्टेज, गेट और घर के कार्यक्रम के लिए फूलों की सजावट।",
        points: ['Haldi and mehendi backdrops', 'Stage and gate flowers'],
        enquireLabel: "WhatsApp पर पूछें",
        enquireMessage: "नमस्ते तिवारी टेंट हाउस, मुझे फूल सजावट के बारे में जानकारी चाहिए।",
      },
    },
    {
      id: "lighting",
      cardTitle: "लाइटिंग",
      cardSummary: "Gate, passage and venue lights, chandeliers and LED decoration.",
      footerLabel: "लाइटिंग",
      image: "/images/light-corridor.jpg",
      imageAlt: "Colourful lit wedding passage with chandeliers",
      showOnHome: true,
      showInFooter: true,
      detail: {
        eyebrow: "Lights",
        title: "Wedding Lighting in Gonda",
        body: "गेट, गलियारे और पूरे पंडाल की लाइटिंग, झूमर और LED सजावट।",
        points: ['Chandeliers and LED designs', 'Venue and entrance lighting'],
        enquireLabel: "WhatsApp पर पूछें",
        enquireMessage: "नमस्ते तिवारी टेंट हाउस, मुझे लाइटिंग के बारे में जानकारी चाहिए।",
      },
    },
    {
      id: "catering",
      cardTitle: "कैटरिंग",
      cardSummary: "Food counters and catering for your guests.",
      footerLabel: "कैटरिंग",
      image: "/images/catering.jpg",
      imageAlt: "Catering counters arranged inside a wedding tent",
      showOnHome: true,
      showInFooter: true,
      detail: {
        eyebrow: "Catering",
        title: "Wedding Catering",
        body: "मेहमानों के लिए खाने के काउंटर और कैटरिंग का इंतज़ाम।",
        points: ['Catering for your guests'],
        enquireLabel: "WhatsApp पर पूछें",
        enquireMessage: "नमस्ते तिवारी टेंट हाउस, मुझे कैटरिंग के बारे में जानकारी चाहिए।",
      },
    },
    {
      id: "video",
      cardTitle: "वीडियो",
      cardSummary: "Video coverage of your wedding and functions.",
      footerLabel: "वीडियो",
      image: "/images/stage-night.jpg",
      imageAlt: "Lit wedding stage ready for filming",
      showOnHome: true,
      showInFooter: true,
      detail: {
        eyebrow: "Video",
        title: "Wedding Video",
        body: "आपकी शादी और कार्यक्रम की वीडियो रिकॉर्डिंग।",
        points: ['Wedding and function video'],
        enquireLabel: "WhatsApp पर पूछें",
        enquireMessage: "नमस्ते तिवारी टेंट हाउस, मुझे वीडियो के बारे में जानकारी चाहिए।",
      },
    },
  ] satisfies Service[],

  gallery: {
    homeEyebrow: "हमारा काम",
    homeTitle: "हमारी सजावट की तस्वीरें",
    pageEyebrow: "Photos & Videos",
    pageTitle: "शादी सजावट गैलरी",
    pageIntro: "Gates, stages, tents and lighting from our own events.",
    homeNote: "किसी भी तस्वीर पर टैप करें और वैसी ही सजावट के लिए WhatsApp करें।",
    pageNote: "Tap a photo to enquire about that setup on WhatsApp.",
    empty: "No setups in this category yet.",
    homeFilters: [
      { id: "all", label: "सभी" },
      { id: "tent", label: "टेंट और गेट" },
      { id: "mandap", label: "स्टेज" },
      { id: "festive", label: "हल्दी" },
    ] satisfies GalleryFilter[],
    pageFilters: [
      { id: "all", label: "सभी" },
      { id: "tent", label: "टेंट और गेट" },
      { id: "mandap", label: "स्टेज" },
      { id: "festive", label: "हल्दी" },
      { id: "corporate", label: "कैटरिंग" },
    ] satisfies GalleryFilter[],
    items: [
      { id: "g1", title: "स्वागत द्वार", caption: "Lit wedding entrance gate by Tiwari Tent House", category: "tent", homeCategoryLabel: "गेट", pageCategoryLabel: "गेट", image: "/images/night-entry.jpg", imageAlt: "Lit wedding entrance gate by Tiwari Tent House", showOnHome: true, showOnPage: true, homeColumns: 4, homeSize: "compact" },
      { id: "g2", title: "जयमाल स्टेज", caption: "Night wedding stage with flower-lined walkway", category: "mandap", homeCategoryLabel: "स्टेज", pageCategoryLabel: "स्टेज", image: "/images/hero.jpg", imageAlt: "Night wedding stage with flower-lined walkway", showOnHome: true, showOnPage: true, homeColumns: 4, homeSize: "compact" },
      { id: "g3", title: "रोशनी वाला गलियारा", caption: "Draped passage with coloured lights", category: "tent", homeCategoryLabel: "गलियारा", pageCategoryLabel: "गलियारा", image: "/images/light-corridor.jpg", imageAlt: "Draped passage with coloured lights", showOnHome: true, showOnPage: true, homeColumns: 4, homeSize: "compact" },
      { id: "g4", title: "हल्दी सजावट", caption: "Yellow haldi backdrop with flowers", category: "festive", homeCategoryLabel: "हल्दी", pageCategoryLabel: "हल्दी", image: "/images/haldi.jpg", imageAlt: "Yellow haldi backdrop with flowers", showOnHome: true, showOnPage: true, homeColumns: 4, homeSize: "compact" },
      { id: "g5", title: "फूलों वाला स्टेज", caption: "Floral arch stage with red sofa", category: "mandap", homeCategoryLabel: "स्टेज", pageCategoryLabel: "स्टेज", image: "/images/floral-stage.jpg", imageAlt: "Floral arch stage with red sofa", showOnHome: true, showOnPage: true, homeColumns: 4, homeSize: "compact" },
      { id: "g6", title: "शाही गेट", caption: "Large decorated wedding gate in daylight", category: "tent", homeCategoryLabel: "गेट", pageCategoryLabel: "गेट", image: "/images/royal-gate.jpg", imageAlt: "Large decorated wedding gate in daylight", showOnHome: true, showOnPage: true, homeColumns: 4, homeSize: "compact" },
      { id: "g7", title: "लाल थीम गेट", caption: "Red and gold wedding gate with chandeliers", category: "tent", homeCategoryLabel: "गेट", pageCategoryLabel: "गेट", image: "/images/red-gate.jpg", imageAlt: "Red and gold wedding gate with chandeliers", showOnHome: false, showOnPage: true, homeColumns: 4, homeSize: "compact" },
      { id: "g8", title: "पंखा डिज़ाइन गेट", caption: "Fan-shaped welcome gate at night", category: "tent", homeCategoryLabel: "गेट", pageCategoryLabel: "गेट", image: "/images/gate-night.jpg", imageAlt: "Fan-shaped welcome gate at night", showOnHome: false, showOnPage: true, homeColumns: 4, homeSize: "compact" },
      { id: "g9", title: "बैठक और लाउंज", caption: "Sofa lounge inside a wedding tent", category: "tent", homeCategoryLabel: "पंडाल", pageCategoryLabel: "पंडाल", image: "/images/lounge.jpg", imageAlt: "Sofa lounge inside a wedding tent", showOnHome: false, showOnPage: true, homeColumns: 4, homeSize: "compact" },
      { id: "g10", title: "मेहमानों की कुर्सियाँ", caption: "Rows of green chairs under string lights", category: "tent", homeCategoryLabel: "पंडाल", pageCategoryLabel: "पंडाल", image: "/images/seating.jpg", imageAlt: "Rows of green chairs under string lights", showOnHome: false, showOnPage: true, homeColumns: 4, homeSize: "compact" },
      { id: "g11", title: "कपड़े का गलियारा", caption: "Blue and white draped passage", category: "tent", homeCategoryLabel: "पंडाल", pageCategoryLabel: "पंडाल", image: "/images/draped-passage.jpg", imageAlt: "Blue and white draped passage", showOnHome: false, showOnPage: true, homeColumns: 4, homeSize: "compact" },
      { id: "g12", title: "झूमर सीलिंग", caption: "Chandelier ceiling decoration", category: "tent", homeCategoryLabel: "लाइटिंग", pageCategoryLabel: "लाइटिंग", image: "/images/chandelier.jpg", imageAlt: "Chandelier ceiling decoration", showOnHome: false, showOnPage: true, homeColumns: 4, homeSize: "compact" },
      { id: "g13", title: "खाने के काउंटर", caption: "Decorated catering counters", category: "corporate", homeCategoryLabel: "कैटरिंग", pageCategoryLabel: "कैटरिंग", image: "/images/catering.jpg", imageAlt: "Decorated catering counters", showOnHome: false, showOnPage: true, homeColumns: 4, homeSize: "compact" },
    ] satisfies GalleryItem[],
  },

  videos: {
    eyebrow: "वीडियो",
    title: "हमारा काम वीडियो में देखें",
    items: [
      { src: "/videos/stage.mp4", poster: "/videos/stage.jpg", title: "जयमाल स्टेज" },
      { src: "/videos/floral.mp4", poster: "/videos/floral.jpg", title: "फूल सजावट" },
      { src: "/videos/entrance.mp4", poster: "/videos/entrance.jpg", title: "स्वागत गलियारा" },
    ],
  },

  promises: {
    eyebrow: "हमें क्यों चुनें",
    title: "तिवारी टेंट हाउस ही क्यों",
    intro: "Khargupur Bazar, since 1987.",
    items: [
      { icon: "workspace_premium", title: "1987 से अनुभव", body: "Decorating weddings and events in Khargupur and nearby areas since 1987." },
      { icon: "auto_awesome", title: "एक ही जगह सब कुछ", body: "टेंट, स्टेज, फूल, लाइट, कैटरिंग और वीडियो — अलग-अलग जगह भागने की ज़रूरत नहीं।" },
      { icon: "support_agent", title: "सीधे मालिक से बात", body: "Call or WhatsApp Alok Tiwari directly to discuss your function." },
    ] satisfies PromiseItem[],
  },

  steps: {
    eyebrow: "बुकिंग कैसे करें",
    title: "तीन आसान कदम",
    intro: "Booking is a phone call away.",
    items: [
      { number: "01", title: "कॉल या WhatsApp करें", body: "अपनी तारीख़, गाँव या जगह और मेहमानों की संख्या बताएं।" },
      { number: "02", title: "डिज़ाइन और रेट तय करें", body: "फोटो देखकर सजावट चुनें और रेट पर बात करें।" },
      { number: "03", title: "बाकी काम हमारा", body: "तय दिन पर हमारी टीम पूरा इंतज़ाम करती है।" },
    ] satisfies Step[],
  },

  finalCta: {
    eyebrow: "बुकिंग",
    title: "अपने कार्यक्रम की बुकिंग करें",
    body: "अपनी तारीख़ और जगह बताएं, आज ही बात करें।",
    image: "/images/hero.jpg",
    imageAlt: "Wedding stage decorated at night",
  },

  contactShared: {
    addressLabel: "Business Address",
    phoneLabel: "Direct Phone",
    phoneLabelAlt: "Phone Number",
    whatsappLabel: "WhatsApp Enquiries",
    whatsappLabelAlt: "WhatsApp Line",
    emailLabel: "Email",
    hoursLabel: "Business Hours",
    hoursLabelAlt: "Working Hours",
  },

  homeContact: {
    eyebrow: "Connect With Us",
    title: "Contact & Location Details",
    intro:
      "खरगूपुर बाज़ार में मिलें, कॉल करें या नीचे फ़ॉर्म भरें।",
    panelTitle: "Direct Contact",
    mapHeading: "Location Map",
  },

  contactPage: {
    eyebrow: "Direct Enquiries & Location",
    title: "Plan Your Event with Us",
    intro:
      "तारीख़ तय हो या न हो, हमें बताएं — Call or WhatsApp us.",
    panelTitle: "Our Location",
    mapHeading: "Interactive Map",
  },

  formFields: {
    nameLabel: "Your Name *",
    namePlaceholder: "आपका नाम",
    phoneLabel: "Phone Number (WhatsApp) *",
    phonePlaceholder: "10 अंकों का मोबाइल नंबर",
    eventTypeLabel: "Event Type *",
    eventTypePlaceholder: "Select Event Type",
    dateLabel: "Event Date *",
    locationLabel: "Event Location / Venue Address *",
    locationPlaceholder: "गाँव / मोहल्ला / लॉन का नाम",
    eventTypes: [
      "शादी / बारात",
      "तिलक / सगाई",
      "हल्दी / मेहंदी",
      "रिसेप्शन",
      "जन्मदिन / पारिवारिक कार्यक्रम",
      "धार्मिक या अन्य कार्यक्रम",
    ],
  },

  forms: {
    home: {
      eyebrow: "Quick Quote",
      title: "Share Your Event Requirements",
      intro:
        "Complete the form below. We will reply with a personal quote by WhatsApp or phone. Nothing is sent to a server — you will also get a WhatsApp message ready to send.",
      requirementsLabel: "Specific Requirements / Themes / Expected Guests",
      requirementsPlaceholder:
        "Tell us about your estimated guest count, tent size, floral theme, or mandap style.",
      success:
        "Thank you. Your enquiry is ready. Continue in WhatsApp, or wait for a call if you prefer to reach us that way.",
    },
    contact: {
      eyebrow: "Quick Quote Form",
      title: "Request a Tailored Event Quote",
      intro:
        "Share the celebration details you already know. A coordinator will follow up with layout ideas and a quote.",
      requirementsLabel: "Specific Requirements & Guest Count",
      requirementsPlaceholder:
        "Mention guest capacity, tent size, floral themes, or mandap styles.",
      success:
        "Thank you. Your quotation request is ready to send on WhatsApp. Our coordinator will connect with you there or by phone.",
    },
  } satisfies Record<"home" | "contact", FormCopy>,

  aboutPage: {
    eyebrow: "Since 1987",
    title: "तिवारी टेंट हाउस के बारे में",
    intro: "Wedding and event decoration in Khargupur Bazar, Gonda and nearby areas.",
    storyEyebrow: "हमारी कहानी",
    storyTitle: "1987 से हर खुशी में साथ",
    paragraphs: [
      "तिवारी टेंट हाउस खरगूपुर बाज़ार में 1987 से काम कर रहा है। शादी हो या कोई पारिवारिक कार्यक्रम, हम सजावट का पूरा इंतज़ाम करते हैं।",
      "Owned by Alok Tiwari, we offer tent, stage, flower and light decoration, catering and video, as a complete package or as individual services.",
    ],
    highlights: [
      { title: "1987", text: "से सेवा में" },
      { title: "Complete", text: "या अलग-अलग सेवा" },
    ],
    image: "/images/gate-night.jpg",
    imageAlt: "Tiwari Tent House welcome gate at night",
    pillarsEyebrow: "एक नज़र में",
    pillarsTitle: "हमारे बारे में मुख्य बातें",
    pillarsIntro: "Tiwari Tents & Events, Khargupur.",
    pillars: [
      { icon: "verified_user", title: "1987 से", body: "खरगूपुर बाज़ार, गोंडा और आस-पास के इलाकों में सेवा।" },
      { icon: "palette", title: "छह सेवाएँ", body: "टेंट, स्टेज, फूल, लाइट, कैटरिंग और वीडियो।" },
      { icon: "timer", title: "जैसी ज़रूरत", body: "पूरा इंतज़ाम या कोई एक सेवा।" },
    ] satisfies PromiseItem[],
    ctaTitle: "अपने कार्यक्रम की बात करें",
    ctaBody: "Call Alok Tiwari on 88741 67418.",
  },

  servicesPage: {
    eyebrow: "Khargupur • Gonda",
    title: "टेंट, सजावट, कैटरिंग और वीडियो",
    intro: "Take the complete arrangement or only what you need.",
  },

  packagesSection: {
    eyebrow: "Sample Packages",
    title: "Ways to Begin",
    intro:
      "These are starting shapes, not a price list. Guest counts are guides. Replace the names, inclusions, and prices with your real offerings.",
    items: [] as Package[],
  },

  testimonialsSection: {
    eyebrow: "Kind Words",
    title: "What Hosts Tell Us",
    intro:
      "Sample testimonials for the layout. Replace them with permissioned words from your own clients.",
    items: [] as Testimonial[],
  },

  faqSection: {
    eyebrow: "आम सवाल",
    title: "बुकिंग से पहले",
    intro: "Common questions from families.",
    items: [
      { question: "बुकिंग कैसे करें?", answer: "8874167418 पर कॉल या WhatsApp करें और अपनी तारीख़ व जगह बताएं।" },
      { question: "क्या सिर्फ़ एक सेवा ले सकते हैं?", answer: "हाँ। पूरा इंतज़ाम या सिर्फ़ टेंट, स्टेज, फूल, लाइट, कैटरिंग या वीडियो — जो चाहें।" },
      { question: "Which areas do you serve?", answer: "Khargupur Bazar, Gonda and nearby areas." },
      { question: "रेट क्या है?", answer: "रेट आपकी तारीख़, मेहमानों की संख्या और सजावट पर निर्भर है। कॉल पर पूछें।" },
    ] satisfies FaqItem[],
  },

  footer: {
    blurb:
      "1987 से खरगूपुर, गोंडा में शादी का टेंट, सजावट, कैटरिंग और वीडियो।",
    servicesHeading: "Services",
    linksHeading: "Quick Links",
    officeHeading: "पता",
    phonePrefix: "Phone:",
    whatsappPrefix: "WhatsApp:",
    emailPrefix: "Email:",
    copyright:
      "© 2026 Tiwari Tents & Events, Khargupur. All rights reserved.",
    links: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/about" },
      { label: "Portfolio Gallery", href: "/gallery" },
      { label: "Get a Quote", href: "/contact#enquiry-form" },
      { label: "Contact Details", href: "/contact" },
    ] satisfies NavLink[],
    legal: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Location Map", href: "/contact#location-map" },
    ] satisfies NavLink[],
  },

  privacy: {
    eyebrow: "Your Enquiry",
    title: "Privacy Policy",
    updated: "December 2026",
    sections: [
      { heading: "What you share", body: "The enquiry form asks for your name, phone number, event type, date, venue and an optional note. Submitting it opens WhatsApp with that text. This website does not store the form." },
      { heading: "How we use it", body: "Messages you send us are used only to discuss and arrange your booking." },
      { heading: "Contact", body: "To ask us to delete your messages, call or WhatsApp 88741 67418." },
    ],
  },

  terms: {
    eyebrow: "Bookings",
    title: "Terms of Service",
    updated: "December 2026",
    sections: [
      { heading: "Enquiries", body: "Sending an enquiry does not reserve a date." },
      { heading: "Bookings", body: "Price, services, advance and date are agreed directly with Tiwari Tents & Events before a booking is confirmed." },
      { heading: "Photos", body: "Designs shown are examples of our work. Final decoration depends on what is agreed for your event." },
    ],
  },

  notFound: {
    title: "This page is not on the site",
    body: "The link may be old. Go back to the homepage, or send an enquiry and we will help you plan the setup.",
    home: "Back to home",
    contact: "Contact us",
  },
};

export type Business = typeof business;
