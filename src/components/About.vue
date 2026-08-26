<template>
  <section class="about-section section-padding" id="about">
    <div class="container">
      <div class="about-grid">

        <!-- About Visual Image Collage -->
        <div class="about-visual">
          <div class="main-image-container">
            <img :src="aboutImage" alt="تركيب سندوتش بانل الأسد لتبريد وتجميد" class="main-img" />
          </div>
          <div class="experience-card frost-card">
            <div class="exp-icon">
              <i class="fa-solid fa-award"></i>
            </div>
            <div class="exp-info">
              <strong>اعتماد وجودة</strong>
              <span>سندوتش بانل عالي العزل</span>
            </div>
          </div>
        </div>

        <!-- About Text Content -->
        <div class="about-content">
          <div class="section-badge">
            <i class="fa-solid fa-building"></i> {{ t('nav.about') }}
          </div>
          
          <h2 class="about-title">{{ t('about.title') }}</h2>
          <p class="about-lead">{{ t('about.lead') }}</p>
          <p class="about-desc">{{ t('about.description') }}</p>

          <div class="about-pillars">
            <div v-for="(val, idx) in valuesList" :key="idx" class="pillar-item">
              <div class="pillar-icon">
                <i class="fa-solid fa-check"></i>
              </div>
              <div class="pillar-text">
                <h4>{{ val.title }}</h4>
                <p>{{ val.desc }}</p>
              </div>
            </div>
          </div>

          <div class="about-cta">
            <router-link to="/request-service" class="btn btn-primary">
              <i class="fa-solid fa-paper-plane"></i>
              <span>{{ t('hero.ctaRequest') }}</span>
            </router-link>
            
            <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">
              <i class="fa-brands fa-whatsapp"></i>
              <span>{{ t('nav.whatsappBtn') }}</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useLanguage } from '../composables/useLanguage';
import { WHATSAPP_NUMBER } from '../config/whatsapp';
import aboutImage from '../../image/7.jpeg';

const { t } = useLanguage();
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`;

const valuesList = computed(() => {
  return t('about.values');
});
</script>

<style scoped>
.about-section {
  background: #FFFFFF;
}

.about-grid {
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  gap: 4rem;
  align-items: center;
}

.about-visual {
  position: relative;
}

.main-image-container {
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-md);
  border: 4px solid var(--ice-light);
}

.main-img {
  width: 100%;
  height: 440px;
  object-fit: cover;
  display: block;
}

.experience-card {
  position: absolute;
  bottom: -1.5rem;
  right: -1.5rem;
  padding: 1.2rem 1.6rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  border-radius: var(--radius-md);
}

[dir="ltr"] .experience-card {
  right: auto;
  left: -1.5rem;
}

.exp-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #F59E0B, #D97706);
  color: #FFFFFF;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

.exp-info {
  display: flex;
  flex-direction: column;
}

.exp-info strong {
  font-size: 1.05rem;
  color: var(--primary-navy);
}

.exp-info span {
  font-size: 0.85rem;
  color: var(--text-muted);
}

.section-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(8, 131, 149, 0.1);
  color: var(--ice-blue);
  padding: 0.4rem 1.2rem;
  border-radius: var(--radius-pill);
  font-size: 0.9rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

.about-title {
  font-size: 2.2rem;
  font-weight: 800;
  margin-bottom: 1rem;
}

.about-lead {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--primary-blue);
  margin-bottom: 1rem;
  line-height: 1.6;
}

.about-desc {
  color: var(--text-muted);
  font-size: 1rem;
  margin-bottom: 2rem;
  line-height: 1.7;
}

.about-pillars {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin-bottom: 2.5rem;
}

.pillar-item {
  display: flex;
  gap: 0.8rem;
  align-items: flex-start;
}

.pillar-icon {
  width: 28px;
  height: 28px;
  background: var(--ice-blue);
  color: #FFFFFF;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  flex-shrink: 0;
  margin-top: 0.2rem;
}

.pillar-text h4 {
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 0.2rem;
}

.pillar-text p {
  font-size: 0.88rem;
  color: var(--text-muted);
  line-height: 1.4;
}

.about-cta {
  display: flex;
  gap: 1.2rem;
  flex-wrap: wrap;
}

@media (max-width: 992px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
  .experience-card {
    position: relative;
    bottom: 0;
    right: 0;
    margin-top: -2rem;
  }
  [dir="ltr"] .experience-card {
    left: 0;
  }
}

@media (max-width: 640px) {
  .about-pillars {
    grid-template-columns: 1fr;
  }
}
</style>
