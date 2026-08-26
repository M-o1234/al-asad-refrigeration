<template>
  <div id="app" :class="{ 'rtl-mode': isRtl, 'ltr-mode': !isRtl }">
    <Navbar />
    <main class="main-content">
      <router-view />
    </main>
    <Footer />
    <WhatsAppButton />
  </div>
</template>

<script setup>
import { watch } from 'vue';
import { useRoute } from 'vue-router';
import Navbar from './components/Navbar.vue';
import Footer from './components/Footer.vue';
import WhatsAppButton from './components/WhatsAppButton.vue';
import { useLanguage } from './composables/useLanguage';

const { isRtl, currentLang, t } = useLanguage();
const route = useRoute();

// Dynamically update document title based on route & language
watch([currentLang, route], () => {
  if (currentLang.value === 'ar') {
    document.title = `${route.meta.title || 'الرئيسية'} | ${t('nav.brandName')}`;
  } else {
    document.title = `${t('nav.brandName')} | Complete Refrigeration & Freezing Solutions`;
  }
});
</script>

<style>
@import './assets/css/main.css';
@import './assets/css/animations.css';

#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-content {
  flex-grow: 1;
}
</style>
