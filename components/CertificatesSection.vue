<script setup lang="ts">
const { portfolio } = usePortfolio()
const certificates = computed(() => portfolio.value.certificates)
</script>

<template>
  <section id="certificates" class="section section-alt">
    <div class="container">
      <div class="section-header">
        <span class="section-eyebrow">Certificates</span>
        <h2 class="section-title">Certificates</h2>
        <p class="section-subtitle">
          A selection of completed courses and professional credentials.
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
            <h3 class="certificate-title">{{ certificate.title }}</h3>
            <p class="certificate-description">{{ certificate.description }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.certificates-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

.certificate-card {
  display: flex;
  flex-direction: column;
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
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 1.35rem;
}

.certificate-title {
  font-size: 1.125rem;
  margin-bottom: 0.5rem;
}

.certificate-description {
  color: var(--text-secondary);
  font-size: 0.9375rem;
  margin-bottom: 0;
}

@media (min-width: 576px) {
  .certificates-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 992px) {
  .certificates-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
