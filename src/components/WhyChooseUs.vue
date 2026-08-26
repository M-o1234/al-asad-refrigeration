<template>
  <section class="why-us-section section-padding">
    <div class="container">
      
      <div class="section-header">
        <span class="section-badge">
          <i class="fa-solid fa-star"></i> {{ t('whyUs.title') }}
        </span>
        <h2>{{ t('whyUs.title') }}</h2>
        <p>{{ t('whyUs.subtitle') }}</p>
      </div>

      <div class="grid-4">
        <div v-for="(card, index) in featureCards" :key="index" class="feature-card frost-card hover-lift">
          <div class="feature-icon">
            <i :class="['fa-solid', card.icon]"></i>
          </div>
          <h3 class="feature-title">{{ card.title }}</h3>
          <p class="feature-desc">{{ card.desc }}</p>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useLanguage } from '../composables/useLanguage';

const { t } = useLanguage();

const featureCards = computed(() => {
  return t('whyUs.cards');
});
</script>

<style scoped>
.why-us-section {
  background: radial-gradient(circle at 90% 10%, rgba(8, 131, 149, 0.05) 0%, rgba(248, 250, 252, 1) 100%);
}

.feature-card {
  padding: 2.2rem 1.6rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.feature-icon {
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, var(--primary-blue), var(--ice-blue));
  color: #FFFFFF;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 6px 18px rgba(8, 131, 149, 0.25);
  transition: var(--transition-fast);
}

.feature-card:hover .feature-icon {
  transform: rotate(10deg) scale(1.1);
  background: linear-gradient(135deg, #F59E0B, #D97706);
  box-shadow: 0 6px 18px rgba(245, 158, 11, 0.35);
}

.feature-title {
  font-size: 1.25rem;
  font-weight: 800;
  margin-bottom: 0.8rem;
  color: var(--primary-navy);
}

.feature-desc {
  color: var(--text-muted);
  font-size: 0.95rem;
  line-height: 1.6;
}
</style>
