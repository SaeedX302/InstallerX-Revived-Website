import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import './styles/vars.css'
import './styles/custom.css'
import './styles/home.css'

export default {
  extends: DefaultTheme,
  Layout
} satisfies Theme
