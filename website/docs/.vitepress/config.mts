import { readFileSync } from 'node:fs'
import { defineConfig } from 'vitepress'

const pom = readFileSync(new URL('../../../pom.xml', import.meta.url), 'utf8')
const version = pom.match(/<version>(\d+\.\d+\.\d+)<\/version>/)?.[1]
if (!version) throw new Error('Missing tabpro version in pom.xml')

const repo = 'https://github.com/gstn-caruso/tabpro'
const chapters = [
  ['Start here', 'Primeros pasos', [
    ['manual', 'Introduction', 'Introducción'],
    ['installation', 'Installation', 'Instalación'],
    ['interface', 'Interface', 'Interfaz']
  ]],
  ['Write music', 'Escritura', [
    ['editing', 'Editing', 'Edición'],
    ['notation', 'Music notation', 'Notación musical'],
    ['tools', 'Chords, scales & tuner', 'Acordes, escalas y afinador']
  ]],
  ['Listen & share', 'Audio y archivos', [
    ['playback', 'Playback', 'Reproducción'],
    ['mixer', 'Mixer', 'Mezclador'],
    ['files', 'File formats', 'Formatos de archivo'],
    ['printing', 'Printing & PDF', 'Impresión y PDF']
  ]],
  ['Reference', 'Referencia', [
    ['shortcuts', 'Keyboard shortcuts', 'Atajos de teclado'],
    ['accessibility', 'Accessibility', 'Accesibilidad']
  ]]
] as const

function navigation(es: boolean) {
  const prefix = es ? '/es/' : '/'
  return {
    nav: [
      { text: es ? 'Descargas' : 'Downloads', link: repo + '/releases/latest' },
      { text: es ? 'Informar un error' : 'Report a bug', link: repo + '/issues/new' }
    ],
    sidebar: chapters.map(([en, spanish, pages]) => ({
      text: es ? spanish : en,
      items: pages.map(([slug, title, titulo]) => ({
        text: es ? titulo : title, link: prefix + slug
      }))
    }))
  }
}

export default defineConfig({
  base: '/tabpro/',
  vite: { define: { 'import.meta.env.TABPRO_VERSION': JSON.stringify(version) } },
  head: [['link', { rel: 'icon', href: '/tabpro/tabpro.svg' }]],
  title: 'tabpro',
  description: 'User manual for the tabpro guitar tablature and score editor',
  locales: {
    root: { label: 'English', lang: 'en', themeConfig: navigation(false) },
    es: {
      label: 'Español', lang: 'es',
      description: 'Manual de tabpro, editor de tablaturas y partituras',
      themeConfig: {
        ...navigation(true),
        outline: { label: 'En esta página' },
        docFooter: { prev: 'Anterior', next: 'Siguiente' },
        sidebarMenuLabel: 'Menú', returnToTopLabel: 'Volver arriba',
        darkModeSwitchLabel: 'Tema', langMenuLabel: 'Idioma',
        lightModeSwitchTitle: 'Usar tema claro', darkModeSwitchTitle: 'Usar tema oscuro',
        skipToContentLabel: 'Saltar al contenido'
      }
    }
  },
  themeConfig: {
    logo: '/tabpro.svg',
    socialLinks: [{ icon: 'github', link: repo }],
    search: {
      provider: 'local',
      options: {
        locales: {
          es: {
            translations: {
              button: { buttonText: 'Buscar', buttonAriaLabel: 'Buscar' },
              modal: {
                displayDetails: 'Mostrar detalles', resetButtonTitle: 'Borrar búsqueda',
                backButtonTitle: 'Volver', noResultsText: 'Sin resultados para',
                footer: { selectText: 'seleccionar', navigateText: 'navegar', closeText: 'cerrar' }
              }
            }
          }
        }
      }
    }
  }
})
