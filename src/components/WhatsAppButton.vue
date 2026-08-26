<template>
  <a 
    :href="whatsappUrl" 
    target="_blank" 
    rel="noopener noreferrer" 
    class="floating-wa-btn animate-pulse-glow"
    title="تواصل معنا عبر الواتساب | Contact us on WhatsApp"
  >
    <i class="fa-brands fa-whatsapp"></i>
    <span class="tooltip-text">{{ t('nav.whatsappBtn') }}</span>
  </a>
</template>

<script setup>
import { useLanguage } from '../composables/useLanguage';
import { WHATSAPP_NUMBER } from '../config/whatsapp';

const { t } = useLanguage();
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`;
</script>

<style scoped>
.floating-wa-btn {
  position: fixed;
  bottom: 2rem;
  left: 2rem;
  z-index: 999;
  width: 60px;
  height: 60px;
  background: #25D366;
  color: #FFFFFF;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
  text-decoration: none;
  transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

[dir="rtl"] .floating-wa-btn {
  left: 2rem;
  right: auto;
}

[dir="ltr"] .floating-wa-btn {
  right: 2rem;
  left: auto;
}

.floating-wa-btn:hover {
  transform: scale(1.12) rotate(5deg);
}

.tooltip-text {
  position: absolute;
  background: rgba(10, 25, 47, 0.9);
  color: #FFFFFF;
  font-size: 0.82rem;
  font-weight: 700;
  padding: 0.3rem 0.8rem;
  border-radius: var(--radius-sm);
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
  top: 50%;
  transform: translateY(-50%);
}

[dir="rtl"] .tooltip-text {
  right: 70px;
}

[dir="ltr"] .tooltip-text {
  left: 70px;
}

.floating-wa-btn:hover .tooltip-text {
  opacity: 1;
}
</style>
