import { createRouter, createWebHistory } from 'vue-router'
import NuevoProductoView from '@/views/NuevoProductoView.vue'
import ProductosView from '@/views/ProductosView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'productos',
      component: ProductosView,
    },
    {
      path: '/productos/nuevo',
      name: 'nuevo-producto',
      component: NuevoProductoView,
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

export default router
