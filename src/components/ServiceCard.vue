<template>
  <div class="service-card frost-card hover-lift">
    <div class="service-icon-box">
      <i :class="['fa-solid', item.icon]"></i>
    </div>

    <h3 class="service-title">{{ item.title }}</h3>
    <p class="service-desc">{{ item.desc }}</p>

    <router-link to="/request-service" class="service-link">
      <span>{{ t('services.learnMore') }}</span>
      <i :class="isRtl ? 'fa-solid fa-arrow-left' : 'fa-solid fa-arrow-right'"></i>
    </router-link>
  </div>
</template>

<script setup>
import { useLanguage } from '../composables/useLanguage';

defineProps({
  item: {
    type: Object,
    required: true
  }
});

const { t, isRtl } = useLanguage();
</script>

<style scoped>
.service-card {
  padding: 2.2rem 1.8rem;
  display: flex;
  flex-direction: column;
  height: 100%;
  position: relative;
  overflow: hidden;
}

.service-icon-box {
  width: 64px;
  height: 64px;
  background: linear-gradient(135deg, rgba(8, 131, 149, 0.12), rgba(10, 77, 104, 0.08));
  color: var(--ice-blue);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  transition: var(--transition-fast);
}

.service-card:hover .service-icon-box {
  background: linear-gradient(135deg, var(--primary-blue), var(--ice-blue));
  color: #FFFFFF;
  transform: scale(1.08);
}

.service-title {
  font-size: 1.35rem;
  font-weight: 800;
  margin-bottom: 0.8rem;
  color: var(--primary-navy);
}

.service-desc {
  color: var(--text-muted);
  font-size: 0.98rem;
  line-height: 1.6;
  margin-bottom: 1.8rem;
  flex-grow: 1;
}

.service-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--ice-blue);
  font-weight: 700;
  text-decoration: none;
  font-size: 0.95rem;
  transition: var(--transition-fast);
}

.service-link:hover {
  color: var(--primary-blue);
  gap: 0.8rem;
}
</style>
