<template>
  <div class="lang-switcher">
    <button 
      class="lang-btn" 
      :class="{ active: currentLang === 'ar' }"
      @click="setLanguage('ar')"
      title="العربية"
    >
      <span class="flag-icon">🇪🇬</span> العربية
    </button>
    <span class="divider">|</span>
    <button 
      class="lang-btn" 
      :class="{ active: currentLang === 'en' }"
      @click="setLanguage('en')"
      title="English"
    >
      English <span class="flag-icon">🇬🇧</span>
    </button>
  </div>
</template>

<script setup>
import { useLanguage } from '../composables/useLanguage';

const { currentLang, setLanguage } = useLanguage();
</script>

<style scoped>
.lang-switcher {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: rgba(10, 25, 47, 0.05);
  padding: 0.3rem 0.6rem;
  border-radius: var(--radius-pill);
  border: 1px solid var(--border-light);
}

.lang-btn {
  background: none;
  border: none;
  font-family: inherit;
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--text-muted);
  cursor: pointer;
  padding: 0.25rem 0.6rem;
  border-radius: var(--radius-pill);
  transition: var(--transition-fast);
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

.lang-btn:hover {
  color: var(--primary-navy);
}

.lang-btn.active {
  background: var(--primary-blue);
  color: #FFFFFF;
  box-shadow: 0 2px 8px rgba(10, 77, 104, 0.2);
}

.divider {
  color: var(--border-light);
  font-weight: 400;
}

.flag-icon {
  font-size: 0.95rem;
}
</style>
