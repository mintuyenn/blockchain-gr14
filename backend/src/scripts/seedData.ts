import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/User";

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(
      process.env.MONGO_URI || "mongodb://127.0.0.1:27017/academic_blockchain",
    );

    // 1. Dữ liệu ADMIN (Phòng Đào Tạo)
    const adminAddress =
      "0xb829a31239d84217669670A545dc5f95ac2530FC".toLowerCase();
    await User.findOneAndUpdate(
      { address: adminAddress },
      {
        username: "Phong Dao Tao",
        role: "Admin",
        address: adminAddress,
        email: "phongdaotao@example.com",
      },
      { upsert: true, new: true },
    );
    console.log("✅ Đã tạo/cập nhật Admin:", adminAddress);

    // 2. Dữ liệu SINH VIÊN MẪU 1
    const student1Address =
      "0x8d574771a164324059D2E5c7C561108C8272b290".toLowerCase();
    await User.findOneAndUpdate(
      { address: student1Address },
      {
        username: "Cao Minh Tuyen",
        role: "Student",
        address: student1Address,
        email: "minhtuyen@student.edu.vn",
        studentId: "2331540350", // Mã số sinh viên mẫu
      },
      { upsert: true, new: true },
    );
    console.log("✅ Đã tạo Sinh viên 1:", student1Address);

    // 3. Dữ liệu SINH VIÊN MẪU 2
    const student2Address =
      "0x07E537aC28BE24B69323372a2635413DFCBA748D".toLowerCase();
    await User.findOneAndUpdate(
      { address: student2Address },
      {
        username: "Nguyen Dinh Hien",
        role: "Student",
        address: student2Address,
        email: "dinhhien@student.edu.vn",
        studentId: "2331540351", // Mã số sinh viên mẫu
      },
      { upsert: true, new: true },
    );
    console.log("✅ Đã tạo Sinh viên 2:", student2Address);

    console.log("\n🚀 Hoàn thành khởi tạo dữ liệu mẫu!");
    process.exit();
  } catch (error) {
    console.error("❌ Lỗi Seed:", error);
    process.exit(1);
  }
};

seedData();
