<template>
  <section class="hero-section">
    <div class="hero-bg-overlay"></div>
    <div class="container hero-container">
      <div class="hero-grid">
        
        <!-- Hero Text & CTAs -->
        <div class="hero-content animate-fade-in">
          <div class="hero-badge">
            <i class="fa-solid fa-certificate"></i>
            <span>{{ t('hero.badge') }}</span>
          </div>

          <h1 class="hero-title">
            <span class="text-gradient">{{ t('hero.title') }}</span>
          </h1>

          <p class="hero-subtitle">
            {{ t('hero.subtitle') }}
          </p>

          <div class="hero-actions">
            <router-link to="/request-service" class="btn btn-primary btn-hero">
              <span>{{ t('hero.ctaRequest') }}</span>
              <i :class="isRtl ? 'fa-solid fa-arrow-left' : 'fa-solid fa-arrow-right'"></i>
            </router-link>

            <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-hero animate-pulse-glow">
              <i class="fa-brands fa-whatsapp"></i>
              <span>{{ t('hero.ctaWhatsapp') }}</span>
            </a>
          </div>

          <!-- Hero Quick Stats -->
          <div class="hero-stats">
            <div class="stat-card">
              <div class="stat-number">{{ t('hero.stat1Number') }}</div>
              <div class="stat-label">{{ t('hero.stat1Text') }}</div>
            </div>
            <div class="stat-card">
              <div class="stat-number">{{ t('hero.stat2Number') }}</div>
              <div class="stat-label">{{ t('hero.stat2Text') }}</div>
            </div>
            <div class="stat-card">
              <div class="stat-number">{{ t('hero.stat3Number') }}</div>
              <div class="stat-label">{{ t('hero.stat3Text') }}</div>
            </div>
          </div>
        </div>

        <!-- Hero Visual Image Frame -->
        <div class="hero-visual animate-float">
          <div class="image-wrapper">
            <img :src="heroImage" alt="غرفة تبريد الأسد لتبريد وتجميد" class="hero-img" />
            <div class="glass-badge top-right">
              <i class="fa-solid fa-snowflake fa-spin"></i>
              <div>
                <strong>-30°C to +15°C</strong>
                <span>{{ t('hero.expBadge') }}</span>
              </div>
            </div>
            <div class="glass-badge bottom-left">
              <i class="fa-solid fa-shield-check"></i>
              <div>
                <strong>ضمان وجودة</strong>
                <span>سندوتش بانل معتمد</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { useLanguage } from '../composables/useLanguage';
import { WHATSAPP_NUMBER } from '../config/whatsapp';
import heroImage from '../../image/hero.jpeg';

const { t, isRtl } = useLanguage();
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`;
</script>

<style scoped>
.hero-section {
  position: relative;
  padding: 4rem 0 6rem 0;
  background: radial-gradient(circle at 10% 20%, rgba(8, 131, 149, 0.08) 0%, rgba(248, 250, 252, 1) 90%);
  overflow: hidden;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 3.5rem;
  align-items: center;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  background: #FFFFFF;
  color: var(--ice-blue);
  padding: 0.5rem 1.25rem;
  border-radius: var(--radius-pill);
  font-size: 0.9rem;
  font-weight: 700;
  box-shadow: 0 4px 15px rgba(8, 131, 149, 0.12);
  margin-bottom: 1.5rem;
  border: 1px solid rgba(8, 131, 149, 0.2);
}

.hero-title {
  font-size: 3.2rem;
  font-weight: 900;
  letter-spacing: -0.5px;
  margin-bottom: 1.2rem;
  line-height: 1.2;
}

.hero-subtitle {
  font-size: 1.2rem;
  color: var(--text-muted);
  margin-bottom: 2rem;
  line-height: 1.7;
  max-width: 90%;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1.2rem;
  margin-bottom: 3rem;
}

.btn-hero {
  padding: 1.1rem 2.2rem;
  font-size: 1.05rem;
}

.hero-stats {
  display: flex;
  gap: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--border-light);
}

.stat-card {
  display: flex;
  flex-direction: column;
}

.stat-number {
  font-size: 1.8rem;
  font-weight: 800;
  color: var(--primary-blue);
}

.stat-label {
  font-size: 0.85rem;
  color: var(--text-muted);
  font-weight: 600;
}

/* Visual Frame */
.hero-visual {
  position: relative;
}

.image-wrapper {
  position: relative;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
  border: 4px solid #FFFFFF;
}

.hero-img {
  width: 100%;
  height: 480px;
  object-fit: cover;
  display: block;
}

.glass-badge {
  position: absolute;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(10px);
  padding: 0.8rem 1.2rem;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  gap: 0.8rem;
  box-shadow: var(--shadow-md);
  border: 1px solid rgba(255, 255, 255, 0.8);
}

.glass-badge i {
  font-size: 1.6rem;
  color: var(--ice-blue);
}

.glass-badge.top-right {
  top: 1.5rem;
  right: 1.5rem;
}

.glass-badge.bottom-left {
  bottom: 1.5rem;
  left: 1.5rem;
}

.glass-badge div {
  display: flex;
  flex-direction: column;
  font-size: 0.82rem;
}

.glass-badge strong {
  font-size: 0.95rem;
  color: var(--primary-navy);
}

@media (max-width: 992px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
  .hero-title {
    font-size: 2.4rem;
  }
  .hero-img {
    height: 360px;
  }
}

@media (max-width: 480px) {
  .hero-actions {
    flex-direction: column;
  }
  .btn-hero {
    width: 100%;
  }
  .hero-stats {
    justify-content: space-between;
    gap: 0.5rem;
  }
}
</style>
