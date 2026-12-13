<script setup lang="ts">
const { portfolio } = usePortfolio()
const skills = computed(() => portfolio.value.skills)
</script>

<template>
  <section id="skills" class="section">
    <div class="container">
      <div class="section-header">
        <span class="section-eyebrow">Skills</span>
        <h2 class="section-title">Technical Stack</h2>
        <p class="section-subtitle">
          Core languages, frameworks, and tools I use to build responsive,
          full-stack web applications.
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
}

@media (min-width: 992px) {
  .skills-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
