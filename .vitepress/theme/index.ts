import DefaultTheme from 'vitepress/theme'
import './custom.css'
import ServerIp from './components/ServerIp.vue'
import StatRow from './components/StatRow.vue'
import Steps from './components/Steps.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ServerIp', ServerIp)
    app.component('StatRow', StatRow)
    app.component('Steps', Steps)
  },
}
