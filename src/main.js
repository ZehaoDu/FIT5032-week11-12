// import './assets/main.css'
// import '@/assets/style.css'
import 'bootstrap/dist/css/bootstrap.min.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import PrimeVue from 'primevue/config'
import Aura from '@primevue/themes/aura'
// import DataTable from 'primevue/datatable'
// import Column from 'primevue/Column'

// Firebase initialization per instructions
import { initializeApp } from 'firebase/app'
const firebaseConfig = {
  apiKey: 'AIzaSyA2s_KLYkOLKiOkpu2z_IMS1cL1P0yWXTs',
  authDomain: 'week7-zehao.firebaseapp.com',
  projectId: 'week7-zehao',
  storageBucket: 'week7-zehao.firebasestorage.app',
  messagingSenderId: '94413469515',
  appId: '1:94413469515:web:19aa219709c8a4f8a81ace'
}
initializeApp(firebaseConfig)

const app = createApp(App)
app.use(PrimeVue, { theme: { preset: Aura } })
app.use(router)

// app.component('DataTable', DataTable)
// app.component('Column', Column)

app.mount('#app')
