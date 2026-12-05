// Blog posts. Body uses a tiny block format so no Markdown dependency is needed.
export type Block = { h2: string } | { h3: string } | { p: string } | { ul: string[] };
export type Post = { slug: string; title: string; description: string; date: string; category: string; readMins: number; body: Block[] };

export const POSTS: Post[] = [
  {
    slug: "website-checklist-before-running-ads",
    title: "12 website checks to make before you spend money on ads",
    description: "A practical checklist for small businesses: speed, tracking, landing pages and forms to fix before launching Google or Meta ads.",
    date: "2026-12-05",
    category: "Website improvement",
    readMins: 6,
    body: [
      { p: "Advertising sends paid visitors to your website. If the site is slow, confusing or cannot record enquiries, you pay for clicks that never turn into customers. Work through these checks first." },
      { h2: "Speed and mobile" },
      { ul: [
        "Test your landing page with Google PageSpeed Insights on mobile and fix the largest issues it lists, usually oversized images and heavy scripts.",
        "Open the page on a real phone. Can you read the headline and see the main button without zooming?",
        "Remove pop-ups that cover the page on mobile.",
      ] },
      { h2: "Message and landing page" },
      { ul: [
        "Send each ad to a page about that exact offer, not your homepage.",
        "Make the headline match the ad's promise, in the customer's words.",
        "Show who you serve, where, and what happens after someone enquires.",
        "Add proof you can genuinely back up: certifications, real client logos with permission, or published reviews. Never invent testimonials.",
      ] },
      { h2: "Forms and follow-up" },
      { ul: [
        "Submit your own form. Does the enquiry arrive, and is it stored somewhere other than an inbox?",
        "Ask only for the information you need to reply well.",
        "Show a clear thank-you message and tell people when you will reply.",
      ] },
      { h2: "Tracking" },
      { ul: [
        "Set up Google Analytics 4 and mark form submissions as key events.",
        "Install the Meta Pixel if you will run Facebook or Instagram ads, and test the Lead event.",
        "Use UTM parameters on every ad link so you can see which campaign produced each enquiry.",
      ] },
      { p: "Once these basics are in place, a modest test budget will tell you far more about what works. If you would like a second pair of eyes, book a free consultation and we will review your landing page with you." },
    ],
  },
  {
    slug: "technical-seo-basics-for-small-business",
    title: "Technical SEO basics every small business website needs",
    description: "Sitemaps, robots.txt, page titles, canonical tags, structured data and Search Console explained in plain English.",
    date: "2026-12-05",
    category: "SEO tutorials",
    readMins: 7,
    body: [
      { p: "Technical SEO makes sure search engines can find, understand and trust your pages. You do not need to be a developer to check the basics." },
      { h2: "1. Set up Google Search Console" },
      { p: "Search Console is free and shows which searches show your site, which pages are indexed and what errors Google found. Verify your domain and keep the account in your own name." },
      { h2: "2. Submit an XML sitemap" },
      { p: "A sitemap lists the pages you want indexed. Most platforms generate one at /sitemap.xml. Submit it in Search Console under Sitemaps." },
      { h2: "3. Check robots.txt" },
      { p: "Visit yourdomain.com/robots.txt. It should not block important pages, and it can point to your sitemap. A single wrong line can hide a whole site." },
      { h2: "4. Write unique titles and descriptions" },
      { ul: [
        "Each page needs its own title that says what the page is about.",
        "Meta descriptions do not directly affect rankings but influence whether people click.",
        "Avoid copying the same title across many pages.",
      ] },
      { h2: "5. Use canonical tags" },
      { p: "A canonical tag tells search engines which URL is the main version of a page. It prevents duplicates, such as tracking-parameter URLs, from competing with each other." },
      { h2: "6. Add structured data" },
      { p: "Structured data (schema.org) describes your business, services, products and FAQs in a format search engines read. Test it with Google's Rich Results Test." },
      { h2: "7. Fix broken links and redirect old URLs" },
      { p: "After a redesign, set up 301 redirects from old URLs to the closest new page. Check Search Console for 404 errors regularly." },
      { h2: "8. Watch Core Web Vitals" },
      { p: "Core Web Vitals measure loading, responsiveness and visual stability. Search Console reports them for real visitors. Compress images, limit third-party scripts and reserve space for images to avoid layout shifts." },
      { p: "Want help with any of these? Our technical SEO service covers audits and implementation." },
    ],
  },
  {
    slug: "how-to-plan-a-month-of-social-media-content",
    title: "How to plan a month of social media content in one afternoon",
    description: "A simple system for content pillars, a monthly calendar, reusable templates and an approval workflow for small teams.",
    date: "2026-12-05",
    category: "Social media tips",
    readMins: 5,
    body: [
      { p: "Consistency matters more than volume. A simple monthly plan stops the daily scramble for ideas and keeps your brand recognisable." },
      { h2: "Choose three to five content pillars" },
      { p: "Pillars are recurring themes, for example: education (tips and how-tos), proof (projects you can share with permission), behind the scenes, offers, and answers to common questions." },
      { h2: "Pick a realistic frequency" },
      { p: "Three good posts a week beats seven rushed ones. Decide what you can sustain for three months." },
      { h2: "Build the calendar" },
      { ul: [
        "List dates for the month and assign a pillar to each slot.",
        "Add relevant dates for your audience's country, such as holidays and industry events.",
        "Write a one-line idea for each post, then draft captions in a batch.",
      ] },
      { h2: "Use templates" },
      { p: "Create a few branded templates in Canva for tips, quotes and announcements. Templates speed up design and keep colours and fonts consistent." },
      { h2: "Add an approval step" },
      { p: "Before scheduling, have one person check facts, spelling and brand tone. Never publish claims you cannot support." },
      { h2: "Review monthly" },
      { p: "Look at saves, shares, profile visits and website clicks in each platform's insights. Keep what works and drop what does not." },
    ],
  },
];

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}
