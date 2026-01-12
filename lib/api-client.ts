import { Configuration } from './api';
import { 
  AdminControllerApi, 
  AuthControllerApi,
  ProductControllerApi, 
  ReviewControllerApi, 
  TaskControllerApi, 
  UserControllerApi 
} from './api';
import axios from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  
});

const getAccessToken = async () => {

  if (window !== undefined) {
    return localStorage?.getItem("accessToken")
  }
  return null
}

const config = new Configuration({
  basePath: BASE_URL,
});

export const adminApi = new AdminControllerApi(config, BASE_URL, axiosInstance);
export const productApi = new ProductControllerApi(config, BASE_URL, axiosInstance);
export const reviewApi = new ReviewControllerApi(config, BASE_URL, axiosInstance);
export const taskApi = new TaskControllerApi(config, BASE_URL, axiosInstance);
export const authApi = new AuthControllerApi(config, BASE_URL, axiosInstance);
export const userApi = new UserControllerApi(config, BASE_URL, axiosInstance);
