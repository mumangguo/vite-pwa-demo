import service from '@/utils/request.js'

// 创建博文
export const createPost = (params = {}) => {
    return service({
        url: '/post/create',
        method: 'POST',
        data: params,
        setting: {
            isToken: true
        }
    });
};

// 更新博文
export const updatePost = (params = {}) => {
    return service({
        url: '/post/update',
        method: 'PUT',
        data: params,
        setting: {
            isToken: true
        }
    });
};

// 删除博文
export const deletePost = (id) => {
    return service({
        url: `/post/delete/${id}`,
        method: 'DELETE',
        setting: {
            isToken: true
        }
    });
};

// 获取博文列表（分页）
export const getPostList = (page = 1, size = 10) => {
    return service({
        url: `/post/list?page=${page}&size=${size}`,
        method: 'GET',
        setting: {
            isToken: false
        }
    });
};

// 获取博文详情
export const getPostDetail = (id) => {
    return service({
        url: `/post/detail/${id}`,
        method: 'GET',
        setting: {
            isToken: false
        }
    });
};

// 获取用户的博文列表
export const getUserPosts = (userId) => {
    return service({
        url: `/post/user/${userId}`,
        method: 'GET',
        setting: {
            isToken: true
        }
    });
};
