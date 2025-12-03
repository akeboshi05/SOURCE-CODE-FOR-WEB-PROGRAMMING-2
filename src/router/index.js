// client/src/router/index.js
import { createRouter, createWebHistory } from 'vue-router';
import WordIndex from '../views/WordIndex.vue'; 

const routes = [
    { path: '/', name: 'Index', component: WordIndex },
    { path: '/create', name: 'Create', component: () => import('../views/WordCreate.vue') },
    { path: '/edit/:id', name: 'Edit', component: () => import('../views/WordEdit.vue') },
    { path: '/test', name: 'Test', component: () => import('../views/TestPage.vue') }, 
    { path: '/about', name: 'About', component: () => import('../views/AboutPage.vue') }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;