import { Router } from "express";
import {
  loginWithWallet,
  getAllUsers,
  getProfile,
  createStudent,
  updateUser,
  deleteUser,
} from "../controllers/userController";

// Import middleware xác thực nếu cần thiết
import { authMiddleware } from "../middlewares/auth";
const router = Router();

// Khớp với axiosClient.post("/users/login")
router.post("/login", loginWithWallet);

// Khớp với axiosClient.get("/users")
router.get("/", authMiddleware.isAdmin, getAllUsers);

// Khớp với axiosClient.get("/users/profile")
router.get("/profile", getProfile);

// ADMIN TẠO SINH VIÊN
router.post("/student", authMiddleware.isAdmin, createStudent);

// UPDATE USER
router.put("/:id", authMiddleware.isAdmin, updateUser);

// DELETE USER
router.delete("/:id", authMiddleware.isAdmin, deleteUser);

export default router;
