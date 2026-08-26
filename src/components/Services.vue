<template>
  <section class="services-section section-padding" id="services">
    <div class="container">
      
      <div class="section-header">
        <span class="section-badge">
          <i class="fa-solid fa-gears"></i> {{ t('services.title') }}
        </span>
        <h2>{{ t('services.title') }}</h2>
        <p>{{ t('services.subtitle') }}</p>
      </div>

      <div class="grid-3">
        <ServiceCard 
          v-for="service in servicesList" 
          :key="service.id" 
          :item="service" 
        />
      </div>

    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useLanguage } from '../composables/useLanguage';
import ServiceCard from './ServiceCard.vue';

const { t, currentLang } = useLanguage();

const servicesList = computed(() => {
  return t('services.items');
});
</script>

<style scoped>
.services-section {
  background: var(--bg-light);
  position: relative;
}
</style>
