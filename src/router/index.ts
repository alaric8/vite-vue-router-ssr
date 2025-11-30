import { createMemoryHistory, createWebHistory, createRouter as _createRouter } from 'vue-router'
import NotFound from "../views/Notfound.vue"

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../components/HelloWorld.vue')
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('../views/About.vue')
  },
  {
      path: '/:pathMatch(.*)*',
      component: NotFound // 或者空白组件
  }
]

export function createRouter() {
  return _createRouter({
    history: import.meta.env.SSR ? createMemoryHistory() : createWebHistory(),
    routes
  })
}