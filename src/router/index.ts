

import { createRouter, createWebHashHistory } from "vue-router";
import Dashboard from "../components/Dashboard.vue";
import EjemploUno from "../components/EjemploUno.vue";
import EjemploDos from "../components/EjemploDos.vue";
import EjemploTres from "../components/EjemploTres.vue";
import Plantilla from "../components/PlantillaBase.vue";
import EjemploCuatro from "../components/EjemploCuatro.vue";
import EjemploCinco from "../components/EjemploCinco.vue";
import EjemploSeis from "../components/EjemploSeis.vue";
import EjemploSiete from "../components/EjemploSiete.vue";

const links = [
  { label: "Plantilla base", name: "plantilla", path: "plantilla", component: Plantilla },
  { label: "Ejemplo 1", name: "ejemplo-1", path: "ejemplo-1", component: EjemploUno },
  { label: "Ejemplo 2", name: "ejemplo-2", path: "ejemplo-2", component: EjemploDos },
  { label: "Ejemplo 3", name: "ejemplo-3", path: "ejemplo-3", component: EjemploTres },
  { label: "Ejemplo 4", name: "ejemplo-4", path: "ejemplo-4", component: EjemploCuatro },
  { label: "Ejemplo 5", name: "ejemplo-5", path: "ejemplo-5", component: EjemploCinco },
  { label: "Ejemplo 6", name: "ejemplo-6", path: "ejemplo-6", component: EjemploSeis },
  { label: "Ejemplo 7", name: "ejemplo-7", path: "ejemplo-7", component: EjemploSiete },
];

export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL || "/"),
  routes: [
    {
      path: "/",
      name: "Home",
      component: Dashboard,
      children: [
        ...links.map(route => ({
          path: route.path,
          name: route.name,
          component: route.component
        }))
      ]
    }
  ]
})