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
