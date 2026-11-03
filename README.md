# Agentforce Hub 🚀

**Agentforce Hub** (`agentforce.mysalesforce.in`) is a community-driven technical documentation portal, prompt library, action recipe catalog, and preparation hub for Salesforce Agentforce developers and technical architects.

Built for speed, aesthetics, and clean readability, the portal utilizes **Astro**, **Tailwind CSS v4**, **TypeScript**, **MDX**, **Shiki**, and client-side fuzzy search indexing. It compiles into a blazing-fast static website designed to achieve 100/100 Google Lighthouse scores.

---

## 🏗️ Architecture & Stack

- **Framework**: Astro (Static site output)
- **Styling**: Tailwind CSS v4 (embedded theme variables in `src/styles/global.css`)
- **Content Engine**: MDX & Astro Content Layer (configured in `src/content.config.ts` using the new glob loader)
- **Syntax Highlighting**: Shiki (custom code frame component in `src/components/mdx/Pre.astro`)
- **Fuzzy Search**: Instant, keyboard-navigated client-side fuzzy search (triggered via `CMD+K`, powered by custom JSON indexing in `src/pages/search-index.json.ts`)
- **Diagrams**: Client-side lazy-loaded Mermaid.js rendering (zero-performance impact on standard prose pages)
- **Comments**: Giscus (GitHub Discussions-backed threads)
- **Analytics**: Google Analytics 4 (GA4), Microsoft Clarity, Google Search Console

---

## 📂 Project Directory Structure

```text
/
├── public/                  # Static assets (favicons, robots.txt, default avatars)
├── src/
│   ├── components/
│   │   ├── mdx/             # MDX customization components (Pre.astro code blocks)
│   │   ├── Header.astro     # Sticky glassmorphism header, theme toggle, mobile drawer
│   │   ├── Footer.astro     # Categories, site map links, Mailchimp newsletter form
│   │   └── SearchModal.astro# Accessible search overlay (CMD+K, arrow key navigation)
│   ├── content/             # Structured content directories (MDX files)
│   │   ├── actions/         # Tool configurations (MCP, Apex, Flow recipes)
│   │   ├── architecture/    # High-level architecture designs (Atlas reasoning loops)
│   │   ├── interview/       # Technical QA prep blueprints
│   │   ├── prompts/         # Salesforce Prompt Builder templates
│   │   ├── releases/        # Sandbox version release notes
│   │   └── tutorials/       # Hands-on developer guides
│   ├── layouts/
│   │   ├── BaseLayout.astro # Core HTML layout, script theme blocker, SEO tags, analytics
│   │   └── ArticleLayout.astro # Blog style layout, TOC, FAQs, related posts, Giscus, share
│   ├── pages/
│   │   ├── [collection]/    # Static routes and listings for tutorials, prompts, actions, etc.
│   │   ├── search-index.json.ts # Search index generator API endpoint
│   │   ├── rss.xml.ts       # RSS feed generator API endpoint
│   │   ├── about.astro      # Static details page
│   │   ├── contact.astro    # Contact page with success confirmations
│   │   ├── contributors.astro # Developer bios and contribution credits
│   │   └── 404.astro        # Grounded error page
│   ├── styles/
│   │   └── global.css       # Core Tailwind CSS imports, theme variables, scrollbar customizes
│   ├── content.config.ts    # Astro Content Layer configuration (glob loaders, Zod schemas)
│   └── config.ts            # Navigation links, analytics credentials, Giscus settings
├── astro.config.mjs         # Integrations (MDX, Sitemap) and site configs
├── Dockerfile               # Multi-stage production container setup (Node -> Nginx Alpine)
├── nginx.conf               # Custom Nginx configs (clean URLs, error pages, asset caching)
├── docker-compose.yml       # Docker compose build instructions
└── tsconfig.json            # Strict TypeScript compiler options & directory path aliases
```

---

## 🧞 Local Commands

Execute the following commands in the workspace root:

| Command | Action |
| :--- | :--- |
| `npm install` | Installs dependencies |
| `npm run dev` | Runs Astro development server locally (`localhost:4321`) |
| `npm run build` | Compiles production assets into `/dist` (HTML, sitemaps, index files) |
| `npm run preview` | Runs a local server to preview the built production output |

---

## 🛠️ Configuration Settings

Customize website configurations directly in `src/config.ts`:

- **Giscus Comments**: Configure `GISCUS_CONFIG` with your GitHub repo details to route conversations.
- **Newsletter**: Overwrite `MAILCHIMP_ACTION_URL` with your Mailchimp Form action POST endpoint.
- **Analytics & GSC**: Overwrite `GOOGLE_ANALYTICS_ID`, `GOOGLE_SEARCH_CONSOLE_ID`, and `MICROSOFT_CLARITY_ID`.
- **Default Author**: Change the default writer profile credentials.

---

## 🐳 Docker Deployment

The application includes a production-ready, multi-stage `Dockerfile` which compiles static assets and serves them via Nginx Alpine with custom redirect and caching headers.

### Run with Docker Compose

1. Compile and start the service in background mode:
   ```bash
   docker compose up -d --build
   ```
2. Access the running application at `http://localhost:8080`.
3. To stop the container:
   ```bash
   docker compose down
   ```
