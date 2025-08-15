import service from '@/utils/request.js'

// 登录
export const login = (params = {}) => {
    return service({
        url: '/user/login',
        method: 'POST',
        data: params,
        setting: {
            isToken: false
        }
    });
};

// 注册
export const register = (params = {}) => {
    return service({
        url: '/user/register',
        method: 'POST',
        data: params,
        setting: {
            isToken: false
        }
    });
};

// 获取用户信息
export const getUserInfo = () => {
    return service({
        url: '/user/info',
        method: 'GET',
        setting: {
            isToken: true
        }
    });
};
