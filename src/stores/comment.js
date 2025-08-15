import { defineStore } from 'pinia'
import { getCommentList, addComment, deleteComment } from '@/api/comment'

export const useCommentStore = defineStore('comment', {
  state: () => ({
    comments: [],
    loading: false
  }),
  
  actions: {
    // 获取评论列表
    async getCommentListAction(postId) {
      this.loading = true
      try {
        const res = await getCommentList(postId)
        if (res.code === 200) {
          this.comments = res.data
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
    
    // 添加评论
    async addCommentAction(commentData) {
      this.loading = true
      try {
        const res = await addComment(commentData)
        if (res.code === 200) {
          // 添加成功后重新获取评论列表
          await this.getCommentListAction(commentData.postId)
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
    
    // 删除评论
    async deleteCommentAction(commentId, postId) {
      this.loading = true
      try {
        const res = await deleteComment(commentId)
        if (res.code === 200) {
          // 删除成功后重新获取评论列表
          if (postId) {
            await this.getCommentListAction(postId)
          } else {
            // 如果没有提供postId，则从当前列表中移除
            this.comments = this.comments.filter(comment => comment.id !== commentId)
          }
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