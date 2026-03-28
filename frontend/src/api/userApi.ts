import axiosClient from "./axiosClient";
import { type IUser, type IApiResponse } from "../types";

export const userApi = {
  loginWithWallet: async (address: string): Promise<IApiResponse<IUser>> => {
    const response = await axiosClient.post<IApiResponse<IUser>>(
      "/users/login",
      { address },
    );

    return response.data;
  },

  getProfile: async (): Promise<IApiResponse<IUser>> => {
    const response =
      await axiosClient.get<IApiResponse<IUser>>("/users/profile");

    return response.data;
  },

  getAllUsers: async (): Promise<IApiResponse<IUser[]>> => {
    const response = await axiosClient.get<IApiResponse<IUser[]>>("/users");

    return response.data;
  },
  // ADMIN TẠO SINH VIÊN
  createStudent: async (data: {
    username: string;
    email: string;
    studentId: string;
    address: string;
  }): Promise<IApiResponse<IUser>> => {
    const response = await axiosClient.post<IApiResponse<IUser>>(
      "/users/student",
      data,
    );

    return response.data;
  },

  // UPDATE USER
  updateUser: async (
    id: string,
    data: Partial<IUser>,
  ): Promise<IApiResponse<IUser>> => {
    const response = await axiosClient.put<IApiResponse<IUser>>(
      `/users/${id}`,
      data,
    );

    return response.data;
  },

  // DELETE USER
  deleteUser: async (id: string): Promise<IApiResponse<unknown>> => {
    const response = await axiosClient.delete<IApiResponse<unknown>>(
      `/users/${id}`,
    );

    return response.data;
  },
};
