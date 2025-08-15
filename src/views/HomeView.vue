<template>
  <div class="home-container">
    <el-row :gutter="20">
      <el-col :span="18">
        <div class="post-list-container">
          <div class="post-list-header">
            <h2>最新文章</h2>
            <el-button v-if="userStore.isLoggedIn" type="primary" @click="goToCreatePost">发布文章</el-button>
          </div>

          <el-empty v-if="postList.length === 0" description="暂无文章"></el-empty>

          <div v-else class="post-list">
            <el-card v-for="post in postList" :key="post.id" class="post-item" shadow="hover">
              <div class="post-title" @click="goToPostDetail(post.id)">
                <h3>{{ post.title }}</h3>
              </div>
              <div class="post-content">
                {{ post.content.length > 200 ? post.content.substring(0, 200) + '...' : post.content }}
              </div>
              <div class="post-footer">
                <span class="post-author">作者: {{ post.username }}</span>
                <span class="post-time">发布时间: {{ formatDate(post.createdAt) }}</span>
              </div>
            </el-card>
          </div>

          <div class="pagination-container">
            <el-pagination
              v-model:current-page="currentPage"
              v-model:page-size="pageSize"
              :page-sizes="[5, 10, 20, 50]"
              layout="total, sizes, prev, pager, next, jumper"
              :total="total"
              @size-change="handleSizeChange"
              @current-change="handleCurrentChange"
            />
          </div>
        </div>
      </el-col>

      <el-col :span="6">
        <div class="sidebar-container">
          <el-card class="user-info-card" v-if="userStore.isLoggedIn">
            <h3>{{ userStore.username }}</h3>
            <p>{{ userStore.email }}</p>
            <el-button type="primary" @click="goToUserCenter">个人中心</el-button>
            <el-button type="danger" @click="logout">退出登录</el-button>
          </el-card>

          <el-card class="login-card" v-else>
            <h3>欢迎来到SimpleBlog</h3>
            <p>登录后可以发布文章和评论</p>
            <el-button type="primary" @click="goToLogin">登录</el-button>
            <el-button type="success" @click="goToRegister">注册</el-button>
          </el-card>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getPostList } from '@/api/post'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

// 分页参数
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(2)

// 文章列表
const postList = ref([
  { id: 1, title: 'Electron快速入门', content: '这是第一篇文章的内容。Electron快速入门', username: '用户1', createdAt: '2025-08-15 12:00:00' },
  // { id: 1, title: '第一篇文章', content: '这是第一篇文章的内容。', username: '用户1', createdAt: '2025-08-15 12:00:00' },
  { id: 2, title: '第二篇文章', content: '这是第二篇文章的内容。', username: '用户2', createdAt: '2025-08-15 15:00:00' }
])

// 获取文章列表
const fetchPostList = async () => {
  try {
    // const res = await getPostList(currentPage.value, pageSize.value)
    // if (res.code === 200) {
    //   postList.value = res.data.posts
    //   total.value = res.data.total
    // }
  } catch (error) {
    ElMessage.error('获取文章列表失败')
    console.error(error)
  }
}

// 页码改变事件
const handleCurrentChange = (val) => {
  currentPage.value = val
  fetchPostList()
}

// 每页条数改变事件
const handleSizeChange = (val) => {
  pageSize.value = val
  currentPage.value = 1
  fetchPostList()
}

// 格式化日期
const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
}

// 跳转到文章详情页
const goToPostDetail = (id) => {
  router.push(`/post/${id}`)
}

// 跳转到创建文章页
const goToCreatePost = () => {
  router.push('/post/edit')
}

// 跳转到个人中心
const goToUserCenter = () => {
  router.push('/user')
}

// 跳转到登录页
const goToLogin = () => {
  router.push('/login')
}

// 跳转到注册页
const goToRegister = () => {
  router.push('/register')
}

// 退出登录
const logout = () => {
  userStore.logout()
  ElMessage.success('退出登录成功')
  router.push('/')
}

// 组件挂载时获取文章列表
onMounted(() => {
  fetchPostList()

  // 如果已登录，获取用户信息
  if (userStore.isLoggedIn && !userStore.username) {
    userStore.getUserInfoAction()
  }
})
</script>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 20px auto;
  padding: 0 20px;
}

.post-list-container {
  margin-bottom: 20px;
}

.post-list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.post-item {
  margin-bottom: 20px;
  cursor: pointer;
}

.post-title {
  margin-bottom: 10px;
}

.post-content {
  color: #666;
  margin-bottom: 10px;
  line-height: 1.5;
}

.post-footer {
  display: flex;
  justify-content: space-between;
  color: #999;
  font-size: 14px;
}

.pagination-container {
  margin-top: 20px;
  display: flex;
  justify-content: center;
}

.sidebar-container {
  position: sticky;
  top: 20px;
}

.user-info-card,
.login-card {
  margin-bottom: 20px;
  text-align: center;
}

.user-info-card h3,
.login-card h3 {
  margin-bottom: 10px;
}

.user-info-card p,
.login-card p {
  margin-bottom: 20px;
  color: #666;
}

.user-info-card .el-button,
.login-card .el-button {
  margin: 5px;
}
</style>
