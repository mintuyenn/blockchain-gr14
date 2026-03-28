import { Request, Response } from "express";
import { userService } from "../services/userService";

// LOGIN METAMASK
export const loginWithWallet = async (req: Request, res: Response) => {
  try {
    let { address } = req.body;

    if (!address) {
      return res.status(400).json({
        success: false,
        message: "Thiếu địa chỉ ví từ MetaMask!",
      });
    }

    address = address.toLowerCase();

    // kiểm tra user theo address
    let user = await userService.findUserByAddress(address);

    if (!user) {
      // nếu chưa có -> tạo user mới
      user = await userService.createUser(address);
    }

    return res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// LẤY TẤT CẢ USER
export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await userService.findAllUsers();

    return res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// LẤY PROFILE
export const getProfile = async (req: Request, res: Response) => {
  try {
    const { address } = req.query;

    if (!address) {
      return res.status(400).json({
        success: false,
        message: "Thiếu địa chỉ ví!",
      });
    }

    const user = await userService.findUserByAddress(address as string);

    return res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ADMIN TẠO SINH VIÊN
export const createStudent = async (req: Request, res: Response) => {
  try {
    const { username, email, studentId, address } = req.body;
    if (!address) {
      return res.status(400).json({
        success: false,
        message: "Address là bắt buộc",
      });
    }

    const student = await userService.createStudent({
      username,
      email,
      studentId,
      address: address.toLowerCase(),
      role: "Student",
    });

    return res.status(201).json({
      success: true,
      data: student,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;

    const updatedUser = await userService.updateUser(id, req.body);

    return res.status(200).json({
      success: true,
      data: updatedUser,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// DELETE USER
export const deleteUser = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;

    const deleted = await userService.deleteUser(id);

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Không tìm thấy user",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Xóa user thành công",
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
