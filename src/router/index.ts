


import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../components/Dashboard.vue'
import EjemploUno from '../components/EjemploUno.vue'
import EjemploDos from '../components/EjemploDos.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Dashboard,
      children: [
        { path: '', redirect: '/ejemplo1' },
        { path: 'ejemplo1', name: 'EjemploUno', component: EjemploUno },
        { path: 'ejemplo2', name: 'EjemploDos', component: EjemploDos },
      ],
    },
  ],
})

export default router