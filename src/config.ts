export const SITE_NAME = "Agentforce Hub";
export const SITE_DOMAIN = "agentforce.mysalesforce.in";
export const SITE_URL = `https://${SITE_DOMAIN}`;
export const SITE_DESCRIPTION = "The premier community-driven documentation portal, prompt library, action recipes, architecture patterns, and interview preparation guides for Salesforce Agentforce.";

// Navigation Menu Config
export const NAV_ITEMS = [
  { label: "Learn", href: "/tutorials/getting-started" },
  { label: "Tutorials", href: "/tutorials" },
  { label: "Architecture", href: "/architecture" },
  { label: "Prompt Library", href: "/prompts" },
  {
    label: "Actions",
    href: "/actions",
    children: [
      { label: "MCP", href: "/actions?tag=MCP" },
      { label: "Flow", href: "/actions?tag=Flow" },
      { label: "Apex", href: "/actions?tag=Apex" },
    ]
  },
  {
    label: "Interview",
    href: "/interview-questions",
    children: [
      { label: "Interview Questions", href: "/interview-questions" },
      { label: "Architect Guides", href: "/interview" },
    ]
  },
  { label: "Release Notes", href: "/releases" },
  { label: "Resources", href: "/about#resources" },
  { label: "Blog", href: "/blog" },
];

// Footer Config
export const FOOTER_LINKS = {
  categories: [
    { label: "Agent Builder", href: "/tags/agent-builder" },
    { label: "Prompt Builder", href: "/tags/prompt-builder" },
    { label: "Atlas Reasoning Engine", href: "/tags/atlas" },
    { label: "Model Context Protocol", href: "/tags/mcp" },
    { label: "Data Cloud Integrations", href: "/tags/data-cloud" },
    { label: "Custom Apex Actions", href: "/tags/apex" }
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Contact Us", href: "/contact" },
    { label: "Contributors", href: "/contributors" },
    { label: "RSS Feed", href: "/rss.xml" },
    { label: "Sitemap", href: "/sitemap-index.xml" }
  ],
  socials: {
    github: "https://github.com/agentforce-hub",
    twitter: "https://twitter.com/agentforce_hub",
    linkedin: "https://linkedin.com/company/agentforce-hub"
  }
};

// Giscus Comments Configuration
export const GISCUS_CONFIG = {
  repo: "agentforce-hub/discussions",
  repoId: "R_kgDON-placeholder",
  category: "Announcements",
  categoryId: "DIC_kwDON-placeholder",
  mapping: "pathname",
  strict: "1",
  reactionsEnabled: "1",
  emitMetadata: "0",
  inputPosition: "bottom",
  theme: "preferred_color_scheme",
  lang: "en",
  loading: "lazy"
};

// Newsletter Configuration (Mailchimp Embed Post URL)
export const MAILCHIMP_ACTION_URL = "https://mysalesforce.us21.list-manage.com/subscribe/post?u=placeholder_u&id=placeholder_id";

// Analytics Configuration
export const GOOGLE_ANALYTICS_ID = "G-P8H90Q0LFL"; // Replace with your GA4 ID
export const GOOGLE_SEARCH_CONSOLE_ID = "gsc-verification-placeholder-string";
export const MICROSOFT_CLARITY_ID = "clarity-placeholder-id";

// Default Authors
export const DEFAULT_AUTHOR = {
  name: "Salesforce Agentforce Experts",
  avatar: "/images/authors/agentforce-expert.webp",
  bio: "Salesforce certified Technical Architects, developers, and AI enthusiasts driving Agentforce innovations.",
  twitter: "agentforce_hub"
};
