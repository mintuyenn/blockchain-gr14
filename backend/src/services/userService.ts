import User from "../models/User";
import { IUser } from "../models/User";

export const userService = {
  // TÌM USER THEO ADDRESS
  findUserByAddress: async (address: string): Promise<IUser | null> => {
    return await User.findOne({ address: address.toLowerCase() });
  },

  // TẠO USER KHI LOGIN METAMASK
  createUser: async (address: string): Promise<IUser> => {
    return await User.create({
      address: address.toLowerCase(),
      username: `User_${address.slice(2, 6)}`,
      role: "Student",
    });
  },

  // LẤY TẤT CẢ USER
  findAllUsers: async () => {
    return await User.find().sort({ createdAt: -1 });
  },

  // ADMIN TẠO SINH VIÊN
  createStudent: async (data: any) => {
    const existing = await User.findOne({
      address: data.address.toLowerCase(),
    });

    if (existing) {
      throw new Error("User đã tồn tại");
    }

    return await User.create({
      username: data.username,
      email: data.email,
      studentId: data.studentId,
      address: data.address.toLowerCase(),
      role: "Student",
    });
  },

  // UPDATE USER
  updateUser: async (id: string, data: any) => {
    return await User.findByIdAndUpdate(id, data, { new: true });
  },

  // DELETE USER
  deleteUser: async (id: string) => {
    return await User.findByIdAndDelete(id);
  },
};
