<script setup lang="ts">
const { initTheme } = useTheme()
const { fetchPortfolio } = usePortfolio()

onMounted(() => {
  initTheme()
  fetchPortfolio()
})
</script>

<template>
  <div class="app-shell">
    <AppHeader />
    <main>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <CertificatesSection />
      <ContactSection />
    </main>
    <AppFooter />
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding-top: var(--header-height);
}

main {
  flex: 1;
}
</style>
