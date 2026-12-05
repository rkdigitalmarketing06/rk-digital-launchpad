// Country landing page content. Unique per market; no invented statistics or client claims.
export type Country = {
  slug: string;
  country: string;
  short: string;
  formCountry: string;
  isoCode: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  problems: string[];
  services: { title: string; text: string; href: string }[];
  benefits: string[];
  workingHours: string;
  compliance: string;
  process: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
};

const baseServices = (focus: Partial<Record<string, string>>) => [
  { title: "Website development", href: "/website-development", text: focus.web || "Fast, mobile-first websites built to generate enquiries." },
  { title: "SEO services", href: "/seo-services", text: focus.seo || "Technical, on-page and off-page SEO with transparent reporting." },
  { title: "Social media management", href: "/social-media-management", text: focus.social || "Planned, on-brand content approved by you before it goes live." },
  { title: "Meta Ads management", href: "/meta-ads-management", text: focus.ads || "Facebook and Instagram campaigns with proper conversion tracking." },
  { title: "Ecommerce development", href: "/ecommerce-development", text: focus.ecom || "Online stores with payments, shipping and analytics set up correctly." },
  { title: "Creative design and Reels", href: "/creative-designing", text: focus.creative || "Social creatives, ad designs and short-form video editing." },
];

const processFor = (overlap: string) => [
  { title: "Free consultation", text: `A video call scheduled ${overlap}.` },
  { title: "Written proposal", text: "Scope, timeline and price in writing, quoted in USD or your local currency on request." },
  { title: "Delivery with check-ins", text: "Shared project board, weekly updates and previews you can review any time." },
  { title: "Launch and reporting", text: "Launch, handover and monthly reports from your own analytics accounts." },
];

export const COUNTRIES: Country[] = [
  {
    slug: "usa-digital-marketing",
    country: "United States",
    short: "USA",
    formCountry: "United States",
    isoCode: "US",
    metaTitle: "Digital Marketing Agency for US Businesses — Web, SEO, Meta Ads",
    metaDescription:
      "Remote digital marketing for US small businesses: websites, SEO, social media and Meta Ads from an India-based team, with overlap across US time zones.",
    h1: "Digital marketing for US small businesses, delivered remotely from India",
    intro:
      "US customers compare options quickly and expect a polished, fast website and clear answers before they call. We help US small and mid-sized businesses build that presence: websites, search visibility, social content and paid social campaigns, managed remotely by our team in India.",
    problems: [
      "Local and national competitors outspend you on Google and social ads.",
      "Your website does not show up for the services and cities you target.",
      "Agency retainers in the US are hard to justify for a small team.",
      "You need help across several channels but cannot hire in-house specialists.",
      "Enquiries come in through many channels and are hard to track.",
    ],
    services: baseServices({
      seo: "SEO for national service keywords and city or state pages where relevant.",
      ads: "Meta Ads with audience targeting by state, metro area and interest.",
    }),
    benefits: [
      "Work in US English, with US spelling and terminology in your content.",
      "Pricing quoted in USD.",
      "Morning or evening calls in US time, and work progressing while you sleep.",
      "You keep ownership of domains, hosting, ad accounts and analytics.",
    ],
    workingHours:
      "India Standard Time is about 9.5 to 13.5 hours ahead of US time zones depending on daylight saving. We schedule calls in your early morning or our late evening, and replies to email usually arrive by your next business morning.",
    compliance:
      "Marketing emails we set up follow the CAN-SPAM Act, including clear sender details and an unsubscribe link. Privacy pages and cookie notices can be adapted for state privacy laws such as California's CCPA/CPRA; please confirm legal requirements with your own counsel.",
    process: processFor("in your morning (Eastern or Pacific time)"),
    faqs: [
      { q: "Can an India-based agency serve US clients well?", a: "Yes, with clear communication. We use written briefs, shared project boards and scheduled video calls so you always know what is happening. The time difference also means work often progresses overnight for you." },
      { q: "How do I pay?", a: "We invoice in USD. Payment methods such as international bank transfer or PayPal are agreed in the proposal." },
      { q: "Do you know US local SEO?", a: "We set up and optimise Google Business Profiles, location pages and local citations following Google's guidelines. Rankings depend on competition, so we do not guarantee positions." },
      { q: "Who pays for ad spend?", a: "You pay Meta or Google directly from your own ad account. Our management fee is separate." },
    ],
  },
  {
    slug: "uk-digital-marketing",
    country: "United Kingdom",
    short: "UK",
    formCountry: "United Kingdom",
    isoCode: "GB",
    metaTitle: "Digital Marketing Agency for UK Businesses — Websites, SEO, Social",
    metaDescription:
      "Remote digital marketing for UK businesses: websites, SEO, social media and Meta Ads, with UK English content and a large daily time overlap with India.",
    h1: "Digital marketing support for UK businesses, with a full working-day overlap",
    intro:
      "UK buyers value clarity, credibility and plain English. We help UK SMEs, consultants and ecommerce brands present themselves professionally online, from website builds and SEO to social media content and Meta Ads, working remotely from India with several shared working hours every day.",
    problems: [
      "Your website does not reflect the quality of your service.",
      "You are not appearing for searches in your town, city or region.",
      "Social channels are inconsistent because no one owns them.",
      "You want specialist help without the cost of a London agency retainer.",
    ],
    services: baseServices({
      seo: "SEO written in UK English, including local SEO for towns and regions.",
      social: "Content calendars planned around UK seasons, holidays and events.",
    }),
    benefits: [
      "UK English spelling and tone in all content.",
      "Pricing quoted in GBP or USD.",
      "India is 4.5 to 5.5 hours ahead of the UK, so your morning overlaps with our afternoon.",
      "Cookie consent and privacy pages built with UK GDPR and PECR in mind.",
    ],
    workingHours:
      "India is 4.5 hours ahead of the UK during British Summer Time and 5.5 hours ahead in winter. Our afternoon overlaps with your morning, which makes same-day calls and replies easy.",
    compliance:
      "Forms and cookie banners are built to support UK GDPR and the Privacy and Electronic Communications Regulations (PECR): analytics and ad cookies load only after consent, and marketing emails are sent only to people who opted in. Please confirm your specific obligations with your own adviser.",
    process: processFor("in your morning, UK time"),
    faqs: [
      { q: "Do you write in British English?", a: "Yes. Content for UK clients uses UK spelling, terminology and tone." },
      { q: "Are your forms GDPR friendly?", a: "Our forms collect only what is needed, record consent, and our cookie banner blocks analytics and advertising cookies until a visitor accepts." },
      { q: "Can we have regular calls?", a: "Yes. Weekly or fortnightly video calls during UK morning hours are easy to schedule." },
      { q: "Do you invoice in pounds?", a: "We can quote and invoice in GBP or USD, agreed in the proposal." },
    ],
  },
  {
    slug: "australia-digital-marketing",
    country: "Australia",
    short: "Australia",
    formCountry: "Australia",
    isoCode: "AU",
    metaTitle: "Digital Marketing Agency for Australian Businesses — Web, SEO, Ads",
    metaDescription:
      "Websites, SEO, social media and Meta Ads for Australian businesses, managed remotely from India with Australian English content and same-day overlap.",
    h1: "Digital marketing for Australian businesses, with same-day turnaround",
    intro:
      "Australian businesses often serve customers spread across large distances, which makes online visibility essential. We build websites, improve search visibility and manage social media and Meta Ads for Australian SMEs, tradies, clinics and online stores, working remotely from India.",
    problems: [
      "Customers in your service area cannot find you on Google.",
      "Your website is not mobile friendly or loads slowly on mobile networks.",
      "Ads are running but you cannot tell which ones produce enquiries.",
      "You need a reliable partner for ongoing updates and content.",
    ],
    services: baseServices({
      web: "Websites for trades, clinics and service businesses, built for calls and quote requests.",
      seo: "Local SEO for suburbs, cities and service areas across Australia.",
    }),
    benefits: [
      "Australian English spelling in all content.",
      "Pricing quoted in AUD or USD.",
      "India is 4.5 to 5.5 hours behind eastern Australia, so our working day overlaps with your afternoon.",
      "Privacy pages and email practices that support the Privacy Act and the Spam Act.",
    ],
    workingHours:
      "India is about 4.5 hours behind Sydney and Melbourne (5.5 hours during Australian daylight saving). Our morning is your early afternoon, so questions sent in your morning are usually answered the same day.",
    compliance:
      "Marketing emails we set up follow the Spam Act 2003: consent, clear sender identification and a working unsubscribe. Privacy pages can be adapted to the Australian Privacy Principles; please confirm requirements with your adviser.",
    process: processFor("in your afternoon, AEST/AEDT"),
    faqs: [
      { q: "Do you work with tradies and local service businesses?", a: "Yes. Service-area websites, Google Business Profile optimisation and quote-request forms are a good fit for trades and local services." },
      { q: "Will content use Australian spelling?", a: "Yes. We use Australian English and local terminology." },
      { q: "How fast do you respond?", a: "Usually within one business day, and often the same day because our hours overlap with your afternoon." },
      { q: "Can you manage our Facebook and Instagram ads?", a: "Yes, in your own ad account, with tracking set up first and every campaign approved by you before launch." },
    ],
  },
  {
    slug: "uae-digital-marketing",
    country: "United Arab Emirates",
    short: "UAE",
    formCountry: "United Arab Emirates",
    isoCode: "AE",
    metaTitle: "Digital Marketing Agency for UAE Businesses — Dubai, Abu Dhabi",
    metaDescription:
      "Websites, SEO, social media and Meta Ads for businesses in Dubai, Abu Dhabi and across the UAE, from an India-based team just 1.5 hours away.",
    h1: "Digital marketing for UAE businesses, from a team 1.5 hours away",
    intro:
      "The UAE is a fast-moving, highly social market where Instagram and WhatsApp play a big role in how customers discover and contact businesses. We help UAE businesses in Dubai, Abu Dhabi, Sharjah and beyond with websites, social media, Meta Ads and SEO, working remotely from India with almost the same working day.",
    problems: [
      "Competition on Instagram is intense and your content does not stand out.",
      "Enquiries arrive on WhatsApp, Instagram and email and some are missed.",
      "Your website does not support the audiences you serve.",
      "Ad costs are rising and you need better tracking to justify spend.",
    ],
    services: baseServices({
      social: "Instagram-first content, Reels and creatives designed for the UAE market.",
      ads: "Meta Ads targeting emirates, communities and interests, with WhatsApp and form lead options.",
    }),
    benefits: [
      "India is only 1.5 hours ahead of the UAE, so we work almost the same hours.",
      "WhatsApp-friendly communication and lead capture.",
      "Pricing quoted in AED or USD.",
      "Content and creatives that respect local culture and advertising norms.",
    ],
    workingHours:
      "India is 1.5 hours ahead of UAE time, and the UAE does not change clocks for daylight saving. Calls, WhatsApp and quick revisions fit easily into the same business day.",
    compliance:
      "Forms collect only necessary information with consent. Privacy pages can be adapted for the UAE Personal Data Protection Law (Federal Decree-Law No. 45 of 2021) and free-zone rules where applicable; please confirm your obligations with a local adviser.",
    process: processFor("at a time that suits you during the UAE working day"),
    faqs: [
      { q: "Can you create Arabic content?", a: "Our core team works in English. For Arabic content we can work with your translator or a vetted freelance translator, quoted separately and only with your approval." },
      { q: "Can leads come through WhatsApp?", a: "Yes. We can set up click-to-WhatsApp ads and WhatsApp links on your site, alongside website forms that store every enquiry." },
      { q: "Do you know the UAE market?", a: "We plan content around UAE audiences, seasons and events, and we research competitors in your niche before building a strategy." },
      { q: "How close are our time zones?", a: "Very close: India is 1.5 hours ahead of the UAE." },
    ],
  },
  {
    slug: "canada-digital-marketing",
    country: "Canada",
    short: "Canada",
    formCountry: "Canada",
    isoCode: "CA",
    metaTitle: "Digital Marketing Agency for Canadian Businesses — Web, SEO, Social",
    metaDescription:
      "Websites, SEO, social media and Meta Ads for Canadian businesses, with CASL-compliant email practices and remote delivery from India.",
    h1: "Digital marketing for Canadian businesses, built with CASL in mind",
    intro:
      "Canadian businesses compete with both local firms and large US brands online. We help Canadian SMEs and online stores build fast websites, improve search visibility and run consistent social media and Meta Ads campaigns, working remotely from India with clear processes and regular calls.",
    problems: [
      "US competitors dominate search results for your services.",
      "Your website and content do not speak to Canadian customers specifically.",
      "Email marketing feels risky because of Canada's anti-spam rules.",
      "You need affordable, reliable ongoing support across channels.",
    ],
    services: baseServices({
      seo: "SEO for Canadian searches, including city and province pages where relevant.",
      ecom: "Ecommerce stores with Canadian shipping, taxes and currency set up correctly.",
    }),
    benefits: [
      "Canadian English spelling on request.",
      "Pricing quoted in CAD or USD.",
      "Email and form consent practices designed around CASL.",
      "Calls in your morning (Eastern) or evening (Pacific) time.",
    ],
    workingHours:
      "India is about 9.5 to 13.5 hours ahead of Canadian time zones. We schedule calls in your morning for Eastern time or your late afternoon for Pacific time, and work progresses overnight.",
    compliance:
      "Commercial emails we set up follow Canada's Anti-Spam Legislation (CASL): express consent, sender identification and an unsubscribe in every message. Privacy pages can be adapted for PIPEDA; please confirm requirements with your adviser.",
    process: processFor("in your morning, Eastern or Pacific time"),
    faqs: [
      { q: "Is your email setup CASL compliant?", a: "We build forms with explicit opt-in checkboxes, record consent, and include sender details and unsubscribe links in marketing emails. You remain responsible for how lists are used." },
      { q: "Can you target specific provinces or cities?", a: "Yes, in both SEO content and Meta Ads targeting." },
      { q: "Do you invoice in Canadian dollars?", a: "We can quote and invoice in CAD or USD, agreed in the proposal." },
      { q: "Can you work with French-language content?", a: "Our core team works in English. French content can be added through a translator, quoted separately with your approval." },
    ],
  },
];

export function getCountry(slug: string) {
  return COUNTRIES.find((c) => c.slug === slug);
}
