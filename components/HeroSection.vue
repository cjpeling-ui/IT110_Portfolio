<script setup lang="ts">
const { portfolio } = usePortfolio()
const profile = computed(() => portfolio.value.profile)
</script>

<template>
  <section id="home" class="section hero-section">
    <div class="container hero-grid">
      <!-- Photo placed on the left on desktop, stacked on mobile -->
      <div class="hero-media">
        <img
          :src="profile.photo"
          :alt="profile.photoAlt"
          width="320"
          height="320"
          class="hero-photo"
        />
      </div>

      <div class="hero-content">
        <span class="section-eyebrow">{{ profile.role }}</span>
        <h1 class="hero-title">
          Hello, I'm <span class="hero-name">{{ profile.name }}</span>.
        </h1>
        <p class="hero-tagline">
          {{ profile.tagline }}
        </p>

        <div class="hero-actions">
          <a href="#projects" class="btn btn-primary">View Projects</a>
          <a href="#contact" class="btn btn-outline">Contact Me</a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  padding-top: 3.5rem;
  padding-bottom: 4rem;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.25rem;
  align-items: center;
}

.hero-media {
  display: flex;
  justify-content: center;
}

.hero-photo {
  width: 220px;
  height: 220px;
  object-fit: cover;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-md);
}

.hero-content {
  text-align: center;
}

.hero-title {
  font-size: clamp(2rem, 4.5vw, 3rem);
  letter-spacing: -0.02em;
  margin-bottom: 1rem;
}

.hero-name {
  color: var(--accent-text);
}

.hero-tagline {
  color: var(--text-secondary);
  font-size: 1.0625rem;
  max-width: 56ch;
  margin: 0 auto 1.75rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.85rem;
}

@media (min-width: 992px) {
  .hero-section {
    padding-top: 5.5rem;
    padding-bottom: 5.5rem;
  }

  .hero-grid {
    grid-template-columns: 300px 1fr;
    gap: 3.5rem;
  }

  .hero-photo {
    width: 280px;
    height: 280px;
  }

  .hero-content {
    text-align: left;
  }

  .hero-tagline {
    margin-left: 0;
  }

  .hero-actions {
    justify-content: flex-start;
  }
}
</style>
