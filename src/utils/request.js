import { getStorage, removeStorage, setStorage } from '@/utils/storage.js'
import axios from 'axios'
import 'element-plus/theme-chalk/index.css'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'

const router = useRouter()

const TIME_OUT = 9999999999
const BASE_URL = import.meta.env.VITE_BASE_API

// 1. 创建新的axios实例，
const service = axios.create({
  // 超时时间 单位是ms，这里设置了3s的超时时间
  timeout: TIME_OUT,
  baseURL: BASE_URL,
  // 500错误
  validateStatus: function(status) {
    return status <= 999
  }
})

const serviceshed = []
// 2.请求拦截器
service.interceptors.request.use(
  async (config) => {
    if (isExist(config.url)) {
      return Promise.reject('重复请求!')
    }
    serviceshed.push(config.url)
    config.headers = {
      'Content-Type': 'application/json;charset=UTF-8' // 配置请求头
    }
    const isToken = config.setting?.isToken
    if (isToken) {
      config.headers['Authorization'] = getStorage('TOKEN') // 让每个请求携带自定义token 请根据实际情况自行修改
    }
    const isRefresh = config.setting?.isRefresh
    if (isRefresh) {
      config.headers['refreshToken'] = getStorage('REFRESH_TOKEN')
    }
    const params = config.params || {}
    if (config.method?.toUpperCase() === 'GET' && params) {
      let url = config.url + '?'
      for (const propName of Object.keys(params)) {
        const value = params[propName]
        if (value !== 0 && value !== null && typeof value !== 'undefined') {
          if (typeof value === 'object') {
            for (const val of Object.keys(value)) {
              const params = propName + '[' + val + ']'
              const subPart = encodeURIComponent(params) + '='
              url += subPart + encodeURIComponent(value[val]) + '&'
            }
          } else {
            url += `${propName}=${encodeURIComponent(value)}&`
          }
        }
      }
      // 给 get 请求加上时间戳参数，避免从缓存中拿数据
      // const now = new Date().getTime()
      // params = params.substring(0, url.length - 1) + `?_t=${now}`
      url = url.slice(0, -1)
      config.params = {}
      config.url = url
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

service.interceptors.response.use(
  (config) => {
    removeShed(config.url)

    if (config?.config?.setting?.responseType) {
      return config
    }
    if (config.status === 500) {
      ElMessage.error(config.data.msg)
      return config.data || {}
    }
    if (config.status === 401) {
      //获取refresh_token
      let refresh_token = getStorage('REFRESH_TOKEN')
      if (refresh_token) {
        //刷新token
        refreshToken(refresh_token).then(res => {
          if (res.code === 200) {
            //先删除
            removeStorage('TOKEN')
            removeStorage('REFRESH_TOKEN')
            //再添加
            setStorage('TOKEN', res.data.accessToken)
            setStorage('REFRESH_TOKEN', res.data.refreshToken)
            window.location.reload()
          } else {
            console.log('刷新token失败')
            removeStorage('TOKEN')
            removeStorage('REFRESH_TOKEN')
            router.push({ path: '/login' })
          }
        })
      } else {
        removeStorage('TOKEN')
        removeStorage('REFRESH_TOKEN')
        router.push({ path: '/login' })
      }
    }
    if (config.status === 403) {
      ElMessage.error(config.data.msg)
    }
    return config.data || {}
  },
  (error) => {
    return Promise.reject(error)
  }
)

const isExist = (url) => {
  return serviceshed.find((ele) => ele == url)
}

const removeShed = (url) => {
  const index = serviceshed.findIndex((ele) => ele == url)
  serviceshed.splice(index, 1)
}

// 4.导入文件
export default service
