import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'

import AuthLayout from '../layouts/AuthLayout.vue'
import AppLayout from '../layouts/AppLayout.vue'
import { validateToken } from './auth'
import RouteViewComponent from '../layouts/RouterBypass.vue'
// import { validateToken } from './auth'
const routes: Array<RouteRecordRaw> = [
  {
    path: '/:pathMatch(.*)*',
    redirect: { name: 'dashboard' },
  },
  {
    name: 'admin',
    path: '/',
    component: AppLayout,
    redirect: { name: 'login' },
    children: [
      {
        name: 'dashboard',
        path: 'dashboard',
        meta: { requiresAuth: true },
        component: () => import('../pages/crm/dashboard.vue'),
      },
      {
        name: 'settings',
        path: 'settings',
        meta: { requiresAuth: true },
        component: () => import('../pages/settings/Settings.vue'),
      },
      {
        name: 'preferences',
        path: 'preferences',
        meta: { requiresAuth: true },
        component: () => import('../pages/preferences/Preferences.vue'),
      },
      {
        name: 'users',
        path: 'users',
        meta: { requiresAuth: true },
        component: () => import('../pages/users/UsersPage.vue'),
      },
      {
        name: 'projects',
        path: 'projects',
        meta: { requiresAuth: true },
        component: () => import('../pages/projects/ProjectsPage.vue'),
      },
      {
        name: 'Management',
        path: '/manage',
        component: RouteViewComponent,
        children: [
          {
            name: 'leads',
            path: 'leads_pg',
            meta: { requiresAuth: true },
            component: () => import('../pages/crm/manage/leads.vue'),
          },
          {
            name: 'customer',
            path: 'customer_pg',
            meta: { requiresAuth: true },
            component: () => import('../pages/crm/manage/customer.vue'),
          },
          {
            name: 'report',
            path: 'report',
            meta: { requiresAuth: true },
            component: () => import('../pages/crm/manage/report.vue'),
          },
          {
            name: 'task_detail',
            path: 'tasks_list/:id',
            meta: { requiresAuth: true },
            component: () => import('../pages/crm/Tasks.vue'),
          },
          {
            name: 'task_form',
            path: 'task_form/:tsk_id',
            meta: { requiresAuth: true },
            component: () => import('../pages/crm/Form.vue'),
          },
          {
            name: 'question_form',
            path: 'question_form/:frmid',
            meta: { requiresAuth: true },
            component: () => import('../pages/crm/FormQuestion.vue'),
          },
          {
            name: 'activity',
            path: 'activity_pg',
            meta: { requiresAuth: true },
            component: () => import('../pages/crm/manage/activity.vue'),
          },
        ],
      },
      {
        name: 'Settings',
        path: '/settings',
        component: RouteViewComponent,
        children: [
          {
            name: 'employee',
            path: 'employee',
            meta: { requiresAuth: true },
            component: () => import('../pages/crm/setting/employee.vue'),
          },
          {
            name: 'location_city',
            path: 'location_city',
            meta: { requiresAuth: true },
            component: () => import('../pages/crm/setting/city.vue'),
          },
          {
            name: 'forms',
            path: 'forms_pg',
            meta: { requiresAuth: true },
            component: () => import('../pages/crm/setting/taskform.vue'),
          },
          {
            name: 'activity_type',
            path: 'activity_pg',
            meta: { requiresAuth: true },
            component: () => import('../pages/crm/setting/activity_type.vue'),
          },
        ],
      },
      {
        name: 'Roles/Permission',
        path: '/user_roles',
        component: RouteViewComponent,
        children: [
          {
            name: 'user_ro',
            path: 'roles_data',
            meta: { requiresAuth: true },
            component: () => import('../pages/roles/roles.vue'),
          },
          {
            name: 'user_per',
            path: 'permissions',
            meta: { requiresAuth: true },
            component: () => import('../pages/roles/permision.vue'),
          },
        ],
      },
    ],
  },
  {
    path: '/auth',
    component: AuthLayout,
    children: [
      {
        name: 'login',
        path: 'login',
        component: () => import('../pages/auth/Login.vue'),
      },
      {
        name: 'signup',
        path: 'signup',
        component: () => import('../pages/auth/Signup.vue'),
      },
      {
        name: 'recover-password',
        path: 'recover-password',
        component: () => import('../pages/auth/RecoverPassword.vue'),
      },
      {
        name: 'recover-password-email',
        path: 'recover-password-email',
        component: () => import('../pages/auth/CheckTheEmail.vue'),
      },
      {
        path: '',
        redirect: { name: 'login' },
      },
    ],
  },
  {
    name: '404',
    path: '/404',
    component: () => import('../pages/404.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    // For some reason using documentation example doesn't scroll on page navigation.
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    } else {
      window.scrollTo(0, 0)
    }
  },
  routes,
})

//check each route if the token is there.
router.beforeEach(async (to, from, next) => {
  const token = localStorage.getItem('token')
  if (to.meta.requiresAuth) {
    if (!token) {
      return next({ name: 'login' })
    }
    const isValid = await validateToken()
    if (!isValid) {
      return next({ name: 'login' })
    }
  }

  next()
})

export default router
