<template>
  <div class="user-container">
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card class="user-info-card">
          <h2>个人信息</h2>
          <div class="user-info">
            <p><strong>用户名：</strong>{{ userStore.username }}</p>
            <p><strong>邮箱：</strong>{{ userStore.email }}</p>
          </div>
        </el-card>
      </el-col>

      <el-col :span="18">
        <el-card class="user-posts-card">
          <template #header>
            <div class="card-header">
              <h2>我的文章</h2>
              <el-button type="primary" @click="goToCreatePost">发布文章</el-button>
            </div>
          </template>

          <el-empty v-if="userPosts.length === 0" description="暂无文章"></el-empty>

          <div v-else class="user-posts-list">
            <el-table :data="userPosts" style="width: 100%">
              <el-table-column prop="title" label="标题" min-width="200">
                <template #default="scope">
                  <router-link :to="`/post/${scope.row.id}`" class="post-title-link">
                    {{ scope.row.title }}
                  </router-link>
                </template>
              </el-table-column>

              <el-table-column prop="createdAt" label="发布时间" width="180">
                <template #default="scope">
                  {{ formatDate(scope.row.createdAt) }}
                </template>
              </el-table-column>

              <el-table-column label="操作" width="150">
                <template #default="scope">
                  <el-button
                    size="small"
                    type="primary"
                    @click="editPost(scope.row.id)"
                  >编辑</el-button>
                  <el-button
                    size="small"
                    type="danger"
                    @click="confirmDelete(scope.row.id)"
                  >删除</el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getUserPosts, deletePost } from '@/api/post'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()
const userPosts = ref([
  // 示例数据
  { id: 1, title: '第一篇文章', createdAt: '2025-08-15 12:00:00' },
  { id: 2, title: '第二篇文章', createdAt: '2025-08-15 15:00:00' }
])

// 获取用户文章列表
const fetchUserPosts = async () => {
  try {
    // const res = await getUserPosts(userStore.id)
    // if (res.code === 200) {
    //   userPosts.value = res.data
    // } else {
    //   ElMessage.error(res.message || '获取文章列表失败')
    // }
  } catch (error) {
    ElMessage.error('获取文章列表失败')
    console.error(error)
  }
}

// 跳转到创建文章页
const goToCreatePost = () => {
  router.push('/post/edit')
}

// 编辑文章
const editPost = (id) => {
  router.push(`/post/edit/${id}`)
}

// 确认删除文章
const confirmDelete = (id) => {
  ElMessageBox.confirm(
    '确定要删除这篇文章吗？删除后将无法恢复。',
    '警告',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }
  ).then(() => {
    deletePostAction(id)
  }).catch(() => {
    // 取消删除
  })
}

// 删除文章
const deletePostAction = async (id) => {
  try {
    // const res = await deletePost(id)
    // if (res.code === 200) {
    //   ElMessage.success('文章删除成功')
    //   fetchUserPosts()
    // } else {
    //   ElMessage.error(res.message || '文章删除失败')
    // }
    ElMessage.success('文章删除成功')
  } catch (error) {
    ElMessage.error('文章删除失败')
    console.error(error)
  }
}

// 格式化日期
const formatDate = (dateStr) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
}

onMounted(() => {
  // 检查用户是否登录
  if (!userStore.isLoggedIn) {
    ElMessage.warning('请先登录')
    router.push('/login')
    return
  }

  // 获取用户文章列表
  fetchUserPosts()
})
</script>

<style scoped>
.user-container {
  max-width: 1200px;
  margin: 20px auto;
  padding: 0 20px;
}

.user-info-card,
.user-posts-card {
  margin-bottom: 20px;
}

.user-info {
  margin-top: 20px;
  line-height: 1.8;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.post-title-link {
  color: #409EFF;
  text-decoration: none;
}

.post-title-link:hover {
  text-decoration: underline;
}
</style>
