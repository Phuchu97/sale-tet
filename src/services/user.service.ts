import axiosInstance from '../utils/axios';
import { ApiResponse, User } from '../types';

export const userService = {
  getAllUsers: async (): Promise<User[]> => {
    const response = await axiosInstance.get<ApiResponse<User[]>>('/users');
    return response.data.data || [];
  },

  getUserById: async (id: string): Promise<User> => {
    const response = await axiosInstance.get<ApiResponse<User>>(`/users/${id}`);
    return response.data.data!;
  },

  updateUser: async (id: string, data: Partial<User>): Promise<User> => {
    const response = await axiosInstance.put<ApiResponse<User>>(`/users/${id}`, data);
    return response.data.data!;
  },

  deleteUser: async (id: string): Promise<void> => {
    await axiosInstance.delete(`/users/${id}`);
  },
};

