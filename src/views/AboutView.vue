<template>
  <div class="about-page">
    <div class="page-banner">
      <div class="container">
        <h1>{{ t('nav.about') }}</h1>
        <p>{{ t('about.lead') }}</p>
      </div>
    </div>
    <About />
    <WhyChooseUs />
  </div>
</template>

<script setup>
import { useLanguage } from '../composables/useLanguage';
import About from '../components/About.vue';
import WhyChooseUs from '../components/WhyChooseUs.vue';

const { t } = useLanguage();
</script>

<style scoped>
.page-banner {
  background: linear-gradient(135deg, var(--primary-navy) 0%, var(--primary-blue) 100%);
  color: #FFFFFF;
  padding: 4rem 0;
  text-align: center;
}

.page-banner h1 {
  color: #FFFFFF;
  font-size: 2.8rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
}

.page-banner p {
  color: var(--ice-light);
  font-size: 1.1rem;
  max-width: 700px;
  margin: 0 auto;
}
</style>
