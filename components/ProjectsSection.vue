<script setup lang="ts">
const { portfolio } = usePortfolio()
const projects = computed(() => portfolio.value.projects)
</script>

<template>
  <section id="projects" class="section section-alt">
    <div class="container">
      <div class="section-header">
        <span class="section-eyebrow">Projects</span>
        <h2 class="section-title">Selected Projects</h2>
        <p class="section-subtitle">
          Academic projects and applications built with modern frontend,
          mobile, and backend technologies.
        </p>
      </div>

      <div class="projects-grid">
        <article
          v-for="(project, index) in projects"
          :key="project.id"
          class="project-card"
        >
          <div class="project-preview-wrap">
            <img
              :src="project.preview"
              :alt="project.previewAlt"
              loading="lazy"
              class="project-preview"
            />
          </div>
          <div class="project-number" aria-hidden="true">
            {{ String(index + 1).padStart(2, '0') }}
          </div>
          <div class="project-body">
            <h3 class="project-title">{{ project.title }}</h3>
            <p class="project-description">{{ project.description }}</p>
            <ul class="project-technologies" aria-label="Technologies used">
              <li
                v-for="technology in project.technologies"
                :key="technology"
                class="project-technology"
              >
                {{ technology }}
              </li>
            </ul>
            <a
              :href="project.liveUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="project-link"
            >
              View GitHub
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

.project-card {
  position: relative;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.project-preview-wrap {
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-bottom: 1px solid var(--border-color);
  background-color: var(--bg-secondary);
}

.project-preview {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.project-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
}

.project-number {
  position: absolute;
  top: 1.25rem;
  left: 1.25rem;
  padding: 0.35rem 0.65rem;
  border-radius: 999px;
  background-color: rgba(255, 255, 255, 0.92);
  font-family: var(--font-heading);
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--accent-text);
  line-height: 1;
}

.project-body {
  position: relative;
  padding: 1.5rem;
}

.project-title {
  font-size: 1.25rem;
  margin-bottom: 0.65rem;
}

.project-description {
  color: var(--text-secondary);
  font-size: 0.9375rem;
  margin-bottom: 1.1rem;
}

.project-technologies {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 1.25rem;
}

.project-technology {
  padding: 0.25rem 0.65rem;
  border: 1px solid var(--border-color);
  border-radius: 999px;
  color: var(--text-secondary);
  font-size: 0.78rem;
  font-weight: 500;
}

.project-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: var(--accent-text);
  font-size: 0.875rem;
  font-weight: 600;
}

.project-link:hover {
  text-decoration: underline;
}

@media (min-width: 768px) {
  .projects-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 992px) {
  .projects-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
