import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import './style.css'
import Home from './components/Home.vue'
import PhaseExplorer from './components/PhaseExplorer.vue'
import Sieve from './components/Sieve.vue'
import ShadowLanes from './components/ShadowLanes.vue'
import CoursePath from './components/CoursePath.vue'
import Journey from './components/Journey.vue'
import CaseFlow from './components/CaseFlow.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Home', Home)
    app.component('PhaseExplorer', PhaseExplorer)
    app.component('Sieve', Sieve)
    app.component('ShadowLanes', ShadowLanes)
    app.component('CoursePath', CoursePath)
    app.component('Journey', Journey)
    app.component('CaseFlow', CaseFlow)
  },
} satisfies Theme
