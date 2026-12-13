<script setup lang="ts">
const { portfolio, availableTags, isLoading, fetchPortfolio } = usePortfolio()

const projects = computed(() => portfolio.value.projects)
const selectedTag = ref('All')
const searchQuery = ref('')

function selectTag(tag: string) {
  selectedTag.value = tag
  fetchPortfolio({ tag: selectedTag.value, q: searchQuery.value })
}

let searchTimer: ReturnType<typeof setTimeout> | undefined
function onSearchInput() {
  clearTimeout(searchTimer)
  searchTimer = setTimeout(() => {
    fetchPortfolio({ tag: selectedTag.value, q: searchQuery.value })
  }, 200)
}
</script>

<template>
  <section id="projects" class="section section-alt">
    <div class="container">
      <div class="section-header">
        <span class="section-eyebrow">Projects</span>
        <h2 class="section-title">Selected Work</h2>
        <p class="section-subtitle">
          A collection of academic and personal projects demonstrating frontend
          craft and PHP backend integration.
        </p>
      </div>

      <div class="projects-toolbar">
        <div class="filter-pills" role="group" aria-label="Filter projects by technology">
          <button
            v-for="tag in ['All', ...availableTags]"
            :key="tag"
            type="button"
            class="filter-pill"
            :class="{ active: selectedTag === tag }"
            @click="selectTag(tag)"
          >
            {{ tag }}
          </button>
        </div>

        <input
          v-model="searchQuery"
          type="search"
          aria-label="Search projects"
          placeholder="Search projects..."
          class="project-search"
          @input="onSearchInput"
        />
      </div>

      <p v-if="!isLoading && projects.length === 0" class="projects-empty">
        No projects match your current filter.
      </p>

      <div v-else class="projects-grid">
        <article
          v-for="project in projects"
          :key="project.id"
          class="project-card"
        >
          <div class="project-thumb-wrap">
            <img
              :src="project.image"
              :alt="project.imageAlt"
              width="640"
              height="400"
              loading="lazy"
              class="project-thumb"
            />
          </div>

          <div class="project-body">
            <h3 class="project-title">{{ project.title }}</h3>
            <p class="project-desc">{{ project.description }}</p>

            <ul class="project-tags" aria-label="Technologies used">
              <li v-for="tag in project.tags" :key="tag" class="project-tag">
                {{ tag }}
              </li>
            </ul>

            <div class="project-links">
              <a
                :href="project.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="project-link"
              >
                Live Demo
                <span aria-hidden="true">&rarr;</span>
              </a>
              <a
                :href="project.repoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="project-link secondary"
              >
                Source Code
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects-toolbar {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.75rem;
}

.filter-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.filter-pill {
  padding: 0.4rem 0.85rem;
  font-size: 0.85rem;
  font-weight: 500;
  border-radius: 999px;
  border: 1px solid var(--border-color);
  background-color: var(--bg-card);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter-pill:hover {
  border-color: var(--accent-secondary);
  color: var(--text-primary);
}

.filter-pill.active {
  background-color: var(--accent-soft);
  border-color: var(--accent-secondary);
  color: var(--accent-text);
}

.project-search {
  width: 100%;
  max-width: 280px;
  padding: 0.55rem 0.85rem;
  border-radius: 8px;
  border: 1px solid var(--border-color);
  background-color: var(--bg-card);
  color: var(--text-primary);
  font-size: 0.9rem;
}

.project-search:focus {
  outline: none;
  border-color: var(--accent-secondary);
}

.projects-empty {
  color: var(--text-secondary);
  padding: 2rem 0;
}

@media (min-width: 768px) {
  .projects-toolbar {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.projects-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

.project-card {
  display: flex;
  flex-direction: column;
  background-color: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.project-card:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow-md);
}

.project-thumb-wrap {
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-bottom: 1px solid var(--border-color);
  background-color: var(--bg-secondary);
}

.project-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.project-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 1.35rem;
}

.project-title {
  font-size: 1.125rem;
  margin-bottom: 0.5rem;
}

.project-desc {
  color: var(--text-secondary);
  font-size: 0.9375rem;
  margin-bottom: 1.1rem;
  flex: 1;
}

.project-tags {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 1.15rem;
}

.project-tag {
  font-size: 0.78rem;
  font-weight: 500;
  padding: 0.2rem 0.6rem;
  border-radius: 6px;
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
}

.project-links {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  padding-top: 0.85rem;
  border-top: 1px solid var(--border-color);
}

.project-link {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--accent-text);
}

.project-link:hover {
  text-decoration: underline;
}

.project-link.secondary {
  color: var(--text-secondary);
  font-weight: 500;
}

@media (min-width: 576px) {
  .projects-toolbar {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.75rem;
}

.filter-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.filter-pill {
  padding: 0.4rem 0.85rem;
  font-size: 0.85rem;
  font-weight: 500;
  border-radius: 999px;
  border: 1px solid var(--border-color);
  background-color: var(--bg-card);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter-pill:hover {
  border-color: var(--accent-secondary);
  color: var(--text-primary);
}

.filter-pill.active {
  background-color: var(--accent-soft);
  border-color: var(--accent-secondary);
  color: var(--accent-text);
}

.project-search {
  width: 100%;
  max-width: 280px;
  padding: 0.55rem 0.85rem;
  border-radius: 8px;
  border: 1px solid var(--border-color);
  background-color: var(--bg-card);
  color: var(--text-primary);
  font-size: 0.9rem;
}

.project-search:focus {
  outline: none;
  border-color: var(--accent-secondary);
}

.projects-empty {
  color: var(--text-secondary);
  padding: 2rem 0;
}

@media (min-width: 768px) {
  .projects-toolbar {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.projects-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 992px) {
  .projects-toolbar {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.75rem;
}

.filter-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.filter-pill {
  padding: 0.4rem 0.85rem;
  font-size: 0.85rem;
  font-weight: 500;
  border-radius: 999px;
  border: 1px solid var(--border-color);
  background-color: var(--bg-card);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter-pill:hover {
  border-color: var(--accent-secondary);
  color: var(--text-primary);
}

.filter-pill.active {
  background-color: var(--accent-soft);
  border-color: var(--accent-secondary);
  color: var(--accent-text);
}

.project-search {
  width: 100%;
  max-width: 280px;
  padding: 0.55rem 0.85rem;
  border-radius: 8px;
  border: 1px solid var(--border-color);
  background-color: var(--bg-card);
  color: var(--text-primary);
  font-size: 0.9rem;
}

.project-search:focus {
  outline: none;
  border-color: var(--accent-secondary);
}

.projects-empty {
  color: var(--text-secondary);
  padding: 2rem 0;
}

@media (min-width: 768px) {
  .projects-toolbar {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.projects-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
