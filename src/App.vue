<script setup>
import {RouterLink, RouterView} from 'vue-router'
import {useUserStore} from './stores/user'
import {zhCn} from "element-plus/es/locale/index";
import PwaUpdatePrompt from "@/components/PwaUpdatePrompt.vue";

const userStore = useUserStore()
</script>

<template>
  <el-config-provider :locale="zhCn">
    <div class="app-container">
      <header class="app-header">
        <div class="header-content">
          <div class="logo">
            <RouterLink to="/">简易博客系统</RouterLink>
          </div>

          <nav class="nav-menu">
            <RouterLink to="/" class="nav-item">首页</RouterLink>
            <RouterLink v-if="userStore.isLoggedIn" to="/user" class="nav-item">个人中心</RouterLink>
            <RouterLink v-if="userStore.isLoggedIn" to="/post/edit" class="nav-item">发布文章</RouterLink>
            <RouterLink v-if="!userStore.isLoggedIn" to="/login" class="nav-item">登录</RouterLink>
            <RouterLink v-if="!userStore.isLoggedIn" to="/register" class="nav-item">注册</RouterLink>
          </nav>
        </div>
      </header>

      <main class="app-main">
        <RouterView/>
        <PwaUpdatePrompt />
      </main>

      <footer class="app-footer">
        <div class="footer-content">
          <p>© 2025 简易博客系统. All rights reserved.</p>
        </div>
      </footer>
    </div>
  </el-config-provider>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  line-height: 1.6;
  color: #333;
  background-color: #f5f7fa;
}

.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app-header {
  background-color: #fff;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 15px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo a {
  font-size: 24px;
  font-weight: bold;
  color: #409EFF;
  text-decoration: none;
}

.nav-menu {
  display: flex;
  gap: 20px;
}

.nav-item {
  color: #666;
  text-decoration: none;
  padding: 5px 0;
  position: relative;
}

.nav-item:hover {
  color: #409EFF;
}

.nav-item.router-link-active {
  color: #409EFF;
}

.nav-item.router-link-active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: #409EFF;
}

.app-main {
  flex: 1;
}

.app-footer {
  background-color: #fff;
  border-top: 1px solid #eee;
  padding: 20px 0;
  margin-top: 40px;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  text-align: center;
  color: #999;
}
</style>
