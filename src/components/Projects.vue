<template>
  <section class="projects-section section-padding" id="projects">
    <div class="container">
      
      <div class="section-header">
        <span class="section-badge">
          <i class="fa-solid fa-images"></i> {{ t('projects.title') }}
        </span>
        <h2>{{ t('projects.title') }}</h2>
        <p>{{ t('projects.subtitle') }}</p>
      </div>

      <!-- Filter Buttons -->
      <div class="filter-container">
        <button 
          class="filter-btn" 
          :class="{ active: activeFilter === 'all' }"
          @click="activeFilter = 'all'"
        >
          {{ t('projects.all') }}
        </button>
        <button 
          class="filter-btn" 
          :class="{ active: activeFilter === 'cold_rooms' }"
          @click="activeFilter = 'cold_rooms'"
        >
          {{ t('projects.coldRooms') }}
        </button>
        <button 
          class="filter-btn" 
          :class="{ active: activeFilter === 'freezing_rooms' }"
          @click="activeFilter = 'freezing_rooms'"
        >
          {{ t('projects.freezingRooms') }}
        </button>
        <button 
          class="filter-btn" 
          :class="{ active: activeFilter === 'sandwich_panels' }"
          @click="activeFilter = 'sandwich_panels'"
        >
          {{ t('projects.sandwichPanels') }}
        </button>
        <button 
          class="filter-btn" 
          :class="{ active: activeFilter === 'refrigeration_systems' }"
          @click="activeFilter = 'refrigeration_systems'"
        >
          {{ t('projects.refrigerationSystems') }}
        </button>
      </div>

      <!-- Projects Grid -->
      <div class="grid-3 projects-grid">
        <div 
          v-for="project in filteredProjects" 
          :key="project.id" 
          class="project-card frost-card hover-zoom-img"
        >
          <div class="project-img-wrapper">
            <img :src="project.image" :alt="isRtl ? project.titleAr : project.titleEn" class="project-img" />
            <div class="project-overlay">
              <router-link to="/request-service" class="btn btn-whatsapp btn-sm">
                <i class="fa-brands fa-whatsapp"></i>
                <span>{{ t('projects.requestSimilar') }}</span>
              </router-link>
            </div>
          </div>
          <div class="project-content">
            <h3 class="project-title">{{ isRtl ? project.titleAr : project.titleEn }}</h3>
            <p class="project-desc">{{ isRtl ? project.descAr : project.descEn }}</p>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useLanguage } from '../composables/useLanguage';
import { projectsData } from '../data/projects';

const { t, isRtl } = useLanguage();
const activeFilter = ref('all');

const filteredProjects = computed(() => {
  if (activeFilter.value === 'all') {
    return projectsData;
  }
  return projectsData.filter(p => p.category === activeFilter.value);
});
</script>

<style scoped>
.projects-section {
  background: #FFFFFF;
}

.filter-container {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 3rem;
}

.filter-btn {
  background: var(--bg-light);
  border: 1.5px solid var(--border-light);
  color: var(--text-dark);
  padding: 0.6rem 1.4rem;
  border-radius: var(--radius-pill);
  font-family: inherit;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  transition: var(--transition-fast);
}

.filter-btn:hover {
  border-color: var(--ice-blue);
  color: var(--ice-blue);
}

.filter-btn.active {
  background: var(--primary-blue);
  color: #FFFFFF;
  border-color: var(--primary-blue);
  box-shadow: 0 4px 12px rgba(10, 77, 104, 0.25);
}

.project-card {
  overflow: hidden;
  border-radius: var(--radius-md);
  display: flex;
  flex-direction: column;
}

.project-img-wrapper {
  position: relative;
  height: 240px;
  overflow: hidden;
}

.project-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.project-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(10, 25, 47, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: var(--transition-fast);
}

.project-card:hover .project-overlay {
  opacity: 1;
}

.project-content {
  padding: 1.5rem;
  flex-grow: 1;
}

.project-title {
  font-size: 1.15rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
  color: var(--primary-navy);
}

.project-desc {
  color: var(--text-muted);
  font-size: 0.9rem;
  line-height: 1.5;
}

.btn-sm {
  padding: 0.6rem 1.2rem;
  font-size: 0.88rem;
}
</style>
