import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../modules/authentication/views/LoginView.vue'
import DashboardView from '../modules/dashboard/views/DashboardView.vue'
import ScanView from '../modules/scan/views/ScanView.vue'
import ProfileView from '../modules/profile/views/ProfileView.vue'

const routes = [
    { path: '/', redirect: '/login' },
    { path: '/login', name: 'Login', component: LoginView },
    { path: '/dashboard', name: 'Dashboard', component: DashboardView },
    { path: '/scan', name: 'Scan', component: ScanView },
    { path: '/profile', name: 'Profile', component: ProfileView }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router