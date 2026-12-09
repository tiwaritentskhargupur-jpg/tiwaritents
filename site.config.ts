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
  tagline: "Wedding & Event Decorators • Since 1987",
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
  hoursShort: "Call us to book your wedding",
  openingHoursSchema: "",
  priceRange: "",
  siteUrl: "https://tiwaritentskhargupur-jpg.github.io/tiwaritents",
  mapsUrl: "https://share.google/FtZjsBLD2owjzCx0R",
  mapEmbedUrl: "https://maps.google.com/maps?q=Tiwari%20Tents%20%26%20Events%2C%20Khargupur%2C%20Gonda%20271204&z=14&output=embed",
  social: [] as SocialLink[],

  seo: {
    title: "Tent House in Khargupur, Gonda | Tiwari Tents & Events",
    description:
      "Wedding tent, stage and flower decoration, lighting, catering and video in Khargupur, Gonda since 1987. Call Tiwari Tents on 8874167418.",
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
    getQuote: "Book Now",
    getQuoteShort: "Book Now",
    planEvent: "Ask on WhatsApp",
    exploreWork: "See Our Work",
    enquireWhatsapp: "Enquire on WhatsApp",
    callNow: "Call Now",
    aboutUs: "About Us",
    enquireCustom: "Enquire For Custom Requirements",
    submitEnquiry: "Submit Event Enquiry",
    whatsappBar: "WhatsApp Us",
    whatsappUs: "WhatsApp Us",
    sendEnquiry: "Send Enquiry",
    enquireSetup: "Enquire For This Setup",
    viewGoogle: "View on Google",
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
    plan: "Hello Tiwari Tents, I would like to enquire about event decoration and tent arrangements for my upcoming celebration.",
    quote:
      "Hello Tiwari Tents, I would like to discuss an event setup and request a quote.",
    floating:
      "Hello Tiwari Tents, I would like to enquire about event decoration and tent arrangements.",
    lightbox:
      "Hello Tiwari Tents, I saw the {title} setup in your gallery and would like to enquire about it.",
    package:
      "Hello Tiwari Tents, I would like a quote for the {package} package.",
    about:
      "Hello Tiwari Tents, I would like to discuss an event.",
    enquiry:
      "{intro}\n\nName: {name}\nPhone: {phone}\nEvent: {eventType}\nDate: {date}\nVenue: {location}\nNotes: {requirements}",
    notesEmpty: "Not specified",
  },

  hero: {
    eyebrow: "Serving Khargupur & Gonda since 1987",
    title: "Wedding Tent & Decoration in Khargupur, Gonda",
    subtitle: "Tent, stage, flowers, lights, catering and video for your big day. Take the full arrangement or only what you need.",
    image: "/images/entrance-gate.jpg",
    imageAlt: "Lit wedding entrance gate with Tiwari Tent House signboard in Khargupur",
  },

  philosophy: {
    eyebrow: "About Us",
    title: "Your Local Tent House in Khargupur Bazar",
    paragraphs: [
      "We have been decorating weddings and family functions in Khargupur Bazar, Gonda and nearby areas since 1987.",
      "Stage, flowers, lights, catering and video: book the complete arrangement or just one service.",
    ],
    highlights: [
      { title: "1987", text: "Year we started" },
      { title: "All-in-one", text: "Everything in one place" },
    ],
    image: "/images/reception-stage.jpg",
    imageAlt: "Reception stage and guest seating set up by Tiwari Tent House",
    captionTitle: "Alok Tiwari",
    captionBody: "Owner, Tiwari Tents & Events",
  },

  servicesIntro: {
    eyebrow: "Our Services",
    title: "Everything for Your Wedding in One Place",
    intro: "Book everything together, or only the services you need.",
  },

  serviceExtras: {
    text: "Baraat, Tilak, Haldi, reception, birthdays and religious functions: we do them all",
  },

  services: [
    {
      id: "tents",
      cardTitle: "Tent & Gate Decoration",
      cardSummary: "Wedding tent, welcome gate, draped passage, carpet and seating.",
      footerLabel: "Tent & Gate Decoration",
      image: "/images/gate-day.jpg",
      imageAlt: "Decorated wedding welcome gate and carpet",
      showOnHome: true,
      showInFooter: true,
      detail: {
        eyebrow: "Tent House",
        title: "Wedding Tent & Gate Decoration in Khargupur",
        body: "Wedding tent, welcome gate, walkway, carpet and seating for your guests.",
        points: ['Welcome gate and draped passage', 'Chairs, sofas and carpet', 'Tent for lawn, field or home'],
        enquireLabel: "Ask on WhatsApp",
        enquireMessage: "Hello Tiwari Tents, I want to know about tent and gate decoration.",
      },
    },
    {
      id: "mandap",
      cardTitle: "Stage Decoration",
      cardSummary: "Jaimala and reception stage with backdrop and couple sofa.",
      footerLabel: "Stage Decoration",
      image: "/images/floral-stage.jpg",
      imageAlt: "Floral wedding stage with red sofa",
      showOnHome: true,
      showInFooter: true,
      detail: {
        eyebrow: "Stage",
        title: "Jaimala & Reception Stage Decoration",
        body: "Jaimala and reception stage in the colours and design you like.",
        points: ['Jaimala and reception stage', 'Couple sofa and backdrop'],
        enquireLabel: "Ask on WhatsApp",
        enquireMessage: "Hello Tiwari Tents, I want to know about stage decoration.",
      },
    },
    {
      id: "floral",
      cardTitle: "Flower Decoration",
      cardSummary: "Flower decoration for stage, gate, haldi and home functions.",
      footerLabel: "Flower Decoration",
      image: "/images/haldi.jpg",
      imageAlt: "Yellow flower backdrop for a haldi ceremony",
      showOnHome: true,
      showInFooter: true,
      detail: {
        eyebrow: "Flowers",
        title: "Flower Decoration",
        body: "Fresh-looking flower decoration for Haldi, stage, gate and home functions.",
        points: ['Haldi and mehendi backdrops', 'Stage and gate flowers'],
        enquireLabel: "Ask on WhatsApp",
        enquireMessage: "Hello Tiwari Tents, I want to know about flower decoration.",
      },
    },
    {
      id: "lighting",
      cardTitle: "Lighting",
      cardSummary: "Gate, passage and venue lights, chandeliers and LED decoration.",
      footerLabel: "Lighting",
      image: "/images/light-corridor.jpg",
      imageAlt: "Colourful lit wedding passage with chandeliers",
      showOnHome: true,
      showInFooter: true,
      detail: {
        eyebrow: "Lights",
        title: "Wedding Lighting in Gonda",
        body: "Chandeliers and LED lights for the gate, walkway and full venue.",
        points: ['Chandeliers and LED designs', 'Venue and entrance lighting'],
        enquireLabel: "Ask on WhatsApp",
        enquireMessage: "Hello Tiwari Tents, I want to know about lighting.",
      },
    },
    {
      id: "catering",
      cardTitle: "Catering",
      cardSummary: "Food counters and catering for your guests.",
      footerLabel: "Catering",
      image: "/images/catering.jpg",
      imageAlt: "Catering counters arranged inside a wedding tent",
      showOnHome: true,
      showInFooter: true,
      detail: {
        eyebrow: "Catering",
        title: "Wedding Catering",
        body: "Food counters and catering for your guests.",
        points: ['Catering for your guests'],
        enquireLabel: "Ask on WhatsApp",
        enquireMessage: "Hello Tiwari Tents, I want to know about catering.",
      },
    },
    {
      id: "video",
      cardTitle: "Video",
      cardSummary: "Video coverage of your wedding and functions.",
      footerLabel: "Video",
      image: "/images/stage-night.jpg",
      imageAlt: "Lit wedding stage ready for filming",
      showOnHome: true,
      showInFooter: true,
      detail: {
        eyebrow: "Video",
        title: "Wedding Video",
        body: "Video recording of your wedding and functions.",
        points: ['Wedding and function video'],
        enquireLabel: "Ask on WhatsApp",
        enquireMessage: "Hello Tiwari Tents, I want to know about video.",
      },
    },
  ] satisfies Service[],

  gallery: {
    homeEyebrow: "Our Work",
    homeTitle: "Photos of Our Decoration",
    pageEyebrow: "Photos & Videos",
    pageTitle: "Wedding Decoration Gallery",
    pageIntro: "Gates, stages, tents and lighting from our own events.",
    homeNote: "Tap any photo to ask for the same decoration on WhatsApp.",
    pageNote: "Tap a photo to enquire about that setup on WhatsApp.",
    empty: "No setups in this category yet.",
    homeFilters: [
      { id: "all", label: "All" },
      { id: "tent", label: "Tents & Gates" },
      { id: "mandap", label: "Stage" },
      { id: "festive", label: "Haldi" },
    ] satisfies GalleryFilter[],
    pageFilters: [
      { id: "all", label: "All" },
      { id: "tent", label: "Tents & Gates" },
      { id: "mandap", label: "Stage" },
      { id: "festive", label: "Haldi" },
      { id: "corporate", label: "Catering" },
    ] satisfies GalleryFilter[],
    items: [
      { id: "g1", title: "Welcome Gate", caption: "Lit wedding entrance gate by Tiwari Tent House", category: "tent", homeCategoryLabel: "Gate", pageCategoryLabel: "Gate", image: "/images/night-entry.jpg", imageAlt: "Lit wedding entrance gate by Tiwari Tent House", showOnHome: true, showOnPage: true, homeColumns: 4, homeSize: "compact" },
      { id: "g2", title: "Jaimala Stage", caption: "Night wedding stage with flower-lined walkway", category: "mandap", homeCategoryLabel: "Stage", pageCategoryLabel: "Stage", image: "/images/hero.jpg", imageAlt: "Night wedding stage with flower-lined walkway", showOnHome: true, showOnPage: true, homeColumns: 4, homeSize: "compact" },
      { id: "g3", title: "Lit Walkway", caption: "Draped passage with coloured lights", category: "tent", homeCategoryLabel: "Walkway", pageCategoryLabel: "Walkway", image: "/images/light-corridor.jpg", imageAlt: "Draped passage with coloured lights", showOnHome: true, showOnPage: true, homeColumns: 4, homeSize: "compact" },
      { id: "g4", title: "Haldi Decoration", caption: "Yellow haldi backdrop with flowers", category: "festive", homeCategoryLabel: "Haldi", pageCategoryLabel: "Haldi", image: "/images/haldi.jpg", imageAlt: "Yellow haldi backdrop with flowers", showOnHome: true, showOnPage: true, homeColumns: 4, homeSize: "compact" },
      { id: "g5", title: "Flower Stage", caption: "Floral arch stage with red sofa", category: "mandap", homeCategoryLabel: "Stage", pageCategoryLabel: "Stage", image: "/images/floral-stage.jpg", imageAlt: "Floral arch stage with red sofa", showOnHome: true, showOnPage: true, homeColumns: 4, homeSize: "compact" },
      { id: "g6", title: "Royal Gate", caption: "Large decorated wedding gate in daylight", category: "tent", homeCategoryLabel: "Gate", pageCategoryLabel: "Gate", image: "/images/royal-gate.jpg", imageAlt: "Large decorated wedding gate in daylight", showOnHome: true, showOnPage: true, homeColumns: 4, homeSize: "compact" },
      { id: "g7", title: "Red Theme Gate", caption: "Red and gold wedding gate with chandeliers", category: "tent", homeCategoryLabel: "Gate", pageCategoryLabel: "Gate", image: "/images/red-gate.jpg", imageAlt: "Red and gold wedding gate with chandeliers", showOnHome: false, showOnPage: true, homeColumns: 4, homeSize: "compact" },
      { id: "g8", title: "Fan Design Gate", caption: "Fan-shaped welcome gate at night", category: "tent", homeCategoryLabel: "Gate", pageCategoryLabel: "Gate", image: "/images/gate-night.jpg", imageAlt: "Fan-shaped welcome gate at night", showOnHome: false, showOnPage: true, homeColumns: 4, homeSize: "compact" },
      { id: "g9", title: "Sofa Lounge", caption: "Sofa lounge inside a wedding tent", category: "tent", homeCategoryLabel: "Tent", pageCategoryLabel: "Tent", image: "/images/lounge.jpg", imageAlt: "Sofa lounge inside a wedding tent", showOnHome: false, showOnPage: true, homeColumns: 4, homeSize: "compact" },
      { id: "g10", title: "Guest Seating", caption: "Rows of green chairs under string lights", category: "tent", homeCategoryLabel: "Tent", pageCategoryLabel: "Tent", image: "/images/seating.jpg", imageAlt: "Rows of green chairs under string lights", showOnHome: false, showOnPage: true, homeColumns: 4, homeSize: "compact" },
      { id: "g11", title: "Draped Walkway", caption: "Blue and white draped passage", category: "tent", homeCategoryLabel: "Tent", pageCategoryLabel: "Tent", image: "/images/draped-passage.jpg", imageAlt: "Blue and white draped passage", showOnHome: false, showOnPage: true, homeColumns: 4, homeSize: "compact" },
      { id: "g12", title: "Chandelier Ceiling", caption: "Chandelier ceiling decoration", category: "tent", homeCategoryLabel: "Lighting", pageCategoryLabel: "Lighting", image: "/images/chandelier.jpg", imageAlt: "Chandelier ceiling decoration", showOnHome: false, showOnPage: true, homeColumns: 4, homeSize: "compact" },
      { id: "g13", title: "Food Counters", caption: "Decorated catering counters", category: "corporate", homeCategoryLabel: "Catering", pageCategoryLabel: "Catering", image: "/images/catering.jpg", imageAlt: "Decorated catering counters", showOnHome: false, showOnPage: true, homeColumns: 4, homeSize: "compact" },
    ] satisfies GalleryItem[],
  },

  videos: {
    eyebrow: "Video",
    title: "Watch Our Work",
    items: [
      { src: "/videos/stage.mp4", poster: "/videos/stage.jpg", title: "Jaimala Stage" },
      { src: "/videos/floral.mp4", poster: "/videos/floral.jpg", title: "Flower Decoration" },
      { src: "/videos/entrance.mp4", poster: "/videos/entrance.jpg", title: "Welcome Walkway" },
    ],
  },

  promises: {
    eyebrow: "Why Choose Us",
    title: "Why Families Call Tiwari Tents",
    intro: "Khargupur Bazar, since 1987.",
    items: [
      { icon: "workspace_premium", title: "Experience Since 1987", body: "Decorating weddings and events in Khargupur and nearby areas since 1987." },
      { icon: "auto_awesome", title: "All in One Place", body: "Tent, stage, flowers, lights, catering and video. No need to run to different shops." },
      { icon: "support_agent", title: "Talk to the Owner", body: "Call or WhatsApp Alok Tiwari directly to discuss your function." },
    ] satisfies PromiseItem[],
  },

  steps: {
    eyebrow: "How to Book",
    title: "3 Easy Steps",
    intro: "Booking is a phone call away.",
    items: [
      { number: "01", title: "Call or WhatsApp", body: "Tell us your date, village or venue, and number of guests." },
      { number: "02", title: "Choose Design and Price", body: "Pick a decoration from our photos and agree on the price." },
      { number: "03", title: "We Do the Rest", body: "Our team sets up everything on your day." },
    ] satisfies Step[],
  },

  finalCta: {
    eyebrow: "Book Now",
    title: "Book Your Function",
    body: "Tell us your date and venue. Call us today.",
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
      "Visit us in Khargupur Bazar, call us, or fill in the form below.",
    panelTitle: "Direct Contact",
    mapHeading: "Location Map",
  },

  contactPage: {
    eyebrow: "Direct Enquiries & Location",
    title: "Plan Your Event with Us",
    intro:
      "Even if your date is not fixed yet, call or WhatsApp us.",
    panelTitle: "Our Location",
    mapHeading: "Interactive Map",
  },

  formFields: {
    nameLabel: "Your Name *",
    namePlaceholder: "Your name",
    phoneLabel: "Phone Number (WhatsApp) *",
    phonePlaceholder: "10-digit mobile number",
    eventTypeLabel: "Event Type *",
    eventTypePlaceholder: "Select Event Type",
    dateLabel: "Event Date *",
    locationLabel: "Event Location / Venue Address *",
    locationPlaceholder: "Village, area or lawn name",
    eventTypes: [
      "Wedding / Baraat",
      "Tilak / Engagement",
      "Haldi / Mehendi",
      "Reception",
      "Birthday / Family Function",
      "Religious or Other Function",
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
    title: "About Tiwari Tents & Events",
    intro: "Wedding and event decoration in Khargupur Bazar, Gonda and nearby areas.",
    storyEyebrow: "Our Story",
    storyTitle: "Part of Your Celebrations Since 1987",
    paragraphs: [
      "Tiwari Tents has worked in Khargupur Bazar since 1987. For weddings and family functions, we handle the full decoration.",
      "Owned by Alok Tiwari, we offer tent, stage, flower and light decoration, catering and video, as a complete package or as individual services.",
    ],
    highlights: [
      { title: "1987", text: "Year we started" },
      { title: "Complete", text: "or single services" },
    ],
    image: "/images/gate-night.jpg",
    imageAlt: "Tiwari Tent House welcome gate at night",
    pillarsEyebrow: "At a Glance",
    pillarsTitle: "Quick Facts About Us",
    pillarsIntro: "Tiwari Tents & Events, Khargupur.",
    pillars: [
      { icon: "verified_user", title: "Since 1987", body: "Serving Khargupur Bazar, Gonda and nearby areas." },
      { icon: "palette", title: "Six Services", body: "Tent, stage, flowers, lights, catering and video." },
      { icon: "timer", title: "As You Need", body: "Full arrangement or just one service." },
    ] satisfies PromiseItem[],
    ctaTitle: "Tell Us About Your Function",
    ctaBody: "Call Alok Tiwari on 88741 67418.",
  },

  servicesPage: {
    eyebrow: "Khargupur • Gonda",
    title: "Tent, Decoration, Catering & Video",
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
    eyebrow: "Common Questions",
    title: "Before You Book",
    intro: "Common questions from families.",
    items: [
      { question: "How do I book?", answer: "Call or WhatsApp 8874167418 with your date and venue." },
      { question: "Can I book only one service?", answer: "Yes. Book everything, or only tent, stage, flowers, lights, catering or video." },
      { question: "Which areas do you serve?", answer: "Khargupur Bazar, Gonda and nearby areas." },
      { question: "What is the price?", answer: "The price depends on your date, number of guests and decoration. Call us for a rate." },
    ] satisfies FaqItem[],
  },

  footer: {
    blurb:
      "Wedding tent, decoration, catering and video in Khargupur, Gonda since 1987.",
    servicesHeading: "Services",
    linksHeading: "Quick Links",
    officeHeading: "Address",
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
