<template>
  <div class="docs-shell">
    <header class="docs-header">
      <router-link class="docs-brand" to="/docs/overview" aria-label="Buba Klub documentation home">
        <span class="docs-brand__mark" aria-hidden="true">BK</span>
        <span>
          <strong>Buba Klub</strong>
          <small>PROJECT DOCUMENTATION</small>
        </span>
      </router-link>
      <router-link class="docs-back-link" to="/">Back to website <span aria-hidden="true">↗</span></router-link>
    </header>

    <div class="docs-layout">
      <aside class="docs-sidebar" aria-label="Documentation">
        <p class="docs-sidebar__label">GUIDE</p>
        <nav class="docs-nav">
          <router-link
            v-for="item in docsNavigation"
            :key="item.path"
            :to="`/docs/${item.path}`"
            :aria-current="section === item.section ? 'page' : undefined"
            class="docs-nav__link"
          >
            <span class="docs-nav__dot" aria-hidden="true"></span>
            {{ item.label }}
          </router-link>
        </nav>
        <div class="docs-sidebar__note">
          <span class="docs-sidebar__note-mark" aria-hidden="true">i</span>
          Internal project guide
        </div>
      </aside>

      <main class="docs-content">
        <div class="docs-breadcrumb"><span>DOCS</span><span aria-hidden="true">/</span>{{ page.label }}</div>
        <article>
          <header class="docs-page-heading">
            <p class="docs-eyebrow">BUBA KLUB · ENGINEERING</p>
            <h1>{{ page.title }}</h1>
            <p class="docs-page-summary">{{ page.summary }}</p>
          </header>

          <section v-for="(block, index) in page.blocks" :key="block.title" class="docs-section">
            <div class="docs-section__heading">
              <span class="docs-section__number">{{ String(index + 1).padStart(2, '0') }}</span>
              <h2>{{ block.title }}</h2>
            </div>
            <p v-for="paragraph in block.paragraphs" :key="paragraph" class="docs-paragraph">{{ paragraph }}</p>
            <ul v-if="block.bullets" class="docs-list">
              <li v-for="bullet in block.bullets" :key="bullet">{{ bullet }}</li>
            </ul>
            <div v-if="block.links" class="docs-external-links">
              <a
                v-for="link in block.links"
                :key="link.href"
                class="docs-external-link"
                :href="link.href"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ link.label }} <span aria-hidden="true">↗</span>
              </a>
            </div>
            <pre v-if="block.code" class="docs-code"><code>{{ block.code }}</code></pre>
          </section>
        </article>

        <nav class="docs-page-nav" aria-label="Adjacent documentation pages">
          <router-link
            v-if="previousPage"
            class="docs-page-nav__item docs-page-nav__item--previous"
            :to="`/docs/${previousPage.path}`"
          >
            <small>PREVIOUS</small>
            <span aria-hidden="true">←</span> {{ previousPage.label }}
          </router-link>
          <router-link
            v-if="nextPage"
            class="docs-page-nav__item docs-page-nav__item--next"
            :to="`/docs/${nextPage.path}`"
          >
            <small>NEXT</small>
            {{ nextPage.label }} <span aria-hidden="true">→</span>
          </router-link>
        </nav>
        <footer class="docs-footer">Buba Klub Makedonija <span>·</span> Internal project docs</footer>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type DocsSection = 'overview' | 'setup' | 'devnotes' | 'system' | 'cred' | 'dev' | 'ci-cd'

type DocsBlock = {
  title: string
  paragraphs?: string[]
  bullets?: string[]
  links?: { label: string; href: string }[]
  code?: string
}

type DocsDocument = {
  section: DocsSection
  path: string
  label: string
  title: string
  summary: string
  blocks: DocsBlock[]
}

const props = defineProps<{ section: DocsSection }>()

const docsNavigation = [
  { section: 'overview', path: 'overview', label: 'Overview' },
  { section: 'setup', path: 'setup', label: 'Setup' },
  { section: 'devnotes', path: 'devnotes', label: 'Developer notes' },
  { section: 'system', path: 'system', label: 'System' },
  { section: 'cred', path: 'cred', label: 'Credentials' },
  { section: 'dev', path: 'dev', label: 'Developer' },
  { section: 'ci-cd', path: 'ci/cd', label: 'CI / CD' },
] as const

const documents: Record<DocsSection, DocsDocument> = {
  overview: {
    section: 'overview',
    path: 'overview',
    label: 'Overview',
    title: 'Project overview',
    summary: 'A practical map of the Beetle Club Macedonia website, its frontend, API, and media services.',
    blocks: [
      {
        title: 'What this project does',
        paragraphs: [
          'The website is the club’s public home for its heritage, events, photo gallery, membership information, and Volkswagen Beetle model experience.',
          'The repository contains two applications: a Vue single-page frontend at the repository root and a Next.js API in api-server/.',
        ],
      },
      {
        title: 'Technology at a glance',
        bullets: [
          'Frontend: Vue 3, TypeScript, Vue Router, and Vite.',
          'API: Next.js route handlers, deployed separately from the frontend.',
          'Media: Cloudinary album and photo delivery with generated image variants.',
          'Contact form: Cloudflare Turnstile verification followed by SMTP email delivery.',
        ],
      },
      {
        title: 'Where to start',
        bullets: [
          'Use Setup to install dependencies and configure local environment variables.',
          'Use Developer notes to find the frontend entry points and content modules.',
          'Use System for the request flow and API responsibilities.',
          'Use Credentials to learn how to request access without exposing secrets.',
          'Use Developer for project authorship and contact links.',
          'Use CI / CD for build, test, and deployment guidance.',
        ],
      },
    ],
  },
  setup: {
    section: 'setup',
    path: 'setup',
    label: 'Setup',
    title: 'Local and production setup',
    summary: 'Fork the repository, configure both applications, work locally in your IDE, and understand the production setup.',
    blocks: [
      {
        title: 'Requirements',
        bullets: [
          'Install Git, Node.js 22 or newer, npm, and Visual Studio Code (or another IDE).',
          'Request access to required service credentials from the club president or the previous developer; see Credentials.',
        ],
      },
      {
        title: 'Fork and clone',
        paragraphs: [
          'Open the project repository on GitHub and select Fork. Clone your fork, then open the cloned project folder in your IDE.',
        ],
        code: 'git clone https://github.com/<your-github-username>/buba-club-mkd.git\ncd buba-club-mkd\ncode .',
      },
      {
        title: 'Configure and install both apps',
        paragraphs: [
          'In the IDE terminal, copy each example file to the local-only environment filename. Fill in values only after receiving authorized credentials. Install frontend and API dependencies separately.',
        ],
        code: 'Copy-Item .env.example .env.local\nCopy-Item api-server\\.env.example api-server\\.env.local\nnpm ci\nPush-Location api-server\nnpm ci\nPop-Location',
      },
      {
        title: 'Run locally',
        paragraphs: [
          'Start the frontend and API in two separate IDE terminals. Keep both running while you work.',
        ],
        code: '# Terminal 1: from the project root\nnpm run dev\n\n# Terminal 2: from the project root\ncd api-server\nnpm run dev',
        bullets: [
          'Frontend: http://localhost:5173',
          'API: http://localhost:3000',
          'VITE_API_URL in the frontend local environment should point to http://localhost:3000.',
          'CORS_ALLOWED_ORIGIN in the API local environment should be http://localhost:5173.',
        ],
      },
      {
        title: 'Production setup',
        paragraphs: [
          'The frontend is built by GitHub Actions and uploaded to the cPanel website root over FTPS when changes are pushed to master. GitHub Actions needs the cPanel FTP secrets and frontend build variables listed in Credentials.',
          'The backend is a Vercel app using api-server/ as its project root. Configure its server-only environment variables in the Vercel project settings. Set CORS_ALLOWED_ORIGIN to the exact production frontend origin.',
          'The Vercel and cPanel settings are production-only; never copy production secret values into local example files or commit them.',
        ],
        bullets: [
          'Frontend host: cPanel; automated deployment workflow: .github/workflows/deploy-frontend.yml.',
          'Backend host: Vercel; project root: api-server/.',
        ],
      },
    ],
  },
  devnotes: {
    section: 'devnotes',
    path: 'devnotes',
    label: 'Developer notes',
    title: 'Developer notes',
    summary: 'The important places to make changes, and the conventions that keep the site’s content and routes consistent.',
    blocks: [
      {
        title: 'Frontend map',
        bullets: [
          'src/main.ts creates the Vue app, installs the router, and imports global styles.',
          'src/App.vue owns the shared public-site shell and route outlet.',
          'src/router/index.ts maps browser URLs to page components.',
          'src/pages/ contains route-level page components; src/components/ contains reusable UI.',
          'src/services_and_configuratables/ contains club content, translations, gallery requests, and shared configuration.',
        ],
      },
      {
        title: 'Content and language',
        paragraphs: [
          'Club-facing text is localized through translations.json and the translation state module. Keep language-specific strings together rather than scattering translations across components.',
          'Events, gallery, heritage, homepage, and social links each have focused configuration modules under src/services_and_configuratables/.',
        ],
      },
      {
        title: 'Gallery behavior',
        paragraphs: [
          'The frontend calls the API base URL configured by VITE_API_URL. Album and photo reads are cached in memory and session storage, and concurrent identical requests are shared.',
          'The API returns paginated Cloudinary photo results with thumbnail, medium, and original URLs. Use the cursor from nextCursor to request the next photo page.',
        ],
      },
      {
        title: 'Routing and UI',
        bullets: [
          'Use Vue Router links for internal navigation so the SPA does not reload.',
          'Keep docs routes out of the public navigation; they are reachable by direct URL.',
          'Preserve keyboard focus visibility, responsive layouts, and reduced-motion behavior when changing shared UI.',
        ],
      },
    ],
  },
  system: {
    section: 'system',
    path: 'system',
    label: 'System',
    title: 'System architecture',
    summary: 'A split frontend/API design keeps public UI concerns separate from media credentials and contact delivery.',
    blocks: [
      {
        title: 'Request flow',
        paragraphs: [
          'The Vue application is built as a static Vite bundle. Vue Router handles client-side pages using browser history, so the static host must serve index.html for application routes.',
          'The frontend requests gallery data and contact submissions from the separately hosted Next.js API. Set VITE_API_URL to the API origin at frontend build time.',
        ],
        code: 'Browser → Vue / Vite frontend\n  ├─ GET  /cloudinary                 → album folders\n  ├─ GET  /cloudinary/photos?folder=… → paginated image variants\n  └─ POST /contact                    → Turnstile verification → SMTP',
      },
      {
        title: 'Media delivery',
        paragraphs: [
          'The API uses server-side Cloudinary credentials to discover album folders and query photos. Photo responses include transformed thumbnail and medium URLs plus the original asset URL.',
          'Album and photo responses are cached by the API; the gallery service also caches successful responses in the browser for a short period.',
        ],
      },
      {
        title: 'Contact delivery',
        paragraphs: [
          'The contact endpoint validates submitted fields, verifies the Turnstile token with Cloudflare, then sends a message through the configured SMTP account. The secret key and SMTP credentials belong only in the API environment.',
        ],
      },
      {
        title: 'Cross-origin access',
        paragraphs: [
          'API responses include CORS headers. Set CORS_ALLOWED_ORIGIN to the precise deployed frontend origin; the default localhost origin is intended for local development.',
        ],
      },
    ],
  },
  cred: {
    section: 'cred',
    path: 'cred',
    label: 'Credentials',
    title: 'Credentials and environment',
    summary: 'Environment templates document required settings without containing real keys. Obtain access only from an authorized club contact.',
    blocks: [
      {
        title: 'How to request access',
        paragraphs: [
          'Ask the club president or contact the previous developer for credentials and access to Cloudinary, Cloudflare Turnstile, SMTP, cPanel, and the Vercel project. Do not put credentials in source code, commits, chat messages, or screenshots.',
          'The .env.example files contain placeholders only. Copy them to .env.local for local work, then add authorized values locally. .env.local files are ignored by Git.',
        ],
      },
      {
        title: 'Frontend: root .env.example',
        paragraphs: [
          'VITE_ values are compiled into the browser bundle and are public configuration, not private secrets. Use the site key from the authorized Turnstile configuration.',
        ],
        code: 'VITE_API_URL=http://localhost\nVITE_TURNSTILE_SITE_KEY=replace_with_turnstile_site_key',
      },
      {
        title: 'Backend: api-server/.env.example',
        paragraphs: [
          'These variables are read by the Next.js API. Cloudinary, Turnstile, and SMTP values are private and belong in api-server/.env.local locally or the Vercel project environment in production.',
        ],
        code: 'CLOUDINARY_CLOUD_NAME=replace_with_cloud_name\nCLOUDINARY_API_KEY=replace_with_api_key\nCLOUDINARY_API_SECRET=replace_with_api_secret\nCORS_ALLOWED_ORIGIN=http://localhost\nTURNSTILE_SECRET_KEY=replace_with_turnstile_secret\nSMTP_HOST=replace_with_smtp_host\nSMTP_PORT=\nSMTP_USER=replace_with_smtp_user\nSMTP_PASS=replace_with_smtp_password\nCONTACT_TO=replace_with_contact_recipient',
      },
      {
        title: 'Deployment-only GitHub settings',
        paragraphs: [
          'The frontend deploy workflow reads these from the repository Actions settings. Store the FTP connection values as GitHub Secrets and the Vite build values as GitHub Variables.',
        ],
        bullets: [
          'GitHub Secrets: CPANEL_FTP_SERVER, CPANEL_FTP_USERNAME, CPANEL_FTP_PASSWORD.',
          'GitHub Variables: VITE_API_URL, VITE_TURNSTILE_SITE_KEY.',
          'Vercel environment: backend variables listed in api-server/.env.example, with production values supplied by the authorized owner.',
        ],
      },
    ],
  },
  dev: {
    section: 'dev',
    path: 'dev',
    label: 'Developer',
    title: 'Developer and maintenance',
    summary: 'Project authorship and contact links for the website developer.',
    blocks: [
      {
        title: 'Developed and maintained by Dushko Sofronievski',
        links: [
          { label: 'Website: sofre.space', href: 'https://sofre.space' },
          { label: 'GitHub: Sofre', href: 'https://github.com/Sofre' },
        ],
      },
    ],
  },
  'ci-cd': {
    section: 'ci-cd',
    path: 'ci/cd',
    label: 'CI / CD',
    title: 'Build and deployment',
    summary: 'Build and verify each application independently, then deploy the static frontend and API to their configured hosts.',
    blocks: [
      {
        title: 'Build checks',
        paragraphs: ['Run these from the repository root to verify the frontend, then from api-server/ for API checks.'],
        code: 'npm run build\n\n# From api-server/\nnpm run lint\nnpm run build\nnpm run test:api',
      },
      {
        title: 'Frontend hosting',
        paragraphs: [
          'The frontend deployment is automated with GitHub Actions and FTPS to cPanel. A push to master runs npm ci, builds the root Vite app, and uploads dist/ to the configured website directory.',
          'The root public/.htaccess provides the Vue Router fallback for direct visits to routes such as /docs/setup. Check the Actions run for success after pushing.',
        ],
        bullets: [
          'GitHub Secrets: CPANEL_FTP_SERVER, CPANEL_FTP_USERNAME, CPANEL_FTP_PASSWORD.',
          'GitHub Variables: VITE_API_URL, VITE_TURNSTILE_SITE_KEY.',
          'Set server-dir to ./ when the FTP account already starts in the website document root; confirm the destination in cPanel.',
        ],
      },
      {
        title: 'API hosting',
        paragraphs: [
          'The backend is a separate Vercel app with api-server/ as its project root. Configure backend environment variables in the Vercel project settings; Vercel handles deployment for the connected project.',
          'Set CORS_ALLOWED_ORIGIN to the exact frontend origin so browser requests are accepted.',
        ],
      },
      {
        title: 'Post-deploy smoke test',
        paragraphs: [
          'The API includes a script that checks CORS preflight and album/photo responses. Run it against the deployed API with the expected frontend origin.',
        ],
        code: '$env:API_BASE_URL = "https://your-api-host"\n$env:API_TEST_ORIGIN = "https://your-frontend-host"\nnpm run test:api',
      },
      {
        title: 'Deployment credentials',
        paragraphs: [
          'Ask the club president or contact the previous developer for deployment access. See Credentials for the required variable names and safe storage locations.',
        ],
      },
    ],
  },
}

const page = computed(() => documents[props.section] ?? documents.overview)
const currentIndex = computed(() => docsNavigation.findIndex((item) => item.section === props.section))
const previousPage = computed(() => docsNavigation[currentIndex.value - 1])
const nextPage = computed(() => docsNavigation[currentIndex.value + 1])
</script>
