/*
  The service pages (S46, 12/30/26): one object per page, rendered by
  src/components/ServicePage.astro. Edit words here only.

  Voice: "I" (the glfanalytics.com register): plain nouns, no prices, no em or
  en dashes, no exclamation points, no credibility labels, no comma in a title,
  a heading or a question. Every fact about client work is one this site
  already states (the case studies, the long list, the four cards on the
  homepage). The construction client is never named.

  scripts/og-cards.mjs reads slug, eyebrow, title and summary from this file as
  text, in that order, each on its own line in double quotes. Keep that shape.
  A text change to one of those four means `npm run og -- <slug>`.
*/

export type ServiceLink = { href: string; label: string; line: string; external?: boolean };
export type ServiceSection = { heading: string; intro?: string; items: string[] };

export type Service = {
  slug: string;
  eyebrow: string;
  /** The h1 and the search title (the layout adds " | GLF Analytics"; 60 characters in all). */
  title: string;
  /** One sentence for the share image and the lede's first line. */
  summary: string;
  /** The search description, 50 to 160 characters. */
  description: string;
  lede: string;
  /** schema.org serviceType and audience, plain nouns. */
  serviceType: string;
  audience: string[];
  what: ServiceSection;
  extra?: ServiceSection;
  how: { heading: string; steps: { name: string; text: string }[] };
  work: { heading: string; links: ServiceLink[] };
  tools: string[];
  also: { heading: string; links: ServiceLink[] };
  faq: { q: string; a: string }[];
};

/** The four steps are the same on every service page (the /contact FAQ says the same thing in one answer). */
const steps = [
  { name: "Exploration", text: "I map how the business runs today and where the friction is." },
  { name: "A short ranked list", text: "I rank the few things worth building first." },
  { name: "The build", text: "I build on the tools the team already has where that is possible." },
  { name: "The hand over", text: "The team is trained to run it. You keep the code, the runbook and the accounts." }
];

export const services: Service[] = [
  {
    slug: "ai-integration-consulting",
    eyebrow: "AI integration",
    title: "AI integration consulting in Los Angeles",
    summary: "AI integration consulting for brands, restaurant groups and startups. I build the tools and train the people who use them.",
    description:
      "AI integration consulting in Los Angeles for brands, restaurant groups and startups: workflow audits, custom tools, team training and human review.",
    lede: "I help brands, restaurant groups and startups decide where AI fits in their work and where it does not. Then I build the tools and train the people who use them. At a construction management company in LA, hours went to formatting and re-typing reports. Now an employee submits a short form, attaches a contractor PDF and gets back a branded weekly report. I am an AI integration consultant based in Los Angeles.",
    serviceType: "AI integration consulting",
    audience: ["Consumer brands", "Restaurant groups", "Startups", "Construction management firms"],
    what: {
      heading: "What the work covers",
      items: [
        "An audit of the workflows the team runs today and a ranked plan for the AI tools that fit them",
        "AI automation such as report and document generators, built on Power Automate and the Claude API",
        "Company data people can question in plain language",
        "Team training and a prompt library the team maintains. One company's library has fifteen prompts on five shelves.",
        "A named human reviewer on every workflow and a strict QA protocol",
        "Custom tools and full products built with Claude Code, like birthday-cards.ai"
      ]
    },
    how: {
      heading: "How it runs",
      steps: [
        { name: "Exploration", text: "I map how the business runs today and where the friction is." },
        { name: "A short ranked list", text: "I rank the few workflows worth building first." },
        { name: "The build", text: "I build on tools the team already has where that is possible and train the people who will use them." },
        { name: "The hand over", text: "The team runs the tools and maintains the prompt library. You keep the code, the runbook and the accounts." }
      ]
    },
    work: {
      heading: "Work like this",
      links: [
        {
          href: "/construction-ai-integration",
          label: "AI for construction management",
          line: "A weekly report generator and a bid comparison tool for a construction management company in LA. One review showed a $1.3M headline gap between two bids was misleading. Eight rounds of training. The whole team was prompting by month four."
        },
        {
          href: "/birthday-cards",
          label: "birthday-cards.ai",
          line: "An AI card generator I designed and built with Claude Code. Every page and button is measured, and rate limits and spend caps stop a traffic spike from running up the bill."
        },
        {
          href: "/everything#bartaco",
          label: "bartaco",
          line: "An AI-assisted creative workflow turns a concept into a finished Klaviyo campaign. Regional managers question a knowledge base directly in Claude."
        }
      ]
    },
    tools: ["Claude", "Claude Code", "Claude API", "Microsoft 365 Copilot", "Power Automate", "Azure Document Intelligence", "OpenAI", "Gemini", "Python"],
    also: {
      heading: "Related",
      links: [
        {
          href: "https://glf-ai.com",
          label: "AI for construction management at glf-ai.com",
          line: "The construction practice has its own site: in-person training and a 90-day integration for construction management firms.",
          external: true
        },
        {
          href: "/using-data-to-build-with-ai",
          label: "Using data to build with AI",
          line: "How a product built with AI runs on its own numbers."
        },
        {
          href: "/data-warehouse-consulting",
          label: "Data warehouse and reporting consulting",
          line: "The warehouse and reporting that AI answers are drawn from."
        }
      ]
    },
    faq: [
      {
        q: "What does an AI integration consultant do",
        a: "I look at how a team works and pick the few workflows where AI saves time. I build the tools for those and train the people who use them. The work ends with tools the team runs on its own."
      },
      {
        q: "Do you work with companies outside Los Angeles",
        a: "Yes. I am based in Los Angeles and work with teams in Southern California and across the United States."
      },
      {
        q: "Does the team have to learn new software",
        a: "At a construction management company in LA the report generator runs on Power Automate, the Claude API and Azure Document Intelligence. There was no new software for the team to learn."
      },
      {
        q: "How long does AI integration take",
        a: "At a construction management company in LA the whole team was prompting by month four."
      },
      {
        q: "Which AI tools do you work with",
        a: "I work with Claude, Claude Code and the Claude API, with Microsoft 365 Copilot and Power Automate, and with the OpenAI and Gemini models. I start from what the team already pays for and add a tool only when the team needs it."
      },
      {
        q: "How do you keep company data private",
        a: "I ask where the data goes before anything else. If a tool cannot answer that cleanly I do not recommend it."
      },
      {
        q: "Do you work with construction firms",
        a: "Yes. That practice has its own site at glf-ai.com, with in-person AI training for construction management firms in Los Angeles and Southern California."
      }
    ]
  },
  {
    slug: "data-warehouse-consulting",
    eyebrow: "Data infrastructure",
    title: "Data warehouse and reporting consulting",
    summary: "Data warehouse consulting for growing brands. I build the BigQuery warehouse and the reporting the whole team works from.",
    description:
      "Data warehouse consulting for growing brands: BigQuery and SQL builds, GA4 tagging, dashboards and forecasting, so the team reports from one set of numbers.",
    lede: "Data warehouse consulting for growing brands. I build the warehouse, most often on BigQuery, and the reporting a business runs on. The sources get connected and an order or a customer means the same thing in every report. The team gets dashboards it uses for daily decisions.",
    serviceType: "Data warehouse and reporting consulting",
    audience: ["Consumer brands", "eCommerce and DTC brands", "Restaurant groups", "Startups", "Enterprise brand teams"],
    what: {
      heading: "What the work covers",
      items: [
        "A SQL warehouse set up with the sources connected, most often on BigQuery",
        "Tagging and analytics in GA4 and Google Tag Manager and a semantic layer on top",
        "Dashboards in Looker Studio or Google Sheets",
        "Forecasting models, from inventory projections to demand for new products",
        "The warehouse connected to AI for questions in plain language",
        "Training so the team runs it on its own"
      ]
    },
    extra: {
      heading: "For eCommerce and DTC brands",
      items: [
        "GA4 and Google Tag Manager set up from day one of a store launch",
        "Email, loyalty and point of sale in place at the start",
        "A warehouse the brand teams report from across more than one brand"
      ]
    },
    how: { heading: "How it runs", steps },
    work: {
      heading: "Work like this",
      links: [
        {
          href: "/unilever",
          label: "Unilever",
          line: "A BigQuery warehouse for Liquid I.V. and Onnit built in four months. It became the source of truth for decisions at Unilever corporate."
        },
        {
          href: "/ucan",
          label: "UCAN",
          line: "A data stack on BigQuery with Looker Studio and Google Sheets. Automated performance reports the team used for daily decisions."
        },
        {
          href: "/gotham-goods",
          label: "Gotham Goods",
          line: "GA4, Google Tag Manager and Klaviyo email set up from day one of a custom eCommerce launch."
        },
        {
          href: "/everything",
          label: "The long list",
          line: "As the first data hire at Your Super I built the warehouse and forecasting as revenue passed $60 million. For Super Teeth I built a complete database and reporting system in six weeks."
        }
      ]
    },
    tools: ["BigQuery", "Snowflake", "SQL", "Looker Studio", "Tableau", "Google Sheets", "GA4", "Google Tag Manager", "Python"],
    also: {
      heading: "Related",
      links: [
        {
          href: "/design-your-data-warehouse",
          label: "Design your data warehouse",
          line: "A free tool. Answer ten questions and get a warehouse and reporting stack with the monthly cost at list price."
        },
        {
          href: "/ai-integration-consulting",
          label: "AI integration consulting in Los Angeles",
          line: "Once the numbers are in one place a team can ask them questions in plain language."
        }
      ]
    },
    faq: [
      {
        q: "Does a small business need a data warehouse",
        a: "Not always. If one system's own reports answer the questions then stay there. A warehouse is worth the cost when the same number has to come from two or more systems such as orders, ads and email and the reports do not agree."
      },
      {
        q: "Which data warehouse do you build on",
        a: "I build on BigQuery most often and have worked in Snowflake. The reporting on top is usually Looker Studio or Google Sheets, and I have also built in Tableau. The free planner on this site compares the options with list prices."
      },
      {
        q: "How long does a data warehouse build take",
        a: "It depends on how many sources there are. A complete database and reporting system for one brand took six weeks. A warehouse for two brands inside an enterprise took four months."
      },
      {
        q: "Who owns the data warehouse after the build",
        a: "You do. The code, the runbook and the accounts are yours and the team is trained to run it."
      },
      {
        q: "Can the team ask the data questions in plain language",
        a: "Yes. Once the definitions are settled the warehouse can be connected to AI so people ask questions in their own words. A person still checks the answers that matter."
      }
    ]
  }
];

export const service = (slug: string): Service => {
  const s = services.find((x) => x.slug === slug);
  if (!s) throw new Error(`[services] no service "${slug}" in src/data/services.ts`);
  return s;
};

/** Title and description for /llms.txt, from the page's own meta. */
export const serviceMeta = (slug: string) => ({ title: service(slug).title, description: service(slug).description });
