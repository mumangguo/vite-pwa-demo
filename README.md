# pwd-demo

使用vite-plugin-pwa插件+Vue3+ElementPlus实现PWA应用

参考文档：https://vite-pwa-org-zh.netlify.app/guide/



## 配置过程

1.在vite.config.js文件中注册vite-plugin-pwa插件，其他配置项请参考官方文档

```js
VitePWA({
            registerType: 'prompt', // 手动触发更新
            includeAssets: ['favicon.ico', 'robots.txt'],
            manifest: {
                name: 'PWA Demo',
                short_name: 'PWA',
                description: '支持离线和更新提示的 PWA 应用',
                theme_color: '#409EFF',
                background_color: '#ffffff',
                display: 'standalone',
                start_url: '/',
                icons: [
                    {
                        src: 'pwa-192x192.png',
                        sizes: '192x192',
                        type: 'image/png'
                    },
                    {
                        src: 'pwa-512x512.png',
                        sizes: '512x512',
                        type: 'image/png'
                    }
                ]
            },
            workbox: {
                cleanupOutdatedCaches: true,
                clientsClaim: true
            }
        })
```

2.封装更新弹窗组件PwaUpdatePrompt.vue

```vue
<template>
  <el-dialog
      v-model="show"
      title="有新版本可用"
      width="30%"
      :close-on-click-modal="false"
      :show-close="false"
  >
    <span>检测到应用有新版本，是否立即更新？</span>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="show = false">关闭</el-button>
        <el-button type="primary" @click="reload">重新加载</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRegisterSW } from 'virtual:pwa-register/vue'

const show = ref(false)

const { updateServiceWorker } = useRegisterSW({
  onNeedRefresh() {
    show.value = true
  },
  onOfflineReady() {
    console.log('PWA 离线可用')
  }
})

function reload() {
  updateServiceWorker(true)
}
</script>
```





## 1️⃣ 静态资源（构建产物）

构建时，vite-plugin-pwa 会扫描 `dist/` 目录，并把符合规则的文件加入缓存，包括：

- 入口 HTML（`index.html`）
- 所有打包后的 JS、CSS（`assets/*.js`、`assets/*.css`）
- 构建时引入的图片、字体（`assets/*.png`、`assets/*.woff2` 等）
- 你在 `includeAssets` 里指定的文件（`favicon.ico`、`robots.txt` 等）

⚠️ 默认 **不缓存** `node_modules` 里运行时加载的依赖（它们会打包到 JS/CSS 里）

## 2️⃣ manifest 中声明的 PWA 图标

你在 `vite.config.ts` → `manifest.icons` 里列的所有图标，也会自动被 precache，例如：

```json
{
  "src": "pwa-192x192.png",
  "sizes": "192x192",
  "type": "image/png"
}
```

这些文件会被直接加入到缓存中，保证安装到桌面时可用。

## 3️⃣ 你手动 includeAssets 的文件

你配置的：

```js
includeAssets: ['favicon.ico', 'robots.txt']
```

这类文件也会被加入 precache。

------

## 4️⃣ 运行时缓存（runtime caching）

你现在的配置里 `workbox` 只写了：

```js
workbox: {
  cleanupOutdatedCaches: true,
  clientsClaim: true
}
```

所以它没有额外 runtime 缓存规则，
 除非你自己添加，比如：

```js
runtimeCaching: [
  {
    urlPattern: /^https:\/\/cdn\.jsdelivr\.net\//,
    handler: 'CacheFirst',
    options: {
      cacheName: 'jsdelivr-cache',
      expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 7 }
    }
  }
]
```

否则不会去缓存外部 CDN 资源。

## 5️⃣ 怎么查看实际缓存了哪些文件？

在浏览器里：

1. 打开页面后 `F12` → **Application** 面板

2. 左侧选 **Cache Storage**

3. 展开名字形如：

   ```
   workbox-precache-v2-<hash>
   ```

4. 里面就是 precache 资源列表（所有离线可用的文件）

你会看到：

```
/index.html
/assets/index-xxxxxxxx.js
/assets/index-xxxxxxxx.css
/favicon.ico
/pwa-192x192.png
/pwa-512x512.png
...
```





## 项目初始化

```sh
npm install
```

### 运行

```sh
npm run dev
```

### 打包

```sh
npm run build
```



## 测试PWA更新流程

1. **npm run build**打包生产(推荐使用nginx进行本地部署测试)
2. 第一次访问会缓存
3. 修改项目内容并重新打包(重新在nginx部署中)
4. 刷新页面 → 弹出 **Element Plus 对话框**
5. 点击「重新加载」→ 页面刷新并加载新版本

这样你就得到了一个：

- **离线可用的 PWA**
- **Element Plus 更新提示弹窗**
- **通用Vue3 组件（src/components/PwaUpdatePrompt.vue）**



## 效果展示

第一次打包进行部署，使用PWA管理的应用可以安装到桌面方便访问，也可以不安装。

![image-20250815225545612](README.assets/image-20250815225545612.png)

![image-20250815225946578](README.assets/image-20250815225946578.png)

第二次修改内容后打包进行部署，在点击取消后就不会强制进行更新，点击重新加载即可刷新更改后内容

![image-20250815225706250](README.assets/image-20250815225706250.png)

![image-20250815225747264](README.assets/image-20250815225747264.png)



## 注意事项

如果项目部署上线需要需要满足以下条件**（需要使用HTTPS 协议）**：

- 一份网页清单，填好正确的字段（`manifest.json`）
- 网站的协议必须是安全的（即使用 HTTPS 协议）
- 一个在设备上代表应用的图标（有 192x192 和 512x512 的图标）
- 一个注册好的 Service Worker，可以让应用离线工作（这仅对于安卓设备上的 Chrome 浏览器是必需的）

参考文档：https://developer.mozilla.org/zh-CN/docs/Web/Progressive_web_apps/Tutorials/js13kGames/Installable_PWAs

