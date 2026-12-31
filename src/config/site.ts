export const siteName = "GLF Analytics";
export const siteUrl = "https://glfanalytics.com";
// S36 (9/30/26): the hero line and the hero paragraph, cut to fit a search
// result (title 60 characters, description 160, no comma in a title).
export const defaultTitle = "GLF Analytics | The data and the tech behind growing brands";
// S46 (12/30/26): the facts a searcher's AI answer used for this practice (data
// analytics, eCommerce, AI integration, Los Angeles, growing brands and enterprise
// teams) now sit in the two sentences machines read. The hero is untouched.
// Before: "Gabriel Freeman helps brands grow by turning messy data into strategic
// recommendations. Reporting since 2017, plus marketing, websites and AI workflows."
export const defaultDescription =
  "Data analytics, eCommerce and AI integration consulting in Los Angeles. Gabriel Freeman has built reporting for growing brands and enterprise teams since 2017.";

export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/gabriel-freeman-47b80389/",
  substack: "https://glfanalytics.substack.com"
};

// S37 (10/1/26): the other places that are this same practice, for the
// Organization's sameAs in JsonLd.astro (the Person keeps LinkedIn and the
// newsletter). birthday-cards.ai is a product, not the same entity, so it is
// tied in on its case study instead (an `about` node with the Person as creator).
export const orgSameAs = [socialLinks.linkedin, socialLinks.substack, "https://glf-ai.com", "https://github.com/GLF-Analytics"];
export const personSameAs = [socialLinks.linkedin, socialLinks.substack, "https://medium.com/@gabe_freeman21"];

// S37 (10/1/26): his own properties. A link to one of these opens with rel
// "noopener" so that site's analytics sees glfanalytics.com as the referrer;
// every other outside link keeps "noreferrer".
const OWN_HOSTS = ["birthday-cards.ai", "glf-ai.com", "custom-cards.ai"];
export const outboundRel = (url: string): "noopener" | "noreferrer" => {
  try {
    return OWN_HOSTS.includes(new URL(url).host.replace(/^www\./, "")) ? "noopener" : "noreferrer";
  } catch {
    return "noreferrer";
  }
};

export const orgInfo = {
  name: "GLF Analytics",
  legalName: "GLF Analytics",
  logo: "/images/glf-logo.png",
  email: "gabrielf@glfanalytics.com",
  founder: "Gabriel Freeman",
  // S37: the practice in one sentence (also the opening line of /llms.txt) and the year it started.
  // S46 (12/30/26), before: "GLF Analytics is Gabriel Freeman's practice in Los Angeles, independent since 2021."
  description:
    "GLF Analytics is an independent data analytics, eCommerce and AI integration consulting practice in Los Angeles. Gabriel Freeman has done this work since 2017 and the practice has been independent since 2021.",
  foundingDate: "2021",
  address: {
    city: "Los Angeles",
    region: "CA",
    country: "US"
  }
};

// S46 (12/30/26): where the practice works, for the ProfessionalService and the
// service pages' schema. Los Angeles and Southern California in person, the
// rest of the country remotely.
export const areaServed = [
  { "@type": "City", name: "Los Angeles" },
  { "@type": "AdministrativeArea", name: "Southern California" },
  { "@type": "Country", name: "United States" }
];

export const bcStatsSource = {
  label: "Vercel Web Analytics on birthday-cards.ai",
  productUrl: "https://www.birthday-cards.ai",
  launchMonth: "March 2026",
  // Search landing pages on the product, written as a word. The rule (S40, 10/20/26; S41, 11/17/26):
  // every URL in the live https://www.birthday-cards.ai/sitemap.xml minus the home page
  // and the eight utility pages (about, contact, faq, gallery, how-to-print, privacy,
  // stats, terms; terms joined with credits, 11/3/26). Counted 12/29/26 = 43 (52 URLs; was 40 on 12/15, 35 on 11/25, 34 on 11/17, 28 on 10/20). Recount at each refresh; this is the ONE home of
  // the number (the case study bullet carries no count).
  seoPages: "Forty-three"
};
