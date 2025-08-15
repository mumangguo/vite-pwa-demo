import {defineStore} from 'pinia'
import {login, register, getUserInfo} from '@/api/user'
import {getStorage, setStorage, removeStorage} from '@/utils/storage'

export const useUserStore = defineStore('user', {
    state: () => ({
        id: null,
        username: '',
        email: '',
        token: getStorage('TOKEN') || '',
        refreshToken: getStorage('REFRESH_TOKEN') || ''
    }),

    getters: {
        isLoggedIn: (state) => !!state.token
    },

    actions: {
        // 登录
        async loginAction(loginForm) {
            // try {
            //   const res = await login(loginForm)
            //   if (res.code === 200) {
            //     this.id = res.data.id
            //     this.username = res.data.username
            //     this.email = res.data.email
            //     this.token = res.data.token
            //     this.refreshToken = res.data.refreshToken
            //
            //     // 保存到本地存储
            //     setStorage('TOKEN', res.data.token)
            //     setStorage('REFRESH_TOKEN', res.data.refreshToken)
            //     return Promise.resolve(res)
            //   } else {
            //     return Promise.reject(res)
            //   }
            // } catch (error) {
            //   return Promise.reject(error)
            // }
            // 模拟登录
            this.id = 1
            this.username = 'admin'
            this.email = '123@qq.com'
            this.token = 'fake-token-123'
            this.refreshToken = 'fake-refresh-token-123'
            // 保存到本地存储
            setStorage('TOKEN', this.token)
            setStorage('REFRESH_TOKEN', this.refreshToken)
        },

        // 注册
        async registerAction(registerForm) {
            try {
                const res = await register(registerForm)
                return Promise.resolve(res)
            } catch (error) {
                return Promise.reject(error)
            }
        },

        // 获取用户信息
        async getUserInfoAction() {
            // try {
            //     const res = await getUserInfo()
            //     if (res.code === 200) {
            //         this.id = res.data.id
            //         this.username = res.data.username
            //         this.email = res.data.email
            //         return Promise.resolve(res)
            //     } else {
            //         return Promise.reject(res)
            //     }
            // } catch (error) {
            //     return Promise.reject(error)
            // }

            this.id = 1
            this.username = 'admin'
            this.email = '123@qq.com'
        },

        // 退出登录
        logout() {
            this.id = null
            this.username = ''
            this.email = ''
            this.token = ''
            this.refreshToken = ''

            // 清除本地存储
            removeStorage('TOKEN')
            removeStorage('REFRESH_TOKEN')
        }
    }
})
