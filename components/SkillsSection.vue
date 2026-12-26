<script setup lang="ts">
const { portfolio } = usePortfolio()
const skills = computed(() => portfolio.value.skills)
const certificates = computed(() => portfolio.value.certificates)
</script>

<template>
  <section id="skills-certificates" class="section">
    <div class="container">
      <div class="section-header">
        <span class="section-eyebrow">Skills &amp; Certificates</span>
        <h2 class="section-title">Capabilities &amp; Achievements</h2>
        <p class="section-subtitle">
          Core languages, frameworks, and tools I use.
        </p>
      </div>

      <div class="subsection-header">
        <h3 class="subsection-title">Certificates</h3>
        <p class="subsection-description">
          Completed courses and professional credentials.
        </p>
      </div>

      <div class="certificates-grid">
        <article
          v-for="certificate in certificates"
          :key="certificate.id"
          class="certificate-card"
        >
          <div class="certificate-image-wrap">
            <img
              :src="certificate.image"
              :alt="certificate.imageAlt"
              loading="lazy"
              class="certificate-image"
            />
          </div>
          <div class="certificate-body">
            <h4 class="certificate-title">{{ certificate.title }}</h4>
            <p class="certificate-description">
              {{ certificate.description }}
            </p>
          </div>
        </article>
      </div>

      <div class="subsection-header skills-subsection">
        <h3 class="subsection-title">Skills</h3>
        <p class="subsection-description">
          Languages, frameworks, databases, and tools.
        </p>
      </div>

      <div class="skills-grid">
        <article
          v-for="group in skills"
          :key="group.category"
          class="skill-card"
        >
          <h3 class="skill-category">{{ group.category }}</h3>
          <ul class="skill-list">
            <li v-for="item in group.items" :key="item" class="skill-tag">
              {{ item }}
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

.subsection-header {
  margin-top: 3.5rem;
  margin-bottom: 1.5rem;
}

.skills-subsection {
  margin-top: 4.5rem;
  padding-top: 2.5rem;
  border-top: 1px solid var(--border-color);
}

.subsection-title {
  font-size: 1.35rem;
  margin-bottom: 0.35rem;
}

.subsection-description {
  color: var(--text-secondary);
}

.certificates-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

.certificate-card {
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.certificate-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
}

.certificate-image-wrap {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-bottom: 1px solid var(--border-color);
  background-color: var(--bg-secondary);
}

.certificate-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.certificate-body {
  padding: 1.35rem;
}

.certificate-title {
  font-size: 1.125rem;
  margin-bottom: 0.5rem;
}

.certificate-description {
  color: var(--text-secondary);
  font-size: 0.9375rem;
}

.skill-card {
  padding: 1.5rem;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.skill-category {
  font-size: 1.0625rem;
  margin-bottom: 1rem;
  color: var(--text-primary);
}

.skill-list {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.skill-tag {
  padding: 0.35rem 0.75rem;
  font-size: 0.875rem;
  font-weight: 500;
  border-radius: 999px;
  background-color: var(--accent-soft);
  color: var(--accent-text);
}

@media (min-width: 576px) {
  .skills-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .certificates-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 992px) {
  .skills-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .certificates-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
