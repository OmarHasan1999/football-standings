import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  
scrollBehavior (to, from, savedPosition) {
    if(savedPosition){
        return savedPosition
    }
      else{
        return { top:0 }
      }
  },

  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: HomeView
    }
  
  
  ]
});

export default router
