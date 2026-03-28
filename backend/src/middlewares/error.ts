import { Request, Response, NextFunction } from "express";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const statusCode = err.statusCode || 500;

  console.error(`[ERROR] ${req.method} ${req.url}:`, err.message);

  res.status(statusCode).json({
    success: false,
    message: err.message || "Lỗi Server Nội Bộ",
    // Chỉ hiện chi tiết lỗi khi đang ở môi trường development
    stack: process.env.NODE_ENV === "development" ? err.stack : null,
  });
};
