<template>
  <footer class="footer-section">
    <div class="container">
      <div class="footer-grid">

        <!-- Column 1: Brand Info -->
        <div class="footer-col brand-col">
          <div class="footer-brand">
            <div class="footer-logo-icon">
              <i class="fa-solid fa-snowflake"></i>
            </div>
            <span class="footer-brand-name">{{ t('footer.companyName') }}</span>
          </div>

          <p class="footer-desc">{{ t('footer.desc') }}</p>

          <div class="social-links">
            <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer" class="social-icon wa" title="WhatsApp">
              <i class="fa-brands fa-whatsapp"></i>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" class="social-icon fb" title="Facebook">
              <i class="fa-brands fa-facebook-f"></i>
            </a>
            <a :href="`tel:${companyPhone}`" class="social-icon phone" title="Call Us">
              <i class="fa-solid fa-phone"></i>
            </a>
          </div>
        </div>

        <!-- Column 2: Quick Links -->
        <div class="footer-col">
          <h4 class="footer-title">{{ t('footer.quickLinks') }}</h4>
          <ul class="footer-links">
            <li><router-link to="/">{{ t('nav.home') }}</router-link></li>
            <li><router-link to="/about">{{ t('nav.about') }}</router-link></li>
            <li><router-link to="/services">{{ t('nav.services') }}</router-link></li>
            <li><router-link to="/projects">{{ t('nav.projects') }}</router-link></li>
            <li><router-link to="/request-service">{{ t('nav.requestService') }}</router-link></li>
            <li><router-link to="/contact">{{ t('nav.contact') }}</router-link></li>
          </ul>
        </div>

        <!-- Column 3: Services -->
        <div class="footer-col">
          <h4 class="footer-title">{{ t('footer.ourServices') }}</h4>
          <ul class="footer-links">
            <li><router-link to="/services">التبريد التجاري والصناعي</router-link></li>
            <li><router-link to="/services">التجميد وأنظمة التجميد العميق</router-link></li>
            <li><router-link to="/services">تركيب سندوتش بانل عالي الجودة</router-link></li>
            <li><router-link to="/services">تجهيز غرف التبريد</router-link></li>
            <li><router-link to="/services">تجهيز غرف التجميد</router-link></li>
            <li><router-link to="/services">التركيب والصيانة الدورية</router-link></li>
          </ul>
        </div>

        <!-- Column 4: Contact & Hours -->
        <div class="footer-col">
          <h4 class="footer-title">{{ t('footer.contactInfo') }}</h4>
          <div class="footer-contact-item">
            <i class="fa-solid fa-location-dot"></i>
            <span>{{ t('contact.address') }}</span>
          </div>
          <div class="footer-contact-item">
            <i class="fa-solid fa-clock"></i>
            <span>{{ t('contact.workingHours') }}</span>
          </div>
          <div class="footer-contact-item">
            <i class="fa-brands fa-whatsapp"></i>
            <span>{{ companyPhone }} · {{ secondaryPhone }}</span>
          </div>
        </div>

      </div>

      <!-- Bottom Bar -->
      <div class="footer-bottom">
        <p>{{ t('footer.rights') }}</p>
        <p class="developed-by">{{ t('footer.developedBy') }}</p>
      </div>

    </div>
  </footer>
</template>

<script setup>
import { useLanguage } from '../composables/useLanguage';
import { WHATSAPP_NUMBER, COMPANY_PHONE, SECONDARY_PHONE } from '../config/whatsapp';

const { t } = useLanguage();
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}`;
const companyPhone = COMPANY_PHONE;
const secondaryPhone = SECONDARY_PHONE;
</script>

<style scoped>
.footer-section {
  background: var(--primary-navy);
  color: #FFFFFF;
  padding: 4rem 0 1.5rem 0;
  border-top: 4px solid var(--ice-blue);
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.4fr 0.8fr 1fr 1.2fr;
  gap: 2.5rem;
  margin-bottom: 3rem;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.2rem;
}

.footer-logo-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, var(--primary-blue), var(--ice-blue));
  color: #FFFFFF;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
}

.footer-brand-name {
  font-size: 1.25rem;
  font-weight: 800;
  color: #FFFFFF;
}

.footer-desc {
  color: #94A3B8;
  font-size: 0.92rem;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.social-links {
  display: flex;
  gap: 0.8rem;
}

.social-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  color: #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  text-decoration: none;
  transition: var(--transition-fast);
}

.social-icon:hover {
  transform: translateY(-3px);
}

.social-icon.wa:hover { background: #25D366; }
.social-icon.fb:hover { background: #1877F2; }
.social-icon.phone:hover { background: var(--ice-blue); }

.footer-title {
  font-size: 1.1rem;
  font-weight: 800;
  color: #FFFFFF;
  margin-bottom: 1.2rem;
  position: relative;
  padding-bottom: 0.5rem;
}

.footer-title::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 35px;
  height: 2px;
  background: var(--ice-blue);
}

[dir="rtl"] .footer-title::after {
  left: auto;
  right: 0;
}

.footer-links {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.footer-links a {
  color: #94A3B8;
  text-decoration: none;
  font-size: 0.92rem;
  transition: var(--transition-fast);
}

.footer-links a:hover {
  color: var(--ice-cyan);
  padding-left: 5px;
}

[dir="rtl"] .footer-links a:hover {
  padding-left: 0;
  padding-right: 5px;
}

.footer-contact-item {
  display: flex;
  gap: 0.8rem;
  color: #94A3B8;
  font-size: 0.9rem;
  margin-bottom: 0.8rem;
  line-height: 1.5;
}

.footer-contact-item i {
  color: var(--ice-blue);
  font-size: 1.1rem;
  margin-top: 0.2rem;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #64748B;
  font-size: 0.88rem;
}

@media (max-width: 992px) {
  .footer-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .footer-grid {
    grid-template-columns: 1fr;
  }
  .footer-bottom {
    flex-direction: column;
    gap: 0.5rem;
    text-align: center;
  }
}
</style>
