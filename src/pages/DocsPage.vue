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

type DocsSection = 'overview' | 'setup' | 'devnotes' | 'system' | 'ci-cd'

type DocsBlock = {
  title: string
  paragraphs?: string[]
  bullets?: string[]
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
          'Use CI / CD for build, test, and deployment guidance.',
        ],
      },
    ],
  },
  setup: {
    section: 'setup',
    path: 'setup',
    label: 'Setup',
    title: 'Local setup',
    summary: 'Install the frontend and API dependencies, configure local environment variables, then run each application.',
    blocks: [
      {
        title: 'Requirements',
        bullets: [
          'Use a current Node.js release supported by the installed Vite and Next.js versions.',
          'Install dependencies independently in the repository root and api-server/.',
          'Cloudinary, Turnstile, and SMTP credentials are only needed for the corresponding live API features.',
        ],
      },
      {
        title: 'Install and run',
        paragraphs: ['Run the frontend and API in separate terminals.'],
        code: 'npm install\nnpm run dev\n\n# In another terminal\ncd api-server\nnpm install\nnpm run dev',
      },
      {
        title: 'Frontend environment',
        paragraphs: [
          'Create a root .env.local file for Vite values. The gallery and contact form use VITE_API_URL; without it, the frontend targets the local API at http://localhost:3000.',
          'The membership/contact form also reads VITE_TURNSTILE_SITE_KEY in the browser. VITE_ variables are public client configuration—never put secrets in them.',
        ],
        code: 'VITE_API_URL=http://localhost:3000\nVITE_TURNSTILE_SITE_KEY=your-turnstile-site-key',
      },
      {
        title: 'API environment',
        paragraphs: [
          'Create api-server/.env.local for server-only settings. Keep all credentials out of source control and configure the same values in the API hosting environment.',
        ],
        bullets: [
          'Cloudinary: CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET.',
          'CORS: CORS_ALLOWED_ORIGIN should be the exact browser origin, including scheme and hostname.',
          'Contact form: TURNSTILE_SECRET_KEY, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS; CONTACT_TO is optional and defaults to SMTP_USER.',
        ],
      },
      {
        title: 'Local URLs',
        bullets: [
          'Frontend: http://localhost:5173',
          'API: http://localhost:3000',
          'Gallery albums: GET /cloudinary',
          'Gallery photos: GET /cloudinary/photos?folder=…',
          'Contact form: POST /contact',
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
          'The project README identifies GOHost/cPanel as the frontend host. Build the root Vite project and publish the generated dist/ output.',
          'The public/.htaccess fallback serves index.html for paths that do not match a static file, which is required for direct visits to Vue Router routes such as /docs/setup.',
          'Set VITE_API_URL and VITE_TURNSTILE_SITE_KEY in the frontend build environment before building.',
        ],
      },
      {
        title: 'API hosting',
        paragraphs: [
          'The project README identifies Vercel as the API host. Configure the API project to use api-server/ as its project root, provide the server environment variables there, and deploy the Next.js application.',
          'The root vercel.json includes rewrites for the frontend SPA routes. Keep route fallbacks aligned with Vue Router routes if the frontend is served through Vercel.',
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
        title: 'Automation status',
        paragraphs: [
          'A GitHub Actions workflow builds the frontend and deploys dist/ to cPanel when changes are pushed to master. The API is deployed separately through Vercel.',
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
