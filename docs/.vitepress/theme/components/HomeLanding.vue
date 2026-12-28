<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { HOME_COPY, type LocaleKey } from '../content/home'
import AuthCompare from './AuthCompare.vue'

const { lang, localeIndex } = useData()

const locale = computed<LocaleKey>(() =>
  localeIndex.value === 'zh' || lang.value.toLowerCase().startsWith('zh') ? 'zh' : 'en'
)

const copy = computed(() => HOME_COPY[locale.value])
const homePath = computed(() => (locale.value === 'zh' ? '/zh/' : '/'))
const introPath = computed(() => (locale.value === 'zh' ? '/zh/guide/intro' : '/guide/intro'))
const installPath = computed(() => (locale.value === 'zh' ? '/zh/guide/installation' : '/guide/installation'))
const iconSrc = computed(() => withBase('/favicon.svg'))

const formats = ['APK', 'APKS', 'APKM', 'XAPK', 'ZIP']

function href(path: string) {
  return path.startsWith('http') ? path : withBase(path)
}
</script>

<template>
  <div class="ix-home" :class="{ 'ix-home-zh': locale === 'zh' }">
    <section class="ix-hero" aria-labelledby="ix-hero-title">
      <div class="ix-hero-copy">
        <p class="ix-kicker">{{ copy.kicker }}</p>
        <h1 id="ix-hero-title">{{ copy.title }}</h1>
        <p class="ix-lead">{{ copy.lead }}</p>
        <p v-if="copy.quote" class="ix-quote">{{ copy.quote }}</p>
        <div class="ix-hero-actions">
          <a class="ix-btn ix-btn-primary" :href="href(introPath)">{{ copy.ctaStart }}</a>
          <a class="ix-btn ix-btn-secondary" :href="href(installPath)">{{ copy.ctaDocs }}</a>
          <a
            class="ix-btn ix-btn-ghost"
            href="https://github.com/Saeed-io/Sidelo-Installer/releases"
            target="_blank"
            rel="noreferrer"
          >
            {{ copy.ctaReleases }}
          </a>
          <a
            class="ix-btn ix-btn-ghost"
            href="https://github.com/Saeed-io/Sidelo-Installer"
            target="_blank"
            rel="noreferrer"
          >
            {{ copy.ctaRepo }}
          </a>
        </div>
        <div class="ix-formats" :aria-label="copy.formatsLabel">
          <span class="ix-formats-label">{{ copy.formatsLabel }}</span>
          <ul>
            <li v-for="format in formats" :key="format">{{ format }}</li>
          </ul>
        </div>
      </div>

      <div class="ix-hero-visual">
        <div class="ix-device" aria-hidden="true">
          <div class="ix-device-bar">
            <span></span><span></span><span></span>
          </div>
          <div class="ix-device-body">
            <img :src="iconSrc" alt="" width="88" height="88" />
            <strong>Sidelo Installer</strong>
            <p>APKS · Shizuku · Material 3</p>
            <div class="ix-device-progress"><i></i></div>
            <div class="ix-device-meta">
              <span>Dialog</span>
              <span>Dex2oat</span>
              <span>Miuix</span>
            </div>
          </div>
        </div>
        <img class="ix-hero-icon" :src="iconSrc" alt="Sidelo" width="96" height="96" />
      </div>
    </section>

    <section class="ix-stats" :aria-label="locale === 'zh' ? '亮点' : 'Highlights'">
      <article v-for="stat in copy.stats" :key="stat.value">
        <strong>{{ stat.value }}</strong>
        <span>{{ stat.label }}</span>
      </article>
    </section>

    <section class="ix-section" aria-labelledby="ix-features-title">
      <p class="ix-kicker">{{ copy.featuresEyebrow }}</p>
      <h2 id="ix-features-title">{{ copy.featuresTitle }}</h2>
      <p class="ix-section-lead">{{ copy.featuresLead }}</p>
      <div class="ix-feature-grid">
        <article v-for="feature in copy.features" :key="feature.title" class="ix-card">
          <h3>{{ feature.title }}</h3>
          <p>{{ feature.body }}</p>
        </article>
      </div>
    </section>

    <section class="ix-section ix-section-tonal" aria-labelledby="ix-auth-title">
      <p class="ix-kicker">{{ copy.authEyebrow }}</p>
      <h2 id="ix-auth-title">{{ copy.authTitle }}</h2>
      <p class="ix-section-lead">{{ copy.authLead }}</p>
      <AuthCompare :copy="copy" />
    </section>

    <section class="ix-section" aria-labelledby="ix-workflow-title">
      <p class="ix-kicker">{{ copy.workflowEyebrow }}</p>
      <h2 id="ix-workflow-title">{{ copy.workflowTitle }}</h2>
      <p class="ix-section-lead">{{ copy.workflowLead }}</p>
      <ol class="ix-workflow">
        <li v-for="item in copy.workflow" :key="item.step">
          <span>{{ item.step }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.body }}</p>
        </li>
      </ol>
    </section>

    <section class="ix-section" aria-labelledby="ix-ui-title">
      <p class="ix-kicker">{{ copy.uiEyebrow }}</p>
      <h2 id="ix-ui-title">{{ copy.uiTitle }}</h2>
      <p class="ix-section-lead">{{ copy.uiLead }}</p>
      <div class="ix-ui-grid">
        <article v-for="card in copy.uiCards" :key="card.title" class="ix-card ix-card-accent">
          <h3>{{ card.title }}</h3>
          <p>{{ card.body }}</p>
        </article>
      </div>
    </section>

    <section class="ix-section" aria-labelledby="ix-support-title">
      <p class="ix-kicker">{{ copy.supportEyebrow }}</p>
      <h2 id="ix-support-title">{{ copy.supportTitle }}</h2>
      <div class="ix-table-wrap">
        <table>
          <thead>
            <tr>
              <th>{{ locale === 'zh' ? '系统版本' : 'Android version' }}</th>
              <th>SDK</th>
              <th>{{ locale === 'zh' ? '支持状态' : 'Status' }}</th>
              <th>{{ locale === 'zh' ? '说明' : 'Note' }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in copy.supportRows" :key="row.version">
              <td>{{ row.version }}</td>
              <td>{{ row.sdk }}</td>
              <td>{{ row.status }}</td>
              <td>{{ row.note }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="ix-note">{{ copy.supportNote }}</p>
    </section>

    <section class="ix-section" aria-labelledby="ix-help-title">
      <p class="ix-kicker">{{ copy.helpEyebrow }}</p>
      <h2 id="ix-help-title">{{ copy.helpTitle }}</h2>
      <p class="ix-section-lead">{{ copy.helpLead }}</p>
      <div class="ix-docs-grid">
        <a v-for="item in copy.helpLinks" :key="item.href" class="ix-doc-link" :href="href(item.href)">
          <strong>{{ item.title }}</strong>
          <span>{{ item.body }}</span>
        </a>
      </div>
    </section>

    <section class="ix-section" aria-labelledby="ix-docs-title">
      <p class="ix-kicker">{{ copy.docsEyebrow }}</p>
      <h2 id="ix-docs-title">{{ copy.docsTitle }}</h2>
      <p class="ix-section-lead">{{ copy.docsLead }}</p>
      <div class="ix-docs-grid">
        <a v-for="item in copy.docsLinks" :key="item.href" class="ix-doc-link" :href="href(item.href)">
          <strong>{{ item.title }}</strong>
          <span>{{ item.body }}</span>
        </a>
      </div>
    </section>

    <footer class="ix-home-footer">
      <div>
        <a class="ix-footer-brand" :href="href(homePath)">
          <img :src="iconSrc" alt="" width="28" height="28" />
          Sidelo
        </a>
        <p>{{ copy.footerNote }}</p>
      </div>
      <nav :aria-label="locale === 'zh' ? '页脚导航' : 'Footer'">
        <a
          v-for="link in copy.footerLinks"
          :key="link.href"
          :href="href(link.href)"
          :target="link.external ? '_blank' : undefined"
          :rel="link.external ? 'noreferrer' : undefined"
        >
          {{ link.label }}
        </a>
      </nav>
    </footer>
  </div>
</template>
