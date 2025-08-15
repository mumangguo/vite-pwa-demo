<template>
  <div class="post-edit-container">
    <el-card class="post-edit-card">
      <template #header>
        <div class="card-header">
          <h2>{{ isEdit ? '编辑文章' : '发布文章' }}</h2>
        </div>
      </template>

      <el-form :model="postForm" :rules="rules" ref="postFormRef" label-width="80px">
        <el-form-item label="标题" prop="title">
          <el-input v-model="postForm.title" placeholder="请输入文章标题"></el-input>
        </el-form-item>

        <el-form-item label="内容" prop="content">
          <MyEditor :content="postForm.content" @update="updateContent" />
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="submitForm" :loading="loading">{{ isEdit ? '保存修改' : '发布文章' }}</el-button>
          <el-button @click="cancelEdit">取消</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { createPost, updatePost, getPostDetail } from '@/api/post'
import { useUserStore } from '@/stores/user'
import MyEditor from '@/components/MyEditor.vue'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const postFormRef = ref(null)
const loading = ref(false)

// 判断是编辑还是新建
const isEdit = computed(() => !!route.params.id)

// 文章表单数据
const postForm = reactive({
  id: '1',
  title: '第一篇文章',
  content: '这是第一篇文章的内容',
  userId: 1
})

// 表单验证规则
const rules = {
  title: [
    { required: true, message: '请输入文章标题', trigger: 'blur' },
    { min: 2, max: 100, message: '标题长度应在2到100个字符之间', trigger: 'blur' }
  ],
  content: [
    { required: true, message: '请输入文章内容', trigger: 'blur' },
    { min: 10, message: '内容至少10个字符', trigger: 'blur' }
  ]
}

// 获取文章详情（编辑模式）
const fetchPostDetail = async () => {
  if (!isEdit.value) return

  try {
    // const res = await getPostDetail(route.params.id)
    // if (res.code === 200) {
    //   const postData = res.data
    //
    //   // 检查是否是文章作者
    //   if (postData.userId !== userStore.id) {
    //     ElMessage.error('您没有权限编辑此文章')
    //     router.push('/')
    //     return
    //   }
    //
    //   // 填充表单数据
    //   postForm.id = postData.id
    //   postForm.title = postData.title
    //   postForm.content = postData.content
    // } else {
    //   ElMessage.error(res.message || '获取文章详情失败')
    //   router.push('/')
    // }
  } catch (error) {
    ElMessage.error('获取文章详情失败')
    console.error(error)
    router.push('/')
  }
}

// 提交表单
const submitForm = () => {
  postFormRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true
      try {
        let res
        if (isEdit.value) {
          // 更新文章
          //res = await updatePost(postForm)
        } else {
          // 创建文章
          //res = await createPost(postForm)
        }

        // if (res.code === 200) {
        //   ElMessage.success(isEdit.value ? '文章更新成功' : '文章发布成功')
        //   router.push(isEdit.value ? `/post/${postForm.id}` : `/post/${res.data.id}`)
        // } else {
        //   ElMessage.error(res.message || (isEdit.value ? '文章更新失败' : '文章发布失败'))
        // }

          ElMessage.success(isEdit.value ? '文章更新成功' : '文章发布成功')
          router.push(isEdit.value ? `/post/${postForm.id}` : `/post/1`)
      } catch (error) {
        ElMessage.error(isEdit.value ? '文章更新失败' : '文章发布失败')
        console.error(error)
      } finally {
        loading.value = false
      }
    }
  })
}

// 更新富文本内容
const updateContent = (content) => {
  postForm.content = content
}

// 取消编辑
const cancelEdit = () => {
  if (isEdit.value) {
    router.push(`/post/${route.params.id}`)
  } else {
    router.push('/')
  }
}

onMounted(() => {
  // 检查用户是否登录
  if (!userStore.isLoggedIn) {
    ElMessage.warning('请先登录')
    router.push('/login')
    return
  }

  // 如果是编辑模式，获取文章详情
  fetchPostDetail()
})
</script>

<style scoped>
.post-edit-container {
  max-width: 800px;
  margin: 20px auto;
  padding: 0 20px;
}

.post-edit-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
