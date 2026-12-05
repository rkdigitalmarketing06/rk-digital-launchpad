// Service page content. Facts only — no invented results, client names or statistics.
export type Service = {
  slug: string;
  name: string;
  formService: string; // matches SERVICE_OPTIONS
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  problemsTitle: string;
  problems: string[];
  offers: { title: string; text: string }[];
  benefits: string[];
  process: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
};

const DISCOVERY = { title: "Discovery call", text: "A free video call to understand your business, customers, goals and current setup." };
const REPORT = { title: "Report and improve", text: "Clear reports from your own analytics accounts, followed by a list of next improvements." };

export const SERVICES: Service[] = [
  {
    slug: "website-development",
    name: "Website Development",
    formService: "Website Development",
    metaTitle: "Website Development Agency for International Businesses",
    metaDescription:
      "Fast, mobile-first business websites built for enquiries. Static, dynamic and ecommerce sites for clients in the USA, UK, Australia, UAE and Canada.",
    h1: "Website development that turns visitors into enquiries",
    intro:
      "Your website is usually the first conversation a prospect has with your business. We design and build fast, mobile-friendly websites with clear messaging, strong calls to action and the technical foundations search engines need.",
    problemsTitle: "Common website problems we fix",
    problems: [
      "The site looks dated on mobile, where most visitors now browse.",
      "Pages load slowly, so visitors leave before they read anything.",
      "Visitors cannot quickly tell what you do, who you serve or how to contact you.",
      "Contact forms send emails that get lost, with no record of who enquired.",
      "Every small text change needs a developer.",
      "The site was built without SEO basics such as page titles, headings and a sitemap.",
    ],
    offers: [
      { title: "Static websites", text: "Fast, secure, low-maintenance sites for service businesses, consultants and portfolios." },
      { title: "Dynamic websites", text: "Sites with content management, member areas, booking or custom data features." },
      { title: "Ecommerce websites", text: "Online stores with product catalogues, payments, shipping rules and order emails." },
      { title: "Landing pages", text: "Focused pages for ad campaigns, built to match one offer and one audience." },
      { title: "Website redesigns", text: "Rebuild an existing site while keeping its search rankings with proper redirects." },
      { title: "Care and maintenance", text: "Updates, backups, security checks and small content changes after launch." },
    ],
    benefits: [
      "Mobile-first layouts tested on real phone sizes.",
      "Performance budgets checked with Google Lighthouse before launch.",
      "On-page SEO set up from day one: titles, descriptions, headings, schema and sitemap.",
      "Enquiry forms that store every lead, not just send an email.",
      "Accessible design: readable contrast, keyboard navigation and alt text.",
      "You own your domain, hosting account and code.",
    ],
    process: [
      DISCOVERY,
      { title: "Plan and wireframe", text: "Sitemap, page goals and simple wireframes agreed before design starts." },
      { title: "Design and build", text: "Brand-consistent design, then development with weekly progress previews." },
      { title: "Test and launch", text: "Speed, mobile, form and SEO checks, then launch with Search Console set up." },
    ],
    faqs: [
      { q: "How long does a business website take?", a: "A small static website usually takes two to four weeks once content is ready. Dynamic and ecommerce sites take longer. We give you a written timeline after the discovery call." },
      { q: "Do you work with clients outside India?", a: "Yes. We are based in India and work remotely with businesses in the USA, UK, Australia, UAE and Canada using email, video calls and shared project boards." },
      { q: "Who owns the website after launch?", a: "You do. The domain, hosting account and website files are registered in your name or transferred to you at handover." },
      { q: "Can you write the website content?", a: "Yes. We can write the copy from a short questionnaire and call, or edit content you provide." },
      { q: "Which platform do you use?", a: "It depends on your needs. We use modern frameworks for fast custom sites and established platforms such as WordPress or Shopify where they fit better. We explain the trade-offs before you decide." },
    ],
    related: ["static-website-development", "dynamic-website-development", "ecommerce-development", "seo-services"],
  },
  {
    slug: "static-website-development",
    name: "Static Website Development",
    formService: "Website Development",
    metaTitle: "Static Website Development — Fast, Secure Business Sites",
    metaDescription:
      "Static websites that load fast, cost little to host and are hard to hack. Ideal for service businesses, consultants and professional firms.",
    h1: "Static websites: fast, secure and low maintenance",
    intro:
      "A static website is made of pre-built pages served straight from a global network. There is no database to hack and little to update, which makes static sites a strong choice for service businesses that need a professional site that simply works.",
    problemsTitle: "When a static website is the right choice",
    problems: [
      "You need a professional site with 5 to 20 pages describing your services.",
      "You are paying for hosting and plugins you do not use.",
      "Your current site has been hacked or keeps needing security updates.",
      "Speed matters because you plan to run ads to the site.",
    ],
    offers: [
      { title: "Business brochure sites", text: "Home, services, about, contact and supporting pages written for your customers." },
      { title: "One-page sites", text: "A single, well-structured page for a new business or a single offer." },
      { title: "Portfolio sites", text: "Image-led layouts for creatives, architects, photographers and makers." },
      { title: "Campaign landing pages", text: "Lightweight pages for Google Ads and Meta Ads campaigns." },
    ],
    benefits: [
      "Very fast loading, which supports Core Web Vitals and ad quality.",
      "Hosting on free or low-cost static hosting tiers is often possible.",
      "Smaller attack surface: no database or admin login to exploit.",
      "Easy to version and back up.",
    ],
    process: [
      DISCOVERY,
      { title: "Content and structure", text: "We agree pages, headings and calls to action." },
      { title: "Design and build", text: "Responsive build with on-page SEO and a working enquiry form." },
      { title: "Launch", text: "Domain connection, HTTPS, sitemap submission and analytics setup." },
    ],
    faqs: [
      { q: "Can I edit a static website myself?", a: "Yes, if you want to. We can connect a simple content editor, or handle edits for you under a care plan." },
      { q: "Can a static site have a contact form?", a: "Yes. Forms post to a small serverless function that stores the enquiry and notifies you." },
      { q: "Is a static site good for SEO?", a: "Speed, clean HTML and correct metadata all help SEO, and static sites do these well. Rankings still depend on content quality and competition." },
    ],
    related: ["website-development", "dynamic-website-development", "technical-seo"],
  },
  {
    slug: "dynamic-website-development",
    name: "Dynamic Website Development",
    formService: "Website Development",
    metaTitle: "Dynamic Website Development — CMS, Portals and Web Apps",
    metaDescription:
      "Dynamic websites with content management, logins, bookings and custom data features, built securely for international businesses.",
    h1: "Dynamic websites for content, members and custom features",
    intro:
      "When your website needs to change often, show personalised content or handle data such as bookings, listings or member accounts, a dynamic website is the right foundation. We build them with security and maintainability in mind.",
    problemsTitle: "Signs you need a dynamic website",
    problems: [
      "Your team publishes news, listings or resources every week.",
      "Customers need to log in, book, apply or manage something online.",
      "You want to connect the website to a CRM, spreadsheet or other system.",
      "You run multiple locations or languages from one site.",
    ],
    offers: [
      { title: "CMS websites", text: "Content management so your team can publish pages, posts and listings without code." },
      { title: "Booking and enquiry systems", text: "Appointment requests, availability and confirmation emails." },
      { title: "Member and client portals", text: "Secure logins for clients, partners or members to access content or documents." },
      { title: "Directories and listings", text: "Searchable, filterable listings such as properties, courses or suppliers." },
      { title: "Integrations", text: "Connect forms and data to email tools, CRMs and payment providers through official APIs." },
    ],
    benefits: [
      "Role-based admin access so each team member sees what they need.",
      "Server-side validation and rate limiting on every form.",
      "Database backups and export procedures documented at handover.",
      "Built to scale as your content and traffic grow.",
    ],
    process: [
      DISCOVERY,
      { title: "Requirements and data model", text: "We map users, roles, data and integrations, and agree a written scope." },
      { title: "Build in milestones", text: "Working features delivered in stages so you can test early." },
      { title: "Security test and launch", text: "Access control, validation and backup checks before go-live." },
    ],
    faqs: [
      { q: "Do you use WordPress?", a: "Where it fits. For custom data features we often build on modern frameworks with serverless databases. We will recommend the option with the lowest long-term cost and risk for your case." },
      { q: "Will you store my customers' passwords?", a: "Login systems store only securely hashed passwords, never plain text, and we prefer established authentication methods. We never store one-time passcodes." },
      { q: "Can the site grow later?", a: "Yes. We document the code and data model so new features can be added without starting over." },
    ],
    related: ["website-development", "ecommerce-development", "lead-generation"],
  },
  {
    slug: "ecommerce-development",
    name: "Ecommerce Development",
    formService: "Ecommerce Development",
    metaTitle: "Ecommerce Website Development for Growing Online Stores",
    metaDescription:
      "Ecommerce websites built for conversions: product pages, payments, shipping, SEO and tracking. Serving stores in the USA, UK, Australia, UAE and Canada.",
    h1: "Ecommerce websites built to sell, not just to look good",
    intro:
      "An online store has to earn trust in seconds, make products easy to find and make checkout effortless. We build and improve ecommerce sites with clear product pages, reliable payments, sensible shipping rules and the tracking you need to see what sells.",
    problemsTitle: "Ecommerce challenges we help with",
    problems: [
      "Visitors add to cart but do not complete checkout.",
      "Product pages lack the detail, images and answers buyers need.",
      "The store is slow on mobile, especially on category pages.",
      "You cannot see which ads or channels actually produce sales.",
      "Managing products, stock and shipping takes too much manual work.",
    ],
    offers: [
      { title: "New store builds", text: "Shopify, WooCommerce or custom stores, chosen to fit your catalogue and budget." },
      { title: "Store redesigns", text: "Improve design, navigation and checkout while protecting existing SEO." },
      { title: "Product page optimisation", text: "Copy, images, reviews display, FAQs and structured data for products." },
      { title: "Payments and shipping", text: "Payment gateways, taxes and shipping zones for your selling countries." },
      { title: "Ecommerce SEO", text: "Category structure, product schema and technical fixes for search visibility." },
      { title: "Tracking and analytics", text: "GA4 ecommerce events and Meta Pixel purchase events, set up with consent." },
    ],
    benefits: [
      "Checkout flows kept short and mobile friendly.",
      "Product and Offer structured data for richer search results.",
      "Clear reporting on revenue by channel from your own analytics.",
      "Training so your team can manage products and orders confidently.",
    ],
    process: [
      DISCOVERY,
      { title: "Store plan", text: "Platform choice, catalogue structure, payments, shipping and integrations agreed." },
      { title: "Design and build", text: "Brand-consistent theme, product templates and test orders." },
      { title: "Launch and measure", text: "Go-live checklist, tracking verification and a post-launch review." },
    ],
    faqs: [
      { q: "Which ecommerce platform should I choose?", a: "Shopify suits most stores that want low maintenance. WooCommerce suits businesses already on WordPress. Custom builds suit unusual catalogues or workflows. We compare costs, including monthly platform fees, before you decide." },
      { q: "Can you migrate my existing store?", a: "Yes. We migrate products, customers and order history where the platforms allow it, and set up redirects to protect search traffic." },
      { q: "Do platform fees come from your fee?", a: "No. Platform subscriptions, apps, payment fees and ad budgets are paid by you directly to those providers and are separate from our service charges." },
    ],
    related: ["website-development", "seo-services", "meta-ads-management"],
  },
  {
    slug: "seo-services",
    name: "SEO Services",
    formService: "SEO",
    metaTitle: "SEO Services for International Businesses — Technical, On-page, Off-page",
    metaDescription:
      "Practical SEO services: technical audits, on-page optimisation, content and ethical link building. Transparent reporting from your own Search Console and GA4.",
    h1: "SEO services that build long-term search visibility",
    intro:
      "Search engine optimisation helps the right people find your business when they search for what you offer. We combine technical fixes, on-page improvements, useful content and ethical off-page work, and we report progress using data from your own Google Search Console and Analytics accounts.",
    problemsTitle: "SEO problems we often find",
    problems: [
      "Important pages are not indexed, or the wrong pages appear in search.",
      "Pages target vague keywords instead of what customers actually search.",
      "Slow pages and poor mobile experience hold rankings back.",
      "There is no content answering the questions buyers ask before they enquire.",
      "Local or country targeting is unclear for international audiences.",
      "No one is tracking which searches lead to enquiries.",
    ],
    offers: [
      { title: "SEO audit", text: "A prioritised list of technical, content and authority issues with clear fixes." },
      { title: "Technical SEO", text: "Indexing, crawlability, site speed, structured data, redirects and sitemaps." },
      { title: "On-page SEO", text: "Keyword mapping, titles, descriptions, headings, internal links and content improvements." },
      { title: "Off-page SEO", text: "Ethical link earning, business directory listings and digital PR. No paid link schemes." },
      { title: "Content strategy", text: "Topic plans and articles that answer real customer questions." },
      { title: "International SEO", text: "Country-specific pages and targeting for the USA, UK, Australia, UAE and Canada." },
    ],
    benefits: [
      "Monthly reports from your own Search Console and GA4, not screenshots of vanity metrics.",
      "White-hat methods that follow Google's search guidelines.",
      "Keyword research based on real tools, not guesswork.",
      "Clear priorities, so effort goes where it matters most.",
    ],
    process: [
      DISCOVERY,
      { title: "Audit and keyword research", text: "Technical audit, competitor review and a keyword map for your key pages." },
      { title: "Fix and optimise", text: "Technical fixes and on-page improvements in priority order." },
      REPORT,
    ],
    faqs: [
      { q: "How long does SEO take to show results?", a: "It varies with your site's history, competition and how quickly changes are made. Technical fixes can show effects within weeks; content and authority usually take months. We do not promise specific rankings because no one can guarantee them." },
      { q: "Do you guarantee first-page rankings?", a: "No. Search engines decide rankings, and any agency guaranteeing them is taking a risk with your site. We commit to agreed work, transparent reporting and steady improvement." },
      { q: "Will I have access to the data?", a: "Yes. Search Console and GA4 stay in your name and we work as a user on them." },
      { q: "Do you buy backlinks?", a: "No. Buying links breaks Google's guidelines and can harm your site. We focus on earning links and listings legitimately." },
    ],
    related: ["technical-seo", "website-development", "lead-generation"],
  },
  {
    slug: "technical-seo",
    name: "Technical SEO",
    formService: "SEO",
    metaTitle: "Technical SEO Audit and Fixes — Speed, Indexing, Schema",
    metaDescription:
      "Technical SEO audits and implementation: crawlability, indexing, Core Web Vitals, structured data, redirects and international targeting.",
    h1: "Technical SEO: make sure search engines can find and understand your site",
    intro:
      "Great content cannot rank if search engines cannot crawl, render and index it properly. Our technical SEO work finds and fixes the issues underneath your website, from indexing errors and slow pages to missing structured data.",
    problemsTitle: "Technical issues we diagnose",
    problems: [
      "Pages excluded from Google's index, or duplicates indexed instead.",
      "Broken links, redirect chains and 404 errors after a redesign.",
      "Poor Core Web Vitals on mobile.",
      "Missing or invalid structured data.",
      "Sitemaps and robots.txt that block or omit important pages.",
      "Incorrect canonical tags or hreflang for international pages.",
    ],
    offers: [
      { title: "Crawl and indexing audit", text: "Using Search Console and crawling tools to find what search engines see." },
      { title: "Core Web Vitals", text: "Image, script and layout fixes to improve loading, interactivity and stability." },
      { title: "Structured data", text: "Organization, Service, Product, FAQ and Breadcrumb schema where appropriate." },
      { title: "Migrations and redirects", text: "Redirect maps that protect rankings when URLs or platforms change." },
      { title: "International setup", text: "Country pages, canonicals and hreflang where needed." },
    ],
    benefits: [
      "Findings ranked by impact and effort.",
      "Fixes implemented by our developers, not just listed.",
      "Before-and-after Lighthouse checks for every speed fix.",
      "Documentation your future developers can follow.",
    ],
    process: [
      DISCOVERY,
      { title: "Audit", text: "Search Console review, crawl, Lighthouse tests and schema validation." },
      { title: "Implement", text: "Fixes applied in order of impact, with change notes." },
      { title: "Verify", text: "Re-test, request indexing where useful and monitor in Search Console." },
    ],
    faqs: [
      { q: "Do I need access to Google Search Console?", a: "Yes. If it is not set up, we will help you set it up in your own name and add us as a user." },
      { q: "Can you work on my existing platform?", a: "Yes. We work on WordPress, Shopify, custom sites and modern frameworks." },
      { q: "Is technical SEO a one-time job?", a: "The main audit and fixes are often a one-time project. We recommend periodic checks, especially after site changes." },
    ],
    related: ["seo-services", "website-development", "static-website-development"],
  },
  {
    slug: "social-media-management",
    name: "Social Media Management",
    formService: "Social Media Management",
    metaTitle: "Social Media Management for Businesses — Strategy, Content, Reporting",
    metaDescription:
      "Consistent, on-brand social media management: content calendars, post design, captions, Reels and reporting for Instagram, Facebook and LinkedIn.",
    h1: "Social media management that keeps your brand consistent and visible",
    intro:
      "Posting regularly with a clear message builds recognition and trust. We plan, design and schedule content for your social channels, and every post is approved by you before it goes live.",
    problemsTitle: "Why social media feels hard",
    problems: [
      "No time to post consistently, so accounts go quiet for weeks.",
      "Posts look different every time and do not reflect the brand.",
      "Content gets likes but rarely leads to enquiries.",
      "No clear plan for what to post or why.",
    ],
    offers: [
      { title: "Strategy and content pillars", text: "A plan based on your audience, offers and the platforms they use." },
      { title: "Monthly content calendar", text: "Topics, formats and dates planned a month ahead for your approval." },
      { title: "Post design and captions", text: "On-brand graphics, carousels and captions with relevant hashtags." },
      { title: "Reels and short video", text: "Editing your footage into short videos for Instagram, Facebook and YouTube Shorts." },
      { title: "Scheduling and publishing", text: "Scheduling through official platform tools after your approval." },
      { title: "Monthly reporting", text: "Reach, engagement and website clicks from native platform insights." },
    ],
    benefits: [
      "Nothing is published without your approval.",
      "Brand-consistent templates for every post.",
      "Content linked to your website and enquiry pages.",
      "Honest reporting without inflated or purchased engagement.",
    ],
    process: [
      DISCOVERY,
      { title: "Strategy and templates", text: "Audience, pillars, tone of voice and post templates agreed." },
      { title: "Monthly calendar", text: "Calendar and designs shared for approval before scheduling." },
      REPORT,
    ],
    faqs: [
      { q: "Which platforms do you manage?", a: "Mainly Instagram, Facebook and LinkedIn, plus YouTube Shorts. We recommend platforms based on where your customers spend time." },
      { q: "Do you buy followers or likes?", a: "Never. Bought engagement damages trust and account reach." },
      { q: "Do you reply to comments and messages?", a: "We can monitor and respond to routine comments using guidelines you approve, and pass sales enquiries to you." },
    ],
    related: ["creative-designing", "meta-ads-management", "lead-generation"],
  },
  {
    slug: "creative-designing",
    name: "Creative Designing, Reels and Video Editing",
    formService: "Creative Designing",
    metaTitle: "Social Media Creative Design, Reels and Video Editing",
    metaDescription:
      "On-brand social media creatives, ad designs, Reels and short-form video editing for businesses in the USA, UK, Australia, UAE and Canada.",
    h1: "Creative design, Reels and video editing that stop the scroll",
    intro:
      "Strong visuals make people stop and read. We design social posts, ad creatives and carousels, and edit Reels and short videos from your footage, all within your brand guidelines.",
    problemsTitle: "Creative problems we solve",
    problems: [
      "Designs look generic or inconsistent across platforms.",
      "Ad creatives get low click-through rates.",
      "You have raw video footage but no time to edit it.",
      "You need many size variations for different placements.",
    ],
    offers: [
      { title: "Social media posts and carousels", text: "Branded templates and one-off designs for feed and stories." },
      { title: "Ad creatives", text: "Static and video ad variations sized for Meta and Google placements." },
      { title: "Reels and short video editing", text: "Cuts, captions, music from licensed libraries, and hooks for the first seconds." },
      { title: "Brand templates", text: "Reusable templates in Canva so your team can create on-brand posts." },
      { title: "Creative briefs", text: "Written briefs that describe concept, copy and visuals before design begins." },
    ],
    benefits: [
      "Your official logo, colours and fonts used consistently.",
      "Licensed music and stock only.",
      "Files delivered in the formats each platform requires.",
      "Two rounds of revisions included on each piece unless agreed otherwise.",
    ],
    process: [
      DISCOVERY,
      { title: "Brief", text: "Concept, message and formats agreed in a short written brief." },
      { title: "Design and edit", text: "First drafts delivered for feedback." },
      { title: "Revise and deliver", text: "Final files in all required sizes, ready to publish." },
    ],
    faqs: [
      { q: "What tools do you use?", a: "Canva, GIMP and DaVinci Resolve, among others. We choose tools that let you reuse and edit templates later." },
      { q: "Do you film videos?", a: "We work with footage you record. We can send a simple shot list so your recordings are easy to edit." },
      { q: "Can I get editable files?", a: "Yes. Canva templates and project files can be shared with you." },
    ],
    related: ["social-media-management", "meta-ads-management"],
  },
  {
    slug: "meta-ads-management",
    name: "Meta Ads Management",
    formService: "Meta Ads",
    metaTitle: "Meta Ads Management — Facebook and Instagram Advertising",
    metaDescription:
      "Facebook and Instagram ads management: campaign setup, audiences, creatives, Pixel tracking and transparent reporting. Ad spend stays in your account.",
    h1: "Facebook and Instagram ads managed with clear tracking",
    intro:
      "Meta Ads can put your offer in front of carefully chosen audiences on Facebook and Instagram. We plan, build and optimise campaigns in your own ad account, set up conversion tracking properly, and report results honestly.",
    problemsTitle: "Why Meta Ads often disappoint",
    problems: [
      "Boosted posts spend money without producing enquiries or sales.",
      "The Pixel or Conversions API is missing, so results cannot be measured.",
      "Ads send traffic to a generic homepage instead of a focused landing page.",
      "Creatives are not tested, so performance fades quickly.",
    ],
    offers: [
      { title: "Account and tracking setup", text: "Business Manager, ad account, Meta Pixel and conversion events configured." },
      { title: "Campaign strategy", text: "Objectives, audiences, budgets and funnel stages planned for your goal." },
      { title: "Creative and copy", text: "Ad variations designed and written for testing." },
      { title: "Landing pages", text: "Focused pages with enquiry forms and thank-you pages for accurate tracking." },
      { title: "Optimisation", text: "Regular review of audiences, placements and creatives." },
      { title: "Reporting", text: "Spend, results and cost per result from Ads Manager, explained plainly." },
    ],
    benefits: [
      "Ads run in your ad account; you pay Meta directly.",
      "Ad budgets are kept separate from our management fee.",
      "No campaign goes live without your written approval.",
      "We do not promise guaranteed leads or sales.",
    ],
    process: [
      DISCOVERY,
      { title: "Tracking and landing page", text: "Pixel, events and landing page checked before any spend." },
      { title: "Launch after approval", text: "Campaign plan and budget approved by you, then launched." },
      REPORT,
    ],
    faqs: [
      { q: "How much should I spend on ads?", a: "It depends on your market and goal. We recommend a test budget after the discovery call. Your ad spend is paid directly to Meta and is separate from our fee." },
      { q: "Can you guarantee a number of leads?", a: "No. Results depend on your offer, market, budget and landing page. We commit to careful setup, testing and transparent reporting." },
      { q: "Do I keep my ad account?", a: "Yes. Campaigns run in your own Business Manager and ad account, and you can remove our access at any time." },
    ],
    related: ["lead-generation", "creative-designing", "social-media-management"],
  },
  {
    slug: "lead-generation",
    name: "Lead Generation",
    formService: "Complete Digital Marketing",
    metaTitle: "Lead Generation Services — SEO, Ads and Landing Pages",
    metaDescription:
      "Inbound lead generation systems: landing pages, enquiry forms, SEO, Meta Ads and CRM tracking, so you can see where every enquiry comes from.",
    h1: "Lead generation systems that bring enquiries to you",
    intro:
      "A good lead generation system brings the right people to a focused page, makes it easy to enquire and records every enquiry with its source. We combine landing pages, SEO, ads and simple CRM tracking so you can see what works.",
    problemsTitle: "Lead generation gaps we close",
    problems: [
      "You rely on referrals or cold outreach and want a steadier flow of enquiries.",
      "You do not know which channel produced each enquiry.",
      "Enquiries arrive by email and some are never followed up.",
      "Landing pages do not match the ads that send traffic to them.",
    ],
    offers: [
      { title: "Landing pages and forms", text: "Offer-specific pages with validated forms and thank-you pages." },
      { title: "Inbound channels", text: "SEO, content, Meta Ads and Google Ads planned around your audience." },
      { title: "Tracking and attribution", text: "UTM parameters, GA4 events and Pixel events so each lead has a source." },
      { title: "Lead capture and CRM", text: "Every enquiry stored, prioritised and assigned for follow-up." },
      { title: "Follow-up workflows", text: "Acknowledgement emails and follow-up reminders, sent with consent." },
    ],
    benefits: [
      "Every enquiry is saved even if an email fails.",
      "Source and campaign recorded for each lead.",
      "Consent-based, compliant follow-up. No unsolicited bulk email.",
      "Reports built from verified data only.",
    ],
    process: [
      DISCOVERY,
      { title: "Offer and funnel", text: "Clarify the offer, audience and the path from first visit to enquiry." },
      { title: "Build and track", text: "Landing pages, forms, tracking and CRM set up and tested." },
      REPORT,
    ],
    faqs: [
      { q: "Is this cold outreach?", a: "No. We focus on inbound methods, where prospects find you through search, content and ads and choose to contact you." },
      { q: "Do you guarantee a number of leads?", a: "No. We build and improve the system and report honestly on what it produces." },
      { q: "Can you connect leads to my existing CRM?", a: "Often, yes, through official integrations or CSV export. We check what your CRM supports first." },
    ],
    related: ["meta-ads-management", "seo-services", "website-development"],
  },
];

export const LANDING_SERVICE_SLUGS = ["website-development", "seo-services", "social-media-management", "meta-ads-management", "ecommerce-development"];

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
