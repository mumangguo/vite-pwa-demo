<template>
  <div class="post-detail-container">
    <el-card v-if="post.id" class="post-card">
      <div class="post-header">
        <h1 class="post-title">{{ post.title }}</h1>
        <div class="post-meta">
          <span>作者: {{ post.username }}</span>
          <span>发布时间: {{ formatDate(post.createdAt) }}</span>
          <span v-if="post.updatedAt && post.updatedAt !== post.createdAt">更新时间: {{ formatDate(post.updatedAt) }}</span>
        </div>
        <div class="post-actions" v-if="userStore.id === post.userId">
          <el-button type="primary" size="small" @click="editPost">编辑</el-button>
          <el-button type="danger" size="small" @click="confirmDelete">删除</el-button>
        </div>
      </div>

      <div class="post-content" v-html="renderedContent">
      </div>

      <div class="comment-section">
        <h3>评论区</h3>

        <div class="comment-form" v-if="userStore.isLoggedIn">
          <el-input
            v-model="commentContent"
            type="textarea"
            :rows="3"
            placeholder="发表你的评论..."
          ></el-input>
          <el-button type="primary" @click="submitComment" :loading="submitting">发表评论</el-button>
        </div>

        <div class="login-tip" v-else>
          <router-link to="/login">登录</router-link> 后才能发表评论
        </div>

        <div class="comment-list">
          <el-empty v-if="comments.length === 0" description="暂无评论"></el-empty>

          <div v-else>
            <div v-for="comment in comments" :key="comment.id" class="comment-item">
              <div class="comment-header">
                <span class="comment-author">{{ comment.username }}</span>
                <div class="comment-actions" v-if="userStore.id === comment.userId">
                  <el-button type="danger" size="small" @click="deleteCommentHandler(comment.id)">删除</el-button>
                </div>
              </div>
              <div class="comment-content">{{ comment.content }}</div>
            </div>
          </div>
        </div>
      </div>
    </el-card>

    <el-empty v-else description="文章不存在或已被删除"></el-empty>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getPostDetail, deletePost } from '@/api/post'
import { getCommentList, addComment, deleteComment } from '@/api/comment'
import { useUserStore } from '@/stores/user'
import { marked } from 'marked'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const post = ref({
  id: 1,
  title: '第一篇文章',
  content: '这是第一篇文章的内容',
  username: '用户1',
  userId: 1,
  createdAt: '2025-08-15 12:00:00',
  updatedAt: '2025-08-15 12:00:00'
})
const comments = ref([
  // 示例评论数据
  { id: 1, content: '这是一条评论', username: '用户2', userId: 2, createdAt: '2025-08-15 12:30:00' },
  { id: 2, content: '这是另一条评论', username: '用户3', userId: 3, createdAt: '2025-08-15 12:45:00' }
])
const commentContent = ref('')
const submitting = ref(false)

// 使用marked渲染富文本内容
const renderedContent = computed(() => {
  return post.value.content ? marked(post.value.content) : ''
})

// 获取文章详情
const fetchPostDetail = async () => {
  try {
    // const postId = route.params.id
    // const res = await getPostDetail(postId)
    // if (res.code === 200) {
    //   post.value = res.data
    // } else {
    //   ElMessage.error(res.message || '获取文章详情失败')
    // }
  } catch (error) {
    ElMessage.error('获取文章详情失败')
    console.error(error)
  }
}

// 获取评论列表
const fetchComments = async () => {
  try {
    // const postId = route.params.id
    // const res = await getCommentList(postId)
    // if (res.code === 200) {
    //   comments.value = res.data
    // } else {
    //   ElMessage.error(res.message || '获取评论列表失败')
    // }
  } catch (error) {
    ElMessage.error('获取评论列表失败')
    console.error(error)
  }
}

// 提交评论
const submitComment = async () => {
  if (!commentContent.value.trim()) {
    ElMessage.warning('评论内容不能为空')
    return
  }

  submitting.value = true
  try {
    const postId = route.params.id
    const res = await addComment({
      content: commentContent.value,
      postId: postId
    })

    if (res.code === 200) {
      ElMessage.success('评论发表成功')
      commentContent.value = ''
      fetchComments()
    } else {
      ElMessage.error(res.message || '评论发表失败')
    }
  } catch (error) {
    ElMessage.error('评论发表失败')
    console.error(error)
  } finally {
    submitting.value = false
  }
}

// 删除评论
const deleteCommentHandler = async (commentId) => {
  try {
    const res = await deleteComment(commentId)
    if (res.code === 200) {
      ElMessage.success('评论删除成功')
      fetchComments()
    } else {
      ElMessage.error(res.message || '评论删除失败')
    }
  } catch (error) {
    ElMessage.error('评论删除失败')
    console.error(error)
  }
}

// 编辑文章
const editPost = () => {
  router.push(`/post/edit/${post.value.id}`)
}

// 确认删除文章
const confirmDelete = () => {
  ElMessageBox.confirm(
    '确定要删除这篇文章吗？删除后将无法恢复。',
    '警告',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }
  ).then(() => {
    deletePostAction()
  }).catch(() => {
    // 取消删除
  })
}

// 删除文章
const deletePostAction = async () => {
  try {
    const res = await deletePost(post.value.id)
    if (res.code === 200) {
      ElMessage.success('文章删除成功')
      router.push('/')
    } else {
      ElMessage.error(res.message || '文章删除失败')
    }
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
  fetchPostDetail()
  fetchComments()
})
</script>

<style>
/* 富文本内容样式 - 注意这里不使用scoped，以便让markdown样式生效 */
.post-content {
  line-height: 1.6;
  margin: 20px 0;
}

.post-content h1,
.post-content h2,
.post-content h3,
.post-content h4,
.post-content h5,
.post-content h6 {
  margin-top: 24px;
  margin-bottom: 16px;
  font-weight: 600;
  line-height: 1.25;
}

.post-content h1 {
  font-size: 2em;
  border-bottom: 1px solid #eaecef;
  padding-bottom: 0.3em;
}

.post-content h2 {
  font-size: 1.5em;
  border-bottom: 1px solid #eaecef;
  padding-bottom: 0.3em;
}

.post-content p {
  margin-top: 0;
  margin-bottom: 16px;
}

.post-content blockquote {
  padding: 0 1em;
  color: #6a737d;
  border-left: 0.25em solid #dfe2e5;
  margin: 0 0 16px 0;
}

.post-content pre {
  padding: 16px;
  overflow: auto;
  font-size: 85%;
  line-height: 1.45;
  background-color: #f6f8fa;
  border-radius: 3px;
  margin-bottom: 16px;
}

.post-content code {
  padding: 0.2em 0.4em;
  margin: 0;
  font-size: 85%;
  background-color: rgba(27,31,35,0.05);
  border-radius: 3px;
}

.post-content img {
  max-width: 100%;
  box-sizing: content-box;
}

.post-content ul,
.post-content ol {
  padding-left: 2em;
  margin-bottom: 16px;
}
</style>

<style scoped>
/* 组件局部样式 */
.post-detail-container {
  max-width: 800px;
  margin: 20px auto;
  padding: 0 20px;
}

.post-card {
  margin-bottom: 20px;
}

.post-header {
  margin-bottom: 20px;
  position: relative;
}

.post-title {
  margin-top: 0;
  margin-bottom: 10px;
  font-size: 2em;
}

.post-meta {
  color: #666;
  font-size: 0.9em;
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}

.post-actions {
  position: absolute;
  top: 0;
  right: 0;
  display: flex;
  gap: 10px;
}

.comment-section {
  margin-top: 30px;
  border-top: 1px solid #eee;
  padding-top: 20px;
}

.comment-form {
  margin-bottom: 20px;
}

.comment-form .el-button {
  margin-top: 10px;
}

.login-tip {
  margin-bottom: 20px;
  color: #666;
}

.comment-list {
  margin-top: 20px;
}

.comment-item {
  padding: 15px 0;
  border-bottom: 1px solid #eee;
}

.comment-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.comment-author {
  font-weight: bold;
}

.comment-content {
  line-height: 1.5;
}
</style>
