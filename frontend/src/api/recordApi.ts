import axios from "axios";
import axiosClient from "./axiosClient";
import {
  type IApiResponse,
  type IRecord,
  type IStudentRecord,
  type IVerifyRecord,
} from "../types";

// Hàm helper để lấy header chứa token/address
const getAuthHeaders = () => {
  const address = localStorage.getItem("walletAddress"); // Hoặc "address" tùy cách bạn lưu
  return {
    "x-user-address": address ? address.toLowerCase() : "", // Header bổ sung nếu backend dùng x-address
  };
};

export const recordApi = {
  /* ================= CREATE RECORD ================= */
  createRecord: async (data: {
    studentId: string;
    file: File;
    degreeType?: string;
    classification?: string;
    gpa?: number; // Chỉnh thành number
    conduct?: string;
    issueDate?: number;
    graduationDate?: number;
  }): Promise<IApiResponse<IRecord>> => {
    const formData = new FormData();

    formData.append("studentId", data.studentId);
    formData.append("file", data.file);

    if (data.degreeType) formData.append("degreeType", data.degreeType);
    if (data.classification)
      formData.append("classification", data.classification);
    if (data.gpa !== undefined) formData.append("gpa", String(data.gpa));
    if (data.conduct) formData.append("conduct", data.conduct);
    if (data.issueDate) formData.append("issueDate", String(data.issueDate));
    if (data.graduationDate)
      formData.append("graduationDate", String(data.graduationDate));

    const response = await axiosClient.post<IApiResponse<IRecord>>(
      "/records/create",
      formData,
      {
        headers: {
          ...getAuthHeaders(),
          "Content-Type": "multipart/form-data",
        },
      },
    );

    return response.data;
  },

  /* ================= VERIFY FILE ================= */
  verifyRecord: async (file: File): Promise<IApiResponse<IVerifyRecord>> => {
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await axiosClient.post<IApiResponse<IVerifyRecord>>(
        "/records/verify",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        },
      );
      return response.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response?.data) {
        return error.response.data as IApiResponse<IVerifyRecord>;
      }
      return {
        success: false,
        isValid: false,
        message: "Không thể kết nối server",
      };
    }
  },

  /* ================= VERIFY BY STUDENT ================= */
  verifyByStudentId: async (
    studentId: string,
  ): Promise<IApiResponse<IStudentRecord[]>> => {
    try {
      const response = await axiosClient.get<IApiResponse<IStudentRecord[]>>(
        `/records/verify?studentId=${studentId}`,
      );
      return response.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response?.data) {
        return error.response.data as IApiResponse<IStudentRecord[]>;
      }
      return { success: false, message: "Không thể kết nối server" };
    }
  },

  /* ================= VERIFY BY HASH ================= */
  verifyByHash: async (hash: string): Promise<IApiResponse<IVerifyRecord>> => {
    try {
      const response = await axiosClient.get<IApiResponse<IVerifyRecord>>(
        `/records/verify?hash=${hash}`,
      );
      return response.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response?.data) {
        return error.response.data as IApiResponse<IVerifyRecord>;
      }
      return {
        success: false,
        isValid: false,
        message: "Không thể kết nối server",
      };
    }
  },

  /* ================= GET STUDENT RECORDS ================= */
  getStudentRecords: async (
    studentId: string,
  ): Promise<IApiResponse<IRecord[]>> => {
    const response = await axiosClient.get<IApiResponse<IRecord[]>>(
      `/records/student/${studentId}`,
      { headers: getAuthHeaders() }, // Gửi kèm token
    );

    return response.data;
  },

  /* ================= GET ALL RECORDS ================= */
  getAllRecords: async (): Promise<IApiResponse<IRecord[]>> => {
    const response = await axiosClient.get<IApiResponse<IRecord[]>>(
      "/records",
      { headers: getAuthHeaders() }, // Gửi kèm token
    );
    console.log("Dữ liệu nhận được:", response.data); // Thêm log này
    return response.data;
  },

  /* ================= GET RECORD BY HASH ================= */
  getRecordByHash: async (hash: string): Promise<IApiResponse<IRecord>> => {
    const response = await axiosClient.get<IApiResponse<IRecord>>(
      `/records/hash/${hash}`,
    );
    return response.data;
  },

  /* ================= REVOKE RECORD ================= */
  revokeRecord: async (fileHash: string): Promise<IApiResponse<IRecord>> => {
    const response = await axiosClient.patch<IApiResponse<IRecord>>(
      `/records/revoke/${fileHash}`,
      { headers: getAuthHeaders() },
    );

    return response.data;
  },
};
