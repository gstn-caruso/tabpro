import { onMounted, ref } from 'vue'

const project = 'gstn-caruso/tabpro'
export const repo = 'https://github.com/' + project
const releases = repo + '/releases/download/'

function packages(version: string) {
  const base = releases + 'v' + version + '/'
  const prefix = base + 'tabpro_' + version + '_'
  return {
    windows: prefix + 'windows-x64.exe',
    portable: prefix + 'windows-x64.zip',
    macos: prefix + 'macos-universal.dmg',
    linux: prefix + 'all.deb',
    jar: base + 'tabpro-app-' + version + '.jar'
  }
}

export function useDownloads() {
  // Pages and desktop releases ship independently. Keep working static links
  // for visitors without JavaScript or when GitHub limits API requests.
  const links = ref(packages(import.meta.env.TABPRO_VERSION))

  onMounted(async () => {
    try {
      const response = await fetch('https://api.github.com/repos/' + project + '/releases/latest')
      if (!response.ok) return
      const release = await response.json()
      const version = /^v(\d+\.\d+\.\d+)$/.exec(release.tag_name)?.[1]
      if (!version) return
      const urls = new Set(release.assets.map((asset: { browser_download_url: string }) => asset.browser_download_url))
      const latest = packages(version)
      for (const key of Object.keys(latest) as (keyof typeof latest)[]) {
        if (urls.has(latest[key])) links.value[key] = latest[key]
      }
    } catch {
      // The statically rendered download links remain available.
    }
  })
  return links
}
