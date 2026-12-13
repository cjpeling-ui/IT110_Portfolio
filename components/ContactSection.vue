<script setup lang="ts">
const { portfolio } = usePortfolio()
const profile = computed(() => portfolio.value.profile)
</script>

<template>
  <section id="contact" class="section">
    <div class="container">
      <div class="section-header">
        <span class="section-eyebrow">Contact</span>
        <h2 class="section-title">Get in Touch</h2>
        <p class="section-subtitle">
          Have an OJT opportunity, project inquiry, or question? Reach out
          directly by email or connect through my profiles below.
        </p>
      </div>

      <div class="contact-grid">
        <div class="contact-info">
          <div class="info-card">
            <h3 class="info-title">Direct Details</h3>
            <ul class="info-list">
              <li>
                <span class="info-label">Email</span>
                <a :href="`mailto:${profile.email}`" class="info-link">
                  {{ profile.email }}
                </a>
              </li>
              <li>
                <span class="info-label">Location</span>
                <span>{{ profile.location }}</span>
              </li>
              <li>
                <span class="info-label">GitHub</span>
                <a
                  :href="profile.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="info-link"
                >
                  {{ profile.github }}
                </a>
              </li>
              <li>
                <span class="info-label">LinkedIn</span>
                <a
                  :href="profile.linkedin"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="info-link"
                >
                  {{ profile.linkedin }}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div class="info-card direct-card">
          <h3 class="info-title">Let's Connect</h3>
          <p class="direct-copy">
            I'm currently open to OJT / internship opportunities and collaborative
            web development projects. Click below to start an email directly.
          </p>
          <div class="direct-actions">
            <a
              :href="`mailto:${profile.email}?subject=Portfolio%20Inquiry`"
              class="btn btn-primary"
            >
              Email {{ profile.name }}
            </a>
            <a
              :href="profile.github"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-outline"
            >
              GitHub Profile
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

.info-card {
  padding: 1.5rem;
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
}

.info-title {
  font-size: 1.0625rem;
  margin-bottom: 1.25rem;
}

.info-list {
  list-style: none;
  display: grid;
  gap: 1rem;
}

.info-list li {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  word-break: break-word;
}

.info-label {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-secondary);
}

.info-link {
  color: var(--accent-text);
  font-weight: 500;
}

.info-link:hover {
  text-decoration: underline;
}

.contact-form {
  display: grid;
  gap: 1.15rem;
  padding: 1.5rem;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.15rem;
}

.form-group {
  display: grid;
  gap: 0.4rem;
}

.form-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-primary);
}

.form-control {
  width: 100%;
  padding: 0.65rem 0.85rem;
  border-radius: 8px;
  border: 1px solid var(--border-color);
  background-color: var(--bg-primary);
  color: var(--text-primary);
  transition: border-color 0.2s ease;
}

.form-control:focus {
  outline: none;
  border-color: var(--accent-secondary);
}

.form-feedback {
  padding: 0.75rem 1rem;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 500;
}

.form-feedback.success {
  background-color: var(--success-bg);
  color: var(--success-text);
}

.form-feedback.error {
  background-color: var(--error-bg);
  color: var(--error-text);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
}

@media (min-width: 576px) {
  .form-row {
    grid-template-columns: 1fr 1fr;
  }
}

.direct-card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1.25rem;
}

.direct-copy {
  color: var(--text-secondary);
  line-height: 1.7;
}

.direct-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

@media (min-width: 992px) {
  .contact-grid {
    grid-template-columns: 0.9fr 1.1fr;
    gap: 2.5rem;
  }
}
</style>
