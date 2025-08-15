import { defineStore } from 'pinia'
import { getPostList, getPostDetail, createPost, updatePost, deletePost, getUserPosts } from '@/api/post'

export const usePostStore = defineStore('post', {
  state: () => ({
    postList: [],
    currentPost: {},
    userPosts: [],
    total: 0,
    loading: false
  }),
  
  actions: {
    // 获取文章列表
    async getPostListAction(page = 1, size = 10) {
      this.loading = true
      try {
        const res = await getPostList(page, size)
        if (res.code === 200) {
          this.postList = res.data.content
          this.total = res.data.totalElements
          return Promise.resolve(res)
        } else {
          return Promise.reject(res)
        }
      } catch (error) {
        return Promise.reject(error)
      } finally {
        this.loading = false
      }
    },
    
    // 获取文章详情
    async getPostDetailAction(id) {
      this.loading = true
      try {
        const res = await getPostDetail(id)
        if (res.code === 200) {
          this.currentPost = res.data
          return Promise.resolve(res)
        } else {
          return Promise.reject(res)
        }
      } catch (error) {
        return Promise.reject(error)
      } finally {
        this.loading = false
      }
    },
    
    // 创建文章
    async createPostAction(postData) {
      this.loading = true
      try {
        const res = await createPost(postData)
        if (res.code === 200) {
          return Promise.resolve(res)
        } else {
          return Promise.reject(res)
        }
      } catch (error) {
        return Promise.reject(error)
      } finally {
        this.loading = false
      }
    },
    
    // 更新文章
    async updatePostAction(postData) {
      this.loading = true
      try {
        const res = await updatePost(postData)
        if (res.code === 200) {
          return Promise.resolve(res)
        } else {
          return Promise.reject(res)
        }
      } catch (error) {
        return Promise.reject(error)
      } finally {
        this.loading = false
      }
    },
    
    // 删除文章
    async deletePostAction(id) {
      this.loading = true
      try {
        const res = await deletePost(id)
        if (res.code === 200) {
          // 从列表中移除已删除的文章
          this.postList = this.postList.filter(post => post.id !== id)
          this.userPosts = this.userPosts.filter(post => post.id !== id)
          return Promise.resolve(res)
        } else {
          return Promise.reject(res)
        }
      } catch (error) {
        return Promise.reject(error)
      } finally {
        this.loading = false
      }
    },
    
    // 获取用户文章列表
    async getUserPostsAction(userId) {
      this.loading = true
      try {
        const res = await getUserPosts(userId)
        if (res.code === 200) {
          this.userPosts = res.data
          return Promise.resolve(res)
        } else {
          return Promise.reject(res)
        }
      } catch (error) {
        return Promise.reject(error)
      } finally {
        this.loading = false
      }
    }
  }
})