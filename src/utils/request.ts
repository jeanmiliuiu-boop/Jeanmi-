import axios, { AxiosError, AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { message } from 'antd';
import { store } from '@/store';
import { API_CODE, HANDLE_CODE } from '@/config';

const service: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BASE_API_URL,
  // timeout: 5000,
  headers: {
    // Authorization: token ? `Bearer ${token}` : undefined,
    'Content-Type': 'application/json',
  },
});

service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 在发送请求之前做些什么
    const { tokenType, accessToken } = store.getState().user;
    if (tokenType && accessToken && config.url != '/login') {
      config.headers.Authorization = `${tokenType} ${accessToken}`;
    }
    return config;
  },
  (error: AxiosError) => {
    // 对请求错误做些什么
    return Promise.reject(error);
  },
);

service.interceptors.response.use(
  (response: AxiosResponse) => {
    // 对响应数据做点什么
    const { errorCode, errorMessage } = response.data;
    // 添加success属性
    if (!errorCode) {
      let data = {
        result: response.data,
        errorCode: 0,
        errorMessage: '',
        success: true,
      };
      return data;
    } else if (errorCode === API_CODE.SUCCESS) {
      response.data.success = true;
    } else {
      response.data.success = false;
    }
    // 没经popup处理的error code
    if (!HANDLE_CODE.includes(errorCode)) {
      message.warning(errorMessage);
    }
    if (
      errorCode === API_CODE.NO_TOKEN ||
      errorCode === API_CODE.TOKEN_FAILED ||
      errorCode === API_CODE.SESSION_EXPIRED
    ) {
      message.error('The session has expired, please log in again');
      store.dispatch({ type: 'user/userLogout' });
      window.location.href = './';
    }
    return response.data;
  },
  (error: AxiosError) => {
    // 对响应错误做点什么
    message.error(error.message);
    return Promise.reject(error);
  },
);

export function get<T>(url: string, params?: object): Promise<T> {
  return service.get(url, { params });
}
export function post<T>(url: string, data?: object, config?: any): Promise<T> {
  return service.post(url, data, config);
}

export function put<T>(url: string, data?: object): Promise<T> {
  return service.put(url, data);
}
export function del<T>(url: string, data?: object): Promise<T> {
  return service.delete(url, { data });
}

export default service;
