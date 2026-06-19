import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/views/HomePage.vue'
import AboutPage from '@/views/AboutPage.vue'
import ContactPage from '@/views/ContactPage.vue'
import DetailPage from '@/views/DetailPage.vue'
import NotFoundPage from '@/views/NotFoundPage.vue'


const routes = [
    {
        name: 'Home',
        path: '/',
        component: HomePage
    },
    {
        name: 'About',
        path: '/about',
        component: AboutPage
    },
    {
        name: 'Contact',
        path: '/contact',
        component: ContactPage
    },
    {
        name: 'Details',
        path: '/details/:id',
        component: DetailPage
    },
    {
        name: 'NotFound',
        path: '/:pathMatch(.*)*',
        component: NotFoundPage
    }
]

export const router = createRouter({
    history: createWebHistory(),
    routes
});
