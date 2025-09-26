import {createRouter,createWebHistory} from 'vue-router'


export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: () => import('./views/Home.vue'),
    },
    {
      path: '/test-v1',
      name: 'testV1',
      component: () => import('./views/test-v1/test-v1.tsx'),
    },
  ],
});
