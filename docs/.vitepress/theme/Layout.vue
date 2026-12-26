<script setup lang="ts">
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import { computed } from 'vue'
import HomeLanding from './components/HomeLanding.vue'

const { Layout } = DefaultTheme
const { frontmatter } = useData()
const isHome = computed(() => frontmatter.value.layout === 'home')
</script>

<template>
  <Layout :class="{ 'ix-is-home': isHome }">
    <template v-if="isHome" #home-hero-before>
      <HomeLanding />
    </template>
  </Layout>
</template>
