import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import ServicesView from '../views/ServicesView.vue'
import ProjectsView from '../views/ProjectsView.vue'
import RequestView from '../views/RequestView.vue'
import ContactView from '../views/ContactView.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView,
    meta: { title: 'الرئيسية | الأسد لتبريد وتجميد' }
  },
  {
    path: '/about',
    name: 'About',
    component: AboutView,
    meta: { title: 'من نحن | الأسد لتبريد وتجميد' }
  },
  {
    path: '/services',
    name: 'Services',
    component: ServicesView,
    meta: { title: 'خدماتنا | الأسد لتبريد وتجميد' }
  },
  {
    path: '/projects',
    name: 'Projects',
    component: ProjectsView,
    meta: { title: 'مشاريعنا | الأسد لتبريد وتجميد' }
  },
  {
    path: '/request-service',
    name: 'RequestService',
    component: RequestView,
    meta: { title: 'اطلب خدمة | الأسد لتبريد وتجميد' }
  },
  {
    path: '/contact',
    name: 'Contact',
    component: ContactView,
    meta: { title: 'تواصل معنا | الأسد لتبريد وتجميد' }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
