import {createRouter, createWebHashHistory} from 'vue-router'
import { getStorage } from '@/utils/storage'

const router = createRouter({
    history: createWebHashHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: () => import('../views/HomeView.vue'),
            meta: { title: '首页' }
        },
        {
            path: '/login',
            name: 'login',
            component: () => import('../views/LoginView.vue'),
            meta: { title: '登录' }
        },
        {
            path: '/register',
            name: 'register',
            component: () => import('../views/RegisterView.vue'),
            meta: { title: '注册' }
        },
        {
            path: '/post/:id',
            name: 'post-detail',
            component: () => import('../views/PostDetailView.vue'),
            meta: { title: '文章详情' }
        },
        {
            path: '/post/edit/:id?',
            name: 'post-edit',
            component: () => import('../views/PostEditView.vue'),
            meta: { title: '编辑文章', requiresAuth: true }
        },
        {
            path: '/user',
            name: 'user',
            component: () => import('../views/UserView.vue'),
            meta: { title: '个人中心', requiresAuth: true }
        }
    ],
})

// 全局前置守卫
router.beforeEach((to, from, next) => {
    // 设置页面标题
    document.title = to.meta.title || 'SimpleBlog'
    
    // 检查该路由是否需要登录权限
    if (to.matched.some(record => record.meta.requiresAuth)) {
        // 检查用户是否已登录
        if (!getStorage('TOKEN')) {
            // 未登录，跳转到登录页
            next({
                path: '/login',
                query: { redirect: to.fullPath }
            })
        } else {
            next()
        }
    } else {
        next()
    }
})

export default router
