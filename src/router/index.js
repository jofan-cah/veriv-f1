import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import VerifyPage from '../views/VerifyPage.vue'
import NotFound from '../views/NotFound.vue'

const routes = [
  { path: '/', component: HomePage },
  { path: '/verify/:token', component: VerifyPage },
  { path: '/:pathMatch(.*)*', component: NotFound },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})

