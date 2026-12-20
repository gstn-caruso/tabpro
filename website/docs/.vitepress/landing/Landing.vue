<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import { useData, useRouter, withBase } from 'vitepress'
import Icon from './Icon.vue'
import { repo, useDownloads } from '../downloads'
import { features, specs } from './features'

const { lang } = useData()
const router = useRouter()
const es = computed(() => lang.value === 'es')
const locale = computed(() => es.value ? 'es' : 'en')
const manual = (chapter = 'manual') => withBase((es.value ? '/es/' : '/') + chapter + '.html')
const packages = useDownloads()
const download = repo + '/releases/latest'
const menu = ref(false)
const menuButton = ref<HTMLButtonElement>()
const navigation = ref<HTMLElement>()

async function toggleMenu() {
  menu.value = !menu.value
  await nextTick()
  if (menu.value) navigation.value?.querySelector('a')?.focus()
  else menuButton.value?.focus()
}

const active = ref('overview')
const featuresSection = ref<HTMLElement>()
const sourceSection = ref<HTMLElement>()

function updateNavigation() {
  const threshold = window.innerHeight * 0.4
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
  if (atEnd || sourceSection.value!.getBoundingClientRect().top <= threshold) active.value = 'open-source'
  else if (featuresSection.value!.getBoundingClientRect().top <= threshold) active.value = 'features'
  else active.value = 'overview'
}

onMounted(() => {
  updateNavigation()
  window.addEventListener('scroll', updateNavigation, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', updateNavigation))

function changeLanguage(event: Event) {
  const next = (event.target as HTMLSelectElement).value
  if (next !== locale.value) router.go(withBase(next === 'es' ? '/es/' : '/'))
}

const selected = ref(0)
const preview = ref<HTMLDialogElement>()
const light = ref(false)
const overview = computed(() => withBase(light.value ? '/screenshots/tabpro-light.png' : '/screenshots/tabpro-dark.png'))
const overviewAlt = computed(() => es.value
  ? 'Editor de tabpro en modo ' + (light.value ? 'claro' : 'oscuro')
  : 'Tabpro editor in ' + (light.value ? 'light' : 'dark') + ' mode')
const details = [
  { file: 'fretboard-and-keyboard', height: 259, chapter: 'interface',
    en: 'Fretboard and keyboard', es: 'Diapasón y teclado' },
  { file: 'mix-table', height: 138, chapter: 'mixer',
    en: 'Guitar and bass mixer', es: 'Mezclador de guitarra y bajo' }
]
const enlarged = ref<{ src: string, alt: string }>()

function enlarge(src: string, alt: string) {
  enlarged.value = { src, alt }
  preview.value?.showModal()
}
</script>

<template>
  <div class="landing" @keydown.esc="menu && toggleMenu()">
    <header>
      <div class="container bar">
        <a class="brand" href="#overview" @click="menu = false">
          <img :src="withBase('/tabpro.svg')" width="39" height="39" alt="">
          tabpro
        </a>
        <nav id="navigation" ref="navigation" :class="{ open: menu }" @click="menu = false">
          <a href="#overview" :aria-current="active === 'overview' ? 'location' : undefined">{{ es ? 'Inicio' : 'Overview' }}</a>
          <a href="#features" :aria-current="active === 'features' ? 'location' : undefined">{{ es ? 'Funciones' : 'Features' }}</a>
          <a href="#open-source" :aria-current="active === 'open-source' ? 'location' : undefined">{{ es ? 'Código abierto' : 'Open source' }}</a>
          <a :href="manual()">Manual <Icon name="out" /></a>
        </nav>
        <div class="controls">
          <label class="language">
            <Icon name="globe" />{{ es ? 'ES' : 'EN' }}<Icon name="down" />
            <select :aria-label="es ? 'Idioma' : 'Language'" :value="locale"
              @change="changeLanguage">
              <option value="en">English</option>
              <option value="es">Español</option>
            </select>
          </label>
          <a class="cta small" :href="download">
            <Icon name="download" />{{ es ? 'Descargar' : 'Download' }}
          </a>
          <button class="menu" ref="menuButton" :aria-expanded="menu" aria-controls="navigation"
            :aria-label="es ? 'Menú' : 'Menu'" @click="toggleMenu">
            <Icon :name="menu ? 'close' : 'menu'" />
          </button>
        </div>
      </div>
    </header>
    <main @click="menu = false">
      <section id="overview" class="hero">
        <div class="container stage">
          <div class="pitch">
            <p class="kicker">{{ es ? 'Gratis y de código abierto' : 'Free & open source' }}</p>
            <h1>{{ es ? 'Tus riffs.' : 'Your riffs.' }}<br>
              <em>{{ es ? 'Tus reglas.' : 'Your rules.' }}</em>
            </h1>
            <p class="lead">{{ es
              ? 'Escribí tablaturas de guitarra y bajo, armá arreglos para toda la banda y practicá a tu ritmo con tabpro.'
              : 'Write guitar and bass tabs, arrange full songs, and practice at your own pace with tabpro.' }}</p>
            <div class="actions">
              <a class="cta" :href="download"><Icon name="download" />
                {{ es ? 'Descargar tabpro' : 'Download tabpro' }}
              </a>
              <a class="cta outline" :href="repo"><img :src="withBase('/icons/github.svg')" alt="" width="21" height="21">
                {{ es ? 'Ver en GitHub' : 'View on GitHub' }}
              </a>
            </div>
            <div class="platforms">
              <a :href="packages.windows" title="Windows x64 (.exe)">
                <img :src="withBase('/icons/windows.svg')" alt="">Windows
              </a>
              <a :href="packages.macos" title="macOS Universal (.dmg)">
                <img :src="withBase('/icons/apple.svg')" alt="">macOS
              </a>
              <a :href="packages.linux" title="Debian / Ubuntu (.deb)">
                <img :src="withBase('/icons/linux.svg')" alt="">Linux (.deb)
              </a>
              <a :href="packages.jar" :title="es ? 'Requiere Java 25 para escritorio' : 'Requires a Java 25 desktop runtime'">
                <Icon name="package" />JAR (Java 25)
              </a>
            </div>
          </div>
          <figure class="editor">
            <figcaption>
              {{ es ? 'Tema del editor' : 'Editor theme' }}
              <div class="themes" role="group" :aria-label="es ? 'Tema del editor' : 'Editor theme'">
                <button :aria-pressed="!light" @click="light = false">{{ es ? 'Oscuro' : 'Dark' }}</button>
                <button :aria-pressed="light" @click="light = true">{{ es ? 'Claro' : 'Light' }}</button>
              </div>
            </figcaption>
            <button class="shot" @click="enlarge(overview, overviewAlt)"
              :aria-label="es ? 'Ampliar captura del editor' : 'Enlarge editor screenshot'">
              <img class="editor-view" :src="overview" :alt="overviewAlt" width="1320" height="667" fetchpriority="high">
              <Icon name="expand" />
            </button>
          </figure>
        </div>
      </section>

      <section class="highlights" :aria-label="es ? 'Destacados' : 'Highlights'">
        <div class="container">
          <a v-for="(item, i) in features" :key="item.icon" href="#features" @click="selected = i">
            <Icon :name="item.icon" />
            <div>
              <h2>{{ item[locale].title }}</h2>
              <p>{{ item[locale].summary }}</p>
            </div>
          </a>
        </div>
      </section>

      <section id="features" ref="featuresSection">
        <div class="container block">
          <p class="kicker">{{ es ? 'Funciones' : 'Features' }}</p>
          <h2>{{ es ? 'Descubrí' : 'Inside' }} <em>tabpro</em></h2>
          <div class="showcase">
            <div class="details">
              <figure v-for="detail in details" :key="detail.file">
                <button class="shot" @click="enlarge(withBase('/screenshots/' + detail.file + '.png'), detail[locale])"
                  :aria-label="(es ? 'Ampliar ' : 'Enlarge ') + detail[locale]">
                  <img :src="withBase('/screenshots/' + detail.file + '.png')" :alt="detail[locale]"
                    width="1440" :height="detail.height" loading="lazy">
                  <Icon name="expand" />
                </button>
                <figcaption>
                  <a :href="manual(detail.chapter)">{{ detail[locale] }} <Icon name="right" /></a>
                </figcaption>
              </figure>
            </div>
            <dialog ref="preview" @click.self="preview?.close()">
              <button :aria-label="es ? 'Cerrar' : 'Close'" @click="preview?.close()"><Icon name="close" /></button>
              <img v-if="enlarged" :class="{ 'editor-view': enlarged.src === overview }" :src="enlarged.src" :alt="enlarged.alt">
            </dialog>
            <div class="topics">
              <article v-for="(item, i) in features" :key="item.icon">
                <h3>
                  <button :aria-expanded="selected === i" :aria-controls="item.icon"
                    @click="selected = selected === i ? -1 : i">
                    <Icon :name="item.icon" />{{ item[locale].title }}<Icon name="down" />
                  </button>
                </h3>
                <div v-show="selected === i" :id="item.icon">
                  <p>{{ item[locale].detail }}</p>
                  <a :href="manual(item.chapter)">{{ item[locale].link }} <Icon name="right" /></a>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section class="specs">
        <div class="block container">
          <p class="kicker">{{ es ? 'En detalle' : 'In depth' }}</p>
          <h2>{{ es ? 'Todas las herramientas' : 'The full toolkit' }}</h2>
          <div class="grid">
            <div v-for="spec in specs" :key="spec.chapter">
              <h3><a :href="manual(spec.chapter)">{{ spec[locale][0] }} <Icon name="out" /></a></h3>
              <p>{{ spec[locale][1] }}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="open-source" ref="sourceSection">
        <div class="container block">
          <p class="kicker">{{ es ? 'Licencia MIT' : 'MIT license' }}</p>
          <h2>{{ es ? 'Tu música.' : 'Your music.' }} <em>{{ es ? 'Código abierto.' : 'Open source.' }}</em></h2>
          <p class="lead">{{ es
            ? 'Todas las funciones son gratis. Guardá tus canciones en tu equipo, explorá el código y ayudá a mejorar tabpro en GitHub.'
            : 'Every feature is free. Keep your songs on your computer, explore the code and help shape tabpro on GitHub.' }}</p>
          <div class="actions">
            <a class="cta" :href="download"><Icon name="download" />{{ es ? 'Descargar tabpro' : 'Download tabpro' }}</a>
            <a class="cta outline" :href="repo + '/blob/main/docs/DEVELOPMENT.md'"><Icon name="code" />{{ es ? 'Cómo colaborar' : 'Contribute' }}</a>
          </div>
        </div>
      </section>
    </main>
    <footer>
      <div class="container">
        <a class="brand" href="#overview"><img :src="withBase('/tabpro.svg')" alt="" width="30" height="30">tabpro</a>
        <a :href="manual()">Manual</a>
        <a :href="repo">GitHub</a>
        <a :href="repo + '/issues/new'">{{ es ? 'Informar un error' : 'Report a bug' }}</a>
        <a :href="repo + '/blob/main/LICENSE'">{{ es ? 'Licencia MIT' : 'MIT license' }}</a>
      </div>
    </footer>
  </div>
</template>

<style scoped src="./landing.css"></style>
