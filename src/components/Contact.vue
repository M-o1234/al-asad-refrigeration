<template>
  <section class="contact-section section-padding" id="contact">
    <div class="container">
      
      <div class="section-header">
        <span class="section-badge">
          <i class="fa-solid fa-headset"></i> {{ t('contact.title') }}
        </span>
        <h2>{{ t('contact.title') }}</h2>
        <p>{{ t('contact.subtitle') }}</p>
      </div>

      <div class="contact-grid">

        <!-- Contact Cards -->
        <div class="contact-info-cards">
          
          <!-- Company Name & Address Card -->
          <div class="contact-card frost-card">
            <div class="contact-icon">
              <i class="fa-solid fa-location-dot"></i>
            </div>
            <div class="card-body">
              <h3>{{ t('contact.addressTitle') }}</h3>
              <p class="address-text">{{ t('contact.address') }}</p>
              <a :href="googleMapsUrl" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm mt-2">
                <i class="fa-solid fa-map-location-dot"></i>
                <span>{{ t('contact.googleMaps') }}</span>
              </a>
            </div>
          </div>

          <!-- Working Hours Card -->
          <div class="contact-card frost-card">
            <div class="contact-icon">
              <i class="fa-solid fa-clock"></i>
            </div>
            <div class="card-body">
              <h3>{{ t('contact.workingHoursTitle') }}</h3>
              <p class="hours-text">{{ t('contact.workingHours') }}</p>
              <span class="badge-open">
                <i class="fa-solid fa-circle-check"></i> يرجى الاتصال خلال ساعات العمل
              </span>
            </div>
          </div>

          <!-- Direct Phone & WhatsApp Card -->
          <div class="contact-card frost-card">
            <div class="contact-icon">
              <i class="fa-solid fa-phone-volume"></i>
            </div>
            <div class="card-body">
              <h3>{{ t('contact.companyName') }}</h3>
              <div class="contact-buttons-group">
                <a :href="`tel:${companyPhone}`" class="btn btn-primary btn-sm">
                  <i class="fa-solid fa-phone"></i>
                  <span>{{ companyPhone }}</span>
                </a>
                <a :href="`tel:${secondaryPhone}`" class="btn btn-primary btn-sm">
                  <i class="fa-solid fa-phone"></i>
                  <span>{{ secondaryPhone }}</span>
                </a>
                <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
                  <i class="fa-brands fa-whatsapp"></i>
                  <span>{{ t('contact.whatsappUs') }}</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        <!-- Quick Action Prompt Frame -->
        <div class="contact-prompt frost-card text-center">
          <div class="prompt-icon">
            <i class="fa-solid fa-truck-fast"></i>
          </div>
          <h3>{{ t('contact.quickMessageTitle') }}</h3>
          <p>{{ t('contact.quickMessageDesc') }}</p>
          <div class="prompt-actions">
            <router-link to="/request-service" class="btn btn-gold w-100">
              <i class="fa-solid fa-paper-plane"></i>
              <span>{{ t('contact.btnGoToForm') }}</span>
            </router-link>
          </div>
        </div>

      </div>

    </div>
  </section>
</template>

<script setup>
import { useLanguage } from '../composables/useLanguage';
import { WHATSAPP_NUMBER, COMPANY_PHONE, SECONDARY_PHONE, GOOGLE_MAPS_URL } from '../config/whatsapp';

const { t } = useLanguage();

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`;
const companyPhone = COMPANY_PHONE;
const secondaryPhone = SECONDARY_PHONE;
const googleMapsUrl = GOOGLE_MAPS_URL;
</script>

<style scoped>
.contact-section {
  background: var(--bg-light);
}

.contact-grid {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 2.5rem;
  align-items: start;
}

.contact-info-cards {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.contact-card {
  padding: 1.8rem;
  display: flex;
  gap: 1.5rem;
  align-items: flex-start;
}

.contact-icon {
  width: 56px;
  height: 56px;
  background: linear-gradient(135deg, var(--primary-blue), var(--ice-blue));
  color: #FFFFFF;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(8, 131, 149, 0.2);
}

.card-body h3 {
  font-size: 1.2rem;
  font-weight: 800;
  margin-bottom: 0.4rem;
  color: var(--primary-navy);
}

.address-text, .hours-text {
  color: var(--text-muted);
  font-size: 0.98rem;
  line-height: 1.5;
}

.badge-open {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: #059669;
  font-size: 0.85rem;
  font-weight: 700;
  margin-top: 0.5rem;
}

.contact-buttons-group {
  display: flex;
  gap: 0.8rem;
  flex-wrap: wrap;
  margin-top: 0.8rem;
}

.btn-sm {
  padding: 0.5rem 1rem;
  font-size: 0.88rem;
}

.contact-prompt {
  padding: 2.5rem 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: linear-gradient(135deg, #FFFFFF 0%, var(--ice-light) 100%);
}

.prompt-icon {
  width: 70px;
  height: 70px;
  background: rgba(234, 179, 8, 0.12);
  color: var(--accent-gold);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  margin-bottom: 1.2rem;
}

.contact-prompt h3 {
  font-size: 1.4rem;
  font-weight: 800;
  margin-bottom: 0.8rem;
}

.contact-prompt p {
  color: var(--text-muted);
  font-size: 0.95rem;
  margin-bottom: 1.8rem;
  line-height: 1.6;
}

.prompt-actions {
  width: 100%;
}

.w-100 { width: 100%; }
.mt-2 { margin-top: 0.5rem; }
.text-center { text-align: center; }

@media (max-width: 992px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .contact-card {
    flex-direction: column;
  }
}
</style>
