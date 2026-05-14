import { createRouter, createWebHistory } from 'vue-router';
import { getCurrentUser } from '../services/user.service';
import type { Role } from '../services/user.service';

import GuestView from '../views/GuestView.vue';
import AdminConfig from '../views/AdminConfig.vue';
import EditorPanel from '../views/EditorPanel.vue';
import ForbiddenPage from '../views/ForbiddenPage.vue';
import { roleGuard } from '@/guards/roleGuard';

const routes = [
  {
    path: '/',
    name: 'home',
    component: GuestView,
  },
  {
    path: '/forbidden',
    name: 'forbidden',
    component: ForbiddenPage,
  },
  {
    path: '/admin/config',
    component: AdminConfig,
    beforeEnter: [roleGuard],
    meta: { roles: ['Admin'] as Role[] },
  },
  {
    path: '/admin/editor',
    component: EditorPanel,
    beforeEnter: [roleGuard],
    meta: { roles: ['Admin', 'Editor'] as Role[] },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
