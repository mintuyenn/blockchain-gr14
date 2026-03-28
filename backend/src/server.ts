import express, { Application, Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db";
import recordRoutes from "./routes/recordRoutes";
import userRoutes from "./routes/userRoutes";
import { errorHandler } from "./middlewares/error";
import path from "path/win32";

// Khởi tạo cấu hình biến môi trường
dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Cho phép Frontend (React) truy cập API
app.use(express.json()); // Phân giải dữ liệu JSON từ body request
app.use(express.urlencoded({ extended: true }));
// Dòng quan trọng: Cấu hình để truy cập file trong thư mục uploads
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// Kết nối Cơ sở dữ liệu
connectDB();

// Route kiểm tra trạng thái Server (Health Check)
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    message: "Academic Blockchain API is running...",
  });
});
app.use("/api/records", recordRoutes);
app.use("/api/users", userRoutes);
// Đặt ở cuối cùng
app.use(errorHandler);

// Lắng nghe cổng kết nối
app.listen(PORT, () => {
  console.log(`Server is flying at ${PORT}`);
});
