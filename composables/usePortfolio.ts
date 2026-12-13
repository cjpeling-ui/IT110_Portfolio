import { portfolioData, type ProjectItem } from '~/data/portfolio'

export type PortfolioPayload = typeof portfolioData

interface PortfolioApiResponse {
  ok: boolean
  data?: PortfolioPayload
  meta?: {
    source?: string
    generatedAt?: string
    availableTags?: string[]
    projectCount?: number
  }
  message?: string
}

function collectLocalTags(projects: ProjectItem[]): string[] {
  const tags = new Set<string>()
  for (const project of projects) {
    for (const tag of project.tags) {
      tags.add(tag)
    }
  }
  return Array.from(tags).sort((a, b) => a.localeCompare(b))
}

/**
 * Shared portfolio state backed by the PHP API (/api/portfolio.php),
 * with local portfolioData as a seamless fallback when PHP is offline.
 */
export function usePortfolio() {
  const config = useRuntimeConfig()

  const portfolio = useState<PortfolioPayload>('portfolio-data', () => ({
    ...portfolioData
  }))
  const availableTags = useState<string[]>('portfolio-tags', () =>
    collectLocalTags(portfolioData.projects)
  )
  const isLoading = useState<boolean>('portfolio-loading', () => false)
  const isPhpConnected = useState<boolean>('portfolio-php-ok', () => false)

  async function fetchPortfolio(options?: { tag?: string; q?: string }) {
    isLoading.value = true
    try {
      const params = new URLSearchParams()
      if (options?.tag && options.tag !== 'All') {
        params.set('tag', options.tag)
      }
      if (options?.q?.trim()) {
        params.set('q', options.q.trim())
      }

      const queryString = params.toString()
      const url = queryString
        ? `${config.public.portfolioApiUrl}?${queryString}`
        : config.public.portfolioApiUrl

      const res = await fetch(url)
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`)
      }

      const json = (await res.json()) as PortfolioApiResponse
      if (!json.ok || !json.data) {
        throw new Error(json.message || 'Invalid response from PHP API')
      }

      portfolio.value = json.data
      if (json.meta?.availableTags) {
        availableTags.value = json.meta.availableTags
      }
      isPhpConnected.value = true
    } catch {
      // Fallback to local static data with client-side filtering if PHP server isn't running
      isPhpConnected.value = false
      const tag = options?.tag
      const q = options?.q?.trim().toLowerCase() ?? ''

      const filtered = portfolioData.projects.filter((project) => {
        const matchesTag = !tag || tag === 'All' || project.tags.includes(tag)
        const matchesQuery =
          !q ||
          project.title.toLowerCase().includes(q) ||
          project.description.toLowerCase().includes(q) ||
          project.tags.some((t) => t.toLowerCase().includes(q))
        return matchesTag && matchesQuery
      })

      portfolio.value = {
        ...portfolioData,
        projects: filtered
      }
      availableTags.value = collectLocalTags(portfolioData.projects)
    } finally {
      isLoading.value = false
    }
  }

  return {
    portfolio,
    availableTags,
    isLoading,
    isPhpConnected,
    fetchPortfolio
  }
}
