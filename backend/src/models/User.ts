import mongoose, { Schema, Document } from "mongoose";

// 1. Định nghĩa Interface cho Record con trong User
export interface IUserRecord {
  _id?: any;
  fileHash: string;
  fileName: string;
  transcript?: any; // chi tiết bảng điểm, có thể là object
  grades?: Array<{ course: string; grade: string }>;
  issueDate?: Date;
  graduationDate?: Date;
  degreeType?: string; // loại bằng
  classification?: string; // xếp loại
  status?: "Valid" | "Revoked";
  createdAt?: Date;
}

// 2. Định nghĩa Interface cho User
export interface IUser extends Document {
  address: string; // Địa chỉ ví (0x...) - định danh duy nhất của Web3
  username: string; // Tên hiển thị
  role: "Admin" | "Student" | "Recruiter"; // 3 vai trò của dự án
  email?: string; // (Tùy chọn) để gửi thông báo
  studentId?: string; // Mã số sinh viên (nếu là Student)
  records?: IUserRecord[]; // array lưu chi tiết hồ sơ trong user
  createdAt: Date;
}

// 3. Định nghĩa Schema cho User (với records embedded)
const UserSchema: Schema = new Schema(
  {
    address: {
      type: String,
      required: true,
      unique: true,
      lowercase: true, // Lưu địa chỉ ví dạng chữ thường để tránh lỗi so sánh
      trim: true,
    },
    username: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["Admin", "Student", "Recruiter"],
      required: true,
      default: "Student",
    },
    email: {
      type: String,
      required: false,
    },
    studentId: { type: String, unique: true, sparse: true },

    // Embedded records: tất cả chi tiết hồ sơ (bảng điểm, ngày học, ngày ra trường, loại...)
    records: [
      {
        fileHash: { type: String, required: true },
        fileName: { type: String, required: false },
        transcript: { type: Schema.Types.Mixed, required: false },
        grades: [{ course: String, grade: String }],
        issueDate: { type: Date, required: false },
        graduationDate: { type: Date, required: false },
        degreeType: { type: String, required: false },
        classification: { type: String, required: false },
        status: { type: String, enum: ["Valid", "Revoked"], default: "Valid" },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  {
    timestamps: true,
  },
);

export default mongoose.model<IUser>("User", UserSchema);
