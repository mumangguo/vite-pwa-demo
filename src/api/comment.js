import service from '@/utils/request.js'

// 添加评论
export const addComment = (params = {}) => {
    return service({
        url: '/comment/add',
        method: 'POST',
        data: params,
        setting: {
            isToken: true
        }
    });
};

// 删除评论
export const deleteComment = (id) => {
    return service({
        url: `/comment/delete/${id}`,
        method: 'DELETE',
        setting: {
            isToken: true
        }
    });
};

// 获取文章下的评论列表
export const getCommentList = (postId) => {
    return service({
        url: `/comment/list/${postId}`,
        method: 'GET',
        setting: {
            isToken: false
        }
    });
};