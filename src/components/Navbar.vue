<template>
  <header class="navbar-header" :class="{ 'scrolled': isScrolled }">
    <div class="container navbar-container">
      <!-- Logo Brand -->
      <router-link to="/" class="navbar-brand">
        <div class="logo-icon">
          <i class="fa-solid fa-snowflake"></i>
        </div>
        <div class="logo-text">
          <span class="brand-name">{{ t('nav.brandName') }}</span>
          <span class="brand-sub">{{ t('nav.brandSubtitle') }}</span>
        </div>
      </router-link>

      <!-- Desktop Navigation Menu -->
      <nav class="desktop-nav">
        <router-link to="/" class="nav-link" active-class="active">{{ t('nav.home') }}</router-link>
        <router-link to="/about" class="nav-link" active-class="active">{{ t('nav.about') }}</router-link>
        <router-link to="/services" class="nav-link" active-class="active">{{ t('nav.services') }}</router-link>
        <router-link to="/projects" class="nav-link" active-class="active">{{ t('nav.projects') }}</router-link>
        <router-link to="/request-service" class="nav-link highlight" active-class="active">{{ t('nav.requestService') }}</router-link>
        <router-link to="/contact" class="nav-link" active-class="active">{{ t('nav.contact') }}</router-link>
      </nav>

      <!-- Action Items: Language Switcher & WhatsApp -->
      <div class="navbar-actions">
        <LanguageSwitcher />
        <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp nav-wa-btn">
          <i class="fa-brands fa-whatsapp"></i>
          <span class="wa-text">{{ t('nav.whatsappBtn') }}</span>
        </a>
        <button class="mobile-toggle" @click="isMobileOpen = !isMobileOpen" aria-label="Toggle menu">
          <i :class="isMobileOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars-staggered'"></i>
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <transition name="slide">
      <div v-if="isMobileOpen" class="mobile-drawer">
        <nav class="mobile-nav">
          <router-link to="/" class="mobile-link" @click="isMobileOpen = false">{{ t('nav.home') }}</router-link>
          <router-link to="/about" class="mobile-link" @click="isMobileOpen = false">{{ t('nav.about') }}</router-link>
          <router-link to="/services" class="mobile-link" @click="isMobileOpen = false">{{ t('nav.services') }}</router-link>
          <router-link to="/projects" class="mobile-link" @click="isMobileOpen = false">{{ t('nav.projects') }}</router-link>
          <router-link to="/request-service" class="mobile-link highlight" @click="isMobileOpen = false">{{ t('nav.requestService') }}</router-link>
          <router-link to="/contact" class="mobile-link" @click="isMobileOpen = false">{{ t('nav.contact') }}</router-link>
        </nav>
        <div class="mobile-drawer-footer">
          <LanguageSwitcher />
          <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp w-100 mt-3">
            <i class="fa-brands fa-whatsapp"></i>
            <span>{{ t('nav.whatsappBtn') }}</span>
          </a>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useLanguage } from '../composables/useLanguage';
import LanguageSwitcher from './LanguageSwitcher.vue';
import { WHATSAPP_NUMBER } from '../config/whatsapp';

const { t } = useLanguage();
const isScrolled = ref(false);
const isMobileOpen = ref(false);

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`;

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<style scoped>
.navbar-header {
  position: sticky;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(226, 232, 240, 0.8);
  transition: var(--transition-fast);
}

.navbar-header.scrolled {
  box-shadow: 0 4px 20px rgba(10, 25, 47, 0.08);
  background: rgba(255, 255, 255, 0.98);
}

.navbar-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 80px;
}

.navbar-brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
}

.logo-icon {
  width: 46px;
  height: 46px;
  background: linear-gradient(135deg, var(--primary-blue), var(--ice-blue));
  color: #FFFFFF;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  box-shadow: 0 4px 12px rgba(8, 131, 149, 0.3);
}

.logo-text {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--primary-navy);
  line-height: 1.1;
}

.brand-sub {
  font-size: 0.75rem;
  color: var(--ice-blue);
  font-weight: 600;
}

/* Desktop Nav Links */
.desktop-nav {
  display: flex;
  align-items: center;
  gap: 1.2rem;
}

.nav-link {
  text-decoration: none;
  color: var(--text-dark);
  font-weight: 600;
  font-size: 0.95rem;
  padding: 0.5rem 0.75rem;
  border-radius: var(--radius-sm);
  transition: var(--transition-fast);
  position: relative;
}

.nav-link:hover, .nav-link.active {
  color: var(--ice-blue);
}

.nav-link.highlight {
  color: var(--primary-blue);
  background: rgba(8, 131, 149, 0.08);
}

.nav-link.highlight.active {
  background: var(--ice-blue);
  color: #FFFFFF;
}

.navbar-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.nav-wa-btn {
  padding: 0.6rem 1.2rem;
  font-size: 0.9rem;
}

.mobile-toggle {
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--primary-navy);
  cursor: pointer;
  padding: 0.5rem;
}

/* Mobile Drawer */
.mobile-drawer {
  display: none;
  position: absolute;
  top: 80px;
  left: 0;
  width: 100%;
  background: #FFFFFF;
  border-bottom: 2px solid var(--ice-blue);
  box-shadow: 0 15px 30px rgba(0,0,0,0.1);
  padding: 1.5rem;
  flex-direction: column;
  gap: 1.5rem;
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.mobile-link {
  text-decoration: none;
  color: var(--text-dark);
  font-weight: 700;
  font-size: 1.1rem;
  padding: 0.75rem 1rem;
  border-radius: var(--radius-sm);
  background: var(--bg-light);
}

.mobile-link.active {
  background: var(--ice-blue);
  color: #FFFFFF;
}

.mobile-drawer-footer {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border-light);
}

.w-100 { width: 100%; }
.mt-3 { margin-top: 0.75rem; }

@media (max-width: 992px) {
  .desktop-nav, .nav-wa-btn {
    display: none;
  }
  .mobile-toggle {
    display: block;
  }
  .mobile-drawer {
    display: flex;
  }
}
</style>
