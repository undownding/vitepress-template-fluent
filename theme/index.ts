import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { inBrowser } from 'vitepress'

import Layout from './Layout.vue'
import Hero from './components/Hero.vue'
import ProductGrid from './components/ProductGrid.vue'
import FeatureSection from './components/FeatureSection.vue'
import CallToAction from './components/CallToAction.vue'

import './styles/vars.css'
import './styles/global.css'

if (inBrowser) {
  // Fluent UI web components rely on browser APIs; register only on the client.
  import('./fluent.client').then(({ registerFluent, setFluentTheme }) => {
    registerFluent()
    setFluentTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light')
  })
}

const theme: Theme = {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('Hero', Hero)
    app.component('ProductGrid', ProductGrid)
    app.component('FeatureSection', FeatureSection)
    app.component('CallToAction', CallToAction)
  },
}

export default theme
