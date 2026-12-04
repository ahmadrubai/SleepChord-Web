import { useEffect, useState } from 'react'

export interface ReleaseInfo {
  version: string
  downloadUrl: string
  releaseUrl: string
  publishedAt: string | null
  fileSize: string | null
  assetName: string | null
  verified: boolean
}

const RELEASES_PAGE = 'https://github.com/ahmadrubai/SleepChord/releases'

const FALLBACK_RELEASE: ReleaseInfo = {
  version: 'v2.0.3',
  downloadUrl:
    'https://github.com/ahmadrubai/SleepChord/releases/download/v2.0.3/SleepChord-Setup-2.0.3-x64.exe',
  releaseUrl: 'https://github.com/ahmadrubai/SleepChord/releases/tag/v2.0.3',
  publishedAt: 'Dec 4, 2026',
  fileSize: '11.4 MB',
  assetName: 'SleepChord-Setup-2.0.3-x64.exe',
  verified: true,
}

function formatBytes(bytes?: number): string | null {
  if (!bytes || !Number.isFinite(bytes) || bytes <= 0) return null
  const mb = bytes / (1024 * 1024)
  return `${mb.toFixed(1)} MB`
}

function formatDate(iso?: string): string | null {
  if (!iso) return null
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return null
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function useLatestRelease(): ReleaseInfo {
  const [release, setRelease] = useState<ReleaseInfo>(FALLBACK_RELEASE)

  useEffect(() => {
    let cancelled = false

    async function fetchRelease() {
      try {
        const res = await fetch(
          'https://api.github.com/repos/ahmadrubai/SleepChord/releases/latest',
          { headers: { Accept: 'application/vnd.github+json' } }
        )
        if (!res.ok) return
        const data = await res.json()
        if (cancelled || !data?.tag_name) return

        const assets: Array<{
          name?: string
          browser_download_url?: string
          size?: number
        }> = Array.isArray(data.assets) ? data.assets : []

        const winAsset = assets.find((a) => /\.(exe|msi)$/i.test(a.name ?? ''))

        setRelease({
          version: data.tag_name,
          downloadUrl: winAsset?.browser_download_url || data.html_url || RELEASES_PAGE,
          releaseUrl: data.html_url || RELEASES_PAGE,
          publishedAt: formatDate(data.published_at),
          fileSize: formatBytes(winAsset?.size),
          assetName: winAsset?.name ?? null,
          verified: Boolean(winAsset?.browser_download_url),
        })
      } catch {
        // Fall back gracefully to GitHub Releases page
      }
    }

    fetchRelease()
    return () => {
      cancelled = true
    }
  }, [])

  return release
}
