import { Request, Response, NextFunction } from "express";
import User from "../models/User";

interface AuthRequest extends Request {
  user?: any;
}

export const authMiddleware = {
  /**
   * Kiểm tra quyền Admin
   */
  isAdmin: async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const addressHeader = req.headers["x-user-address"];

      if (!addressHeader || typeof addressHeader !== "string") {
        return res.status(401).json({
          success: false,
          message: "Vui lòng kết nối ví MetaMask!",
        });
      }

      const address = addressHeader.toLowerCase();

      const user = await User.findOne({ address });

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "Người dùng không tồn tại!",
        });
      }

      if (user.role !== "Admin") {
        return res.status(403).json({
          success: false,
          message: "Bạn không có quyền Admin!",
        });
      }

      req.user = user;

      next();
    } catch (error) {
      console.error("Auth Admin Error:", error);

      return res.status(500).json({
        success: false,
        message: "Lỗi xác thực quyền Admin",
      });
    }
  },

  /**
   * Kiểm tra người dùng tồn tại
   */
  isUser: async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const addressHeader = req.headers["x-user-address"];

      if (!addressHeader || typeof addressHeader !== "string") {
        return res.status(401).json({
          success: false,
          message: "Yêu cầu kết nối ví!",
        });
      }

      const address = addressHeader.toLowerCase();

      const user = await User.findOne({ address });

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "Người dùng không tồn tại!",
        });
      }

      req.user = user;

      next();
    } catch (error) {
      console.error("Auth User Error:", error);

      return res.status(500).json({
        success: false,
        message: "Lỗi xác thực người dùng",
      });
    }
  },
};
