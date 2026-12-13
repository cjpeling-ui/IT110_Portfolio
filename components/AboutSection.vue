<script setup lang="ts">
const { portfolio } = usePortfolio()
const about = computed(() => portfolio.value.about)
</script>

<template>
  <section id="about" class="section section-alt">
    <div class="container">
      <div class="section-header">
        <span class="section-eyebrow">About</span>
        <h2 class="section-title">Background &amp; Focus</h2>
      </div>

      <div class="about-grid">
        <p class="about-summary">
          {{ about.summary }}
        </p>

        <dl class="highlights-list">
          <div
            v-for="item in about.highlights"
            :key="item.label"
            class="highlight-item"
          >
            <dt class="highlight-label">{{ item.label }}</dt>
            <dd class="highlight-value">{{ item.value }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: start;
}

.about-summary {
  color: var(--text-secondary);
  font-size: 1.03125rem;
  line-height: 1.75;
}

.highlights-list {
  display: grid;
  gap: 1rem;
}

.highlight-item {
  padding: 1rem 1.25rem;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
}

.highlight-label {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--accent-text);
  margin-bottom: 0.25rem;
}

.highlight-value {
  color: var(--text-primary);
  font-weight: 500;
  font-size: 0.95rem;
}

@media (min-width: 992px) {
  .about-grid {
    grid-template-columns: 1.15fr 0.85fr;
    gap: 3rem;
  }
}
</style>
