<template>
  <section class="request-form-section section-padding" id="request-form">
    <div class="container">
      
      <div class="form-wrapper frost-card">
        <div class="form-header">
          <div class="header-icon">
            <i class="fa-solid fa-file-signature"></i>
          </div>
          <h2>{{ t('requestForm.title') }}</h2>
          <p>{{ t('requestForm.subtitle') }}</p>
        </div>

        <form @submit.prevent="handleSubmit" novalidate class="service-form">
          <div class="grid-2">
            
            <!-- Customer Name -->
            <div class="form-group">
              <label class="form-label" for="customerName">
                <i class="fa-solid fa-user"></i> {{ t('requestForm.nameLabel') }} *
              </label>
              <input 
                id="customerName"
                type="text" 
                v-model="form.name" 
                class="form-control" 
                :class="{ 'is-invalid': errors.name }"
                :placeholder="t('requestForm.namePlaceholder')"
              />
              <div v-if="errors.name" class="invalid-feedback">{{ errors.name }}</div>
            </div>

            <!-- Phone Number -->
            <div class="form-group">
              <label class="form-label" for="customerPhone">
                <i class="fa-solid fa-phone"></i> {{ t('requestForm.phoneLabel') }} *
              </label>
              <input 
                id="customerPhone"
                type="tel" 
                v-model="form.phone" 
                class="form-control" 
                :class="{ 'is-invalid': errors.phone }"
                :placeholder="t('requestForm.phonePlaceholder')"
              />
              <div v-if="errors.phone" class="invalid-feedback">{{ errors.phone }}</div>
            </div>

          </div>

          <div class="grid-2">
            
            <!-- Service Type -->
            <div class="form-group">
              <label class="form-label" for="serviceType">
                <i class="fa-solid fa-screwdriver-wrench"></i> {{ t('requestForm.serviceLabel') }} *
              </label>
              <select 
                id="serviceType"
                v-model="form.service" 
                class="form-select" 
                :class="{ 'is-invalid': errors.service }"
              >
                <option value="" disabled>{{ t('requestForm.servicePlaceholder') }}</option>
                <option 
                  v-for="opt in serviceOptions" 
                  :key="opt.val" 
                  :value="opt.label"
                >
                  {{ opt.label }}
                </option>
              </select>
              <div v-if="errors.service" class="invalid-feedback">{{ errors.service }}</div>
            </div>

            <!-- Address -->
            <div class="form-group">
              <label class="form-label" for="customerAddress">
                <i class="fa-solid fa-location-dot"></i> {{ t('requestForm.addressLabel') }} *
              </label>
              <input 
                id="customerAddress"
                type="text" 
                v-model="form.address" 
                class="form-control" 
                :class="{ 'is-invalid': errors.address }"
                :placeholder="t('requestForm.addressPlaceholder')"
              />
              <div v-if="errors.address" class="invalid-feedback">{{ errors.address }}</div>
            </div>

          </div>

          <!-- Request Details -->
          <div class="form-group">
            <label class="form-label" for="requestDetails">
              <i class="fa-solid fa-pen-to-square"></i> {{ t('requestForm.detailsLabel') }} *
            </label>
            <textarea 
              id="requestDetails"
              v-model="form.details" 
              rows="4" 
              class="form-control" 
              :class="{ 'is-invalid': errors.details }"
              :placeholder="t('requestForm.detailsPlaceholder')"
            ></textarea>
            <div v-if="errors.details" class="invalid-feedback">{{ errors.details }}</div>
          </div>

          <div class="grid-2">
            <!-- Preferred Date -->
            <div class="form-group">
              <label class="form-label" for="preferredDate">
                <i class="fa-solid fa-calendar-days"></i> {{ t('requestForm.dateLabel') }}
              </label>
              <input 
                id="preferredDate"
                type="date" 
                v-model="form.date" 
                class="form-control"
              />
            </div>

            <!-- Preferred Time -->
            <div class="form-group">
              <label class="form-label" for="preferredTime">
                <i class="fa-solid fa-clock"></i> {{ t('requestForm.timeLabel') }}
              </label>
              <input 
                id="preferredTime"
                type="time" 
                v-model="form.time" 
                class="form-control"
              />
            </div>
          </div>

          <!-- Submit Button -->
          <div class="form-actions">
            <button type="submit" class="btn btn-whatsapp btn-submit">
              <i class="fa-brands fa-whatsapp fa-lg"></i>
              <span>{{ t('requestForm.submitBtn') }}</span>
            </button>
          </div>

        </form>

      </div>

    </div>
  </section>
</template>

<script setup>
import { reactive, computed } from 'vue';
import { useLanguage } from '../composables/useLanguage';
import { WHATSAPP_NUMBER } from '../config/whatsapp';

const { t, currentLang } = useLanguage();

const form = reactive({
  name: '',
  phone: '',
  service: '',
  details: '',
  address: '',
  date: '',
  time: ''
});

const errors = reactive({
  name: '',
  phone: '',
  service: '',
  details: '',
  address: ''
});

const serviceOptions = computed(() => {
  return t('requestForm.serviceOptions');
});

const validate = () => {
  let isValid = true;
  errors.name = '';
  errors.phone = '';
  errors.service = '';
  errors.details = '';
  errors.address = '';

  if (!form.name.trim()) {
    errors.name = t('requestForm.validationErrors.nameRequired');
    isValid = false;
  }

  if (!form.phone.trim()) {
    errors.phone = t('requestForm.validationErrors.phoneRequired');
    isValid = false;
  } else {
    // Egyptian phone number format check: starts with 010, 011, 012, 015 + 8 digits (11 digits total)
    const egPhoneRegex = /^01[0125][0-9]{8}$/;
    if (!egPhoneRegex.test(form.phone.trim())) {
      errors.phone = t('requestForm.validationErrors.phoneInvalid');
      isValid = false;
    }
  }

  if (!form.service) {
    errors.service = t('requestForm.validationErrors.serviceRequired');
    isValid = false;
  }

  if (!form.details.trim()) {
    errors.details = t('requestForm.validationErrors.detailsRequired');
    isValid = false;
  }

  if (!form.address.trim()) {
    errors.address = t('requestForm.validationErrors.addressRequired');
    isValid = false;
  }

  return isValid;
};

const handleSubmit = () => {
  if (!validate()) return;

  const isArabic = currentLang.value === 'ar';
  
  let formattedMessage = '';

  if (isArabic) {
    formattedMessage = 
`🦁 طلب خدمة جديد - الأسد لتبريد وتجميد

👤 اسم العميل:
${form.name.trim()}

📞 رقم الهاتف:
${form.phone.trim()}

🔧 نوع الخدمة:
${form.service}

📝 تفاصيل الطلب:
${form.details.trim()}

📍 العنوان:
${form.address.trim()}

📅 الموعد:
${form.date || 'غير محدد'}

🕐 الوقت:
${form.time || 'غير محدد'}

━━━━━━━━━━━━
الأسد لتبريد وتجميد
شكراً لتواصلكم معنا`;
  } else {
    formattedMessage = 
`🦁 New Service Request - Al Asad Refrigeration & Freezing

👤 Customer Name:
${form.name.trim()}

📞 Phone:
${form.phone.trim()}

🔧 Service:
${form.service}

📝 Request Details:
${form.details.trim()}

📍 Address:
${form.address.trim()}

📅 Date:
${form.date || 'Not specified'}

🕐 Time:
${form.time || 'Not specified'}

━━━━━━━━━━━━
Al Asad Refrigeration & Freezing
Thank you for contacting us.`;
  }

  const encodedMessage = encodeURIComponent(formattedMessage);
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

  window.open(whatsappUrl, '_blank');
};
</script>

<style scoped>
.request-form-section {
  background: radial-gradient(circle at 10% 90%, rgba(8, 131, 149, 0.06) 0%, rgba(248, 250, 252, 1) 100%);
}

.form-wrapper {
  max-width: 820px;
  margin: 0 auto;
  padding: 3rem 2.5rem;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  background: #FFFFFF;
}

.form-header {
  text-align: center;
  margin-bottom: 2.5rem;
}

.header-icon {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, var(--primary-blue), var(--ice-blue));
  color: #FFFFFF;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.6rem;
  margin: 0 auto 1rem auto;
  box-shadow: 0 4px 15px rgba(8, 131, 149, 0.25);
}

.form-header h2 {
  font-size: 2.2rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
}

.form-header p {
  color: var(--text-muted);
  font-size: 1rem;
}

.form-actions {
  text-align: center;
  margin-top: 2rem;
}

.btn-submit {
  padding: 1.1rem 3rem;
  font-size: 1.1rem;
  width: 100%;
  max-width: 400px;
}

@media (max-width: 640px) {
  .form-wrapper {
    padding: 1.8rem 1.2rem;
  }
}
</style>
