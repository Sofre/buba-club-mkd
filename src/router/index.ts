import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../pages/HomePage.vue'
import EventsPage from '../pages/EventsPage.vue'
import EventDetailPage from '../pages/EventDetailPage.vue'
import GalleryPage from '../pages/GalleryPage.vue'
import HeritagePage from '../pages/HeritagePage.vue'
import ModelBeetlePage from '../pages/ModelBeetlePage.vue'
import TermsAndRulesPage from '../pages/TermsAndRulesPage.vue'
import DocsPage from '../pages/DocsPage.vue'

const routes = [
  { path: '/docs', redirect: '/docs/overview' },
  { path: '/docs/overview', name: 'docs-overview', component: DocsPage, props: { section: 'overview' } },
  { path: '/docs/setup', name: 'docs-setup', component: DocsPage, props: { section: 'setup' } },
  { path: '/docs/devnotes', name: 'docs-devnotes', component: DocsPage, props: { section: 'devnotes' } },
  { path: '/docs/system', name: 'docs-system', component: DocsPage, props: { section: 'system' } },
  { path: '/docs/cred', name: 'docs-credentials', component: DocsPage, props: { section: 'cred' } },
  { path: '/docs/dev', name: 'docs-developer', component: DocsPage, props: { section: 'dev' } },
  { path: '/docs/ci/cd', name: 'docs-ci-cd', component: DocsPage, props: { section: 'ci-cd' } },
  { path: '/', name: 'home', component: HomePage },
  { path: '/events', name: 'events', component: EventsPage },
  { path: '/events/:id', name: 'event-detail', component: EventDetailPage },
  { path: '/gallery', name: 'gallery', component: GalleryPage },
  { path: '/heritage', name: 'heritage', component: HeritagePage },
  { path: '/terms-and-rules', alias: '/terms', name: 'terms-and-rules', component: TermsAndRulesPage },
  { path: '/beetle', name: 'beetle', component: ModelBeetlePage },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
