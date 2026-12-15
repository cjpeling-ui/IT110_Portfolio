import { portfolioData } from '~/data/portfolio'

export type PortfolioPayload = typeof portfolioData

interface PortfolioApiResponse {
  ok: boolean
  data?: PortfolioPayload
  meta?: Record<string, unknown>
  message?: string
}

/**
 * Shared portfolio state backed by local data, with optional PHP API loading.
 */
export function usePortfolio() {
  const config = useRuntimeConfig()

  const portfolio = useState<PortfolioPayload>('portfolio-data', () => ({
    ...portfolioData
  }))
  const availableTags = useState<string[]>('portfolio-tags', () => [])
  const isLoading = useState<boolean>('portfolio-loading', () => false)
  const isPhpConnected = useState<boolean>('portfolio-php-ok', () => false)

  async function fetchPortfolio() {
    isLoading.value = true
    try {
      const url = config.public.portfolioApiUrl
      if (!url) {
        portfolio.value = { ...portfolioData }
        isPhpConnected.value = false
        return
      }

      const res = await fetch(url)
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`)
      }

      const json = (await res.json()) as PortfolioApiResponse
      if (!json.ok || !json.data) {
        throw new Error(json.message || 'Invalid response from PHP API')
      }

      portfolio.value = json.data
      if (Array.isArray(json.meta?.availableTags)) {
        availableTags.value = json.meta.availableTags as string[]
      }
      isPhpConnected.value = true
    } catch {
      isPhpConnected.value = false
      portfolio.value = { ...portfolioData }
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
