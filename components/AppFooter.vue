<script setup lang="ts">
const { portfolio } = usePortfolio()
const profile = computed(() => portfolio.value.profile)
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <p class="footer-copy">
        &copy; {{ currentYear }} {{ profile.name }}. Built with Nuxt 3 &amp; PHP.
      </p>

      <div class="footer-links">
        <a href="#home">Top</a>
        <a :href="profile.github" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a :href="`mailto:${profile.email}`">Email</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  border-top: 1px solid var(--border-color);
  background-color: var(--bg-secondary);
  padding: 1.75rem 0;
}

.footer-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  text-align: center;
}

.footer-copy {
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.footer-links {
  display: flex;
  gap: 1.25rem;
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.footer-links a:hover {
  color: var(--accent-text);
}

@media (min-width: 576px) {
  .footer-inner {
    flex-direction: row;
    text-align: left;
  }
}
</style>
