import { createRouter, createWebHistory } from 'vue-router';
import Login from '../views/Login.vue';
import Dashboard from '../views/Dashboard.vue';
import Inventory from '../views/Inventory.vue';
import Sales from '../views/Sales.vue';
import Refills from '../views/Refills.vue';
import Settings from '../views/Settings.vue';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';
import HomeView from '../views/HomeView.vue';

const routes = [
  { path: '/', component: Login },
  { path: '/dashboard', component: Dashboard },
  { path: '/inventory', component: Inventory },
  { path: '/sales', component: Sales },
  { path: '/refills', component: Refills },
  { path: '/settings', component: Settings },
  { path: '/:pathMatch(.*)*', redirect: '/' } ,
  {
    path: '/',
    name: 'Home',
    component: HomeView
  },
  {
  path: '/profile',
  name: 'Profile',
  component: () => import('@/views/Profile.vue')
}
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  onAuthStateChanged(auth, user => {
    if (!user && to.path !== '/') {
      next('/');
    } else {
      next();
    }
  });
});

export default router;
