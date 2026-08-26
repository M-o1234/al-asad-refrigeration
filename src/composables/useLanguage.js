import { ref, computed, watch, onMounted } from 'vue';
import { translations } from '../data/translations.js';

// Reactive language state ('ar' or 'en')
const currentLang = ref('ar');

export function useLanguage() {
  const isRtl = computed(() => currentLang.value === 'ar');

  const setLanguage = (lang) => {
    if (lang === 'ar' || lang === 'en') {
      currentLang.value = lang;
      updateDocumentAttributes(lang);
      localStorage.setItem('al_asad_lang', lang);
    }
  };

  const toggleLanguage = () => {
    setLanguage(currentLang.value === 'ar' ? 'en' : 'ar');
  };

  const updateDocumentAttributes = (lang) => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', dir);
    document.documentElement.setAttribute('lang', lang);
    
    // Update font family dynamically if needed
    if (lang === 'ar') {
      document.body.style.fontFamily = "'Cairo', sans-serif";
    } else {
      document.body.style.fontFamily = "'Outfit', 'Cairo', sans-serif";
    }
  };

  // Translation helper function
  const t = (path) => {
    const keys = path.split('.');
    let current = translations[currentLang.value];
    
    for (const key of keys) {
      if (current && current[key] !== undefined) {
        current = current[key];
      } else {
        // Fallback to English or key itself if missing
        return path;
      }
    }
    return current;
  };

  onMounted(() => {
    const savedLang = localStorage.getItem('al_asad_lang');
    if (savedLang && (savedLang === 'ar' || savedLang === 'en')) {
      currentLang.value = savedLang;
    }
    updateDocumentAttributes(currentLang.value);
  });

  return {
    currentLang,
    isRtl,
    setLanguage,
    toggleLanguage,
    t
  };
}
