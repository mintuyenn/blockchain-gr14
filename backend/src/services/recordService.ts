import User from "../models/User";

/**
 * Service xử lý User (MongoDB)
 * ❌ KHÔNG lưu record nữa
 * ✅ Chỉ dùng để xác thực user / role
 */
export const recordService = {
  /* =================================
     GET USER BY STUDENT ID
  ================================= */
  getUserByStudentId: async (studentId: string) => {
    try {
      const user = await User.findOne({ studentId }).select(
        "_id username email address role studentId",
      );

      return user;
    } catch (error: any) {
      console.error("❌ Lỗi getUserByStudentId:", error.message);
      return null;
    }
  },

  /* =================================
     GET USER BY ADDRESS (LOGIN)
  ================================= */
  getUserByAddress: async (address: string) => {
    try {
      const user = await User.findOne({
        address: address.toLowerCase(),
      }).select("_id username email address role studentId");

      return user;
    } catch (error: any) {
      console.error("❌ Lỗi getUserByAddress:", error.message);
      return null;
    }
  },

  /* =================================
     CHECK ADMIN
  ================================= */
  isAdmin: async (address: string): Promise<boolean> => {
    try {
      const user = await User.findOne({
        address: address.toLowerCase(),
      });

      return user?.role === "Admin";
    } catch (error) {
      return false;
    }
  },

  /* =================================
     CHECK STUDENT
  ================================= */
  isStudent: async (address: string): Promise<boolean> => {
    try {
      const user = await User.findOne({
        address: address.toLowerCase(),
      });

      return user?.role === "Student";
    } catch (error) {
      return false;
    }
  },

  /* =================================
     GET ALL USERS (ADMIN)
  ================================= */
  getAllUsers: async () => {
    try {
      const users = await User.find().select(
        "_id username email address role studentId",
      );

      return users;
    } catch (error: any) {
      console.error("❌ Lỗi getAllUsers:", error.message);
      return [];
    }
  },
};
