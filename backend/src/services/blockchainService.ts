import { ethers } from "ethers";
import dotenv from "dotenv";
import AcademicRecordABI from "../abis/AcademicRecord.json";
import { count } from "console";

dotenv.config();

/* ===============================
   PROVIDER
================================ */
const provider = new ethers.providers.JsonRpcProvider(process.env.GANACHE_URL);

/* ===============================
   ADMIN WALLET
================================ */
const wallet = new ethers.Wallet(process.env.ADMIN_PRIVATE_KEY || "", provider);

/* ===============================
   CONTRACT
================================ */
const contract = new ethers.Contract(
  process.env.CONTRACT_ADDRESS || "",
  AcademicRecordABI,
  wallet,
);

/* ===============================
   HELPER
================================ */
// Map record từ contract sang object JS
const mapRecord = (r: any) => ({
  studentId: r.studentId || "",
  fileHash: r.fileHash || "",
  fileUrl: r.fileUrl || "",
  degreeType: r.degreeType || "",
  classification: r.classification || "",
  gpa: Number(r.gpa || 0),
  conduct: r.conduct || "",
  issueDate: Number(r.issueDate || 0),
  graduationDate: Number(r.graduationDate || 0),
  timestamp: Number(r.timestamp || 0),
  isValid: !!r.isValid,
  isRevoked: !!r.isRevoked,
});

const cleanHashFormat = (hash: string) => {
  const clean = hash.trim();
  return clean.startsWith("0x") ? clean : `0x${clean}`;
};

/* ===============================
   SERVICE
================================ */
export const blockchainService = {
  // 🔥 CREATE RECORD
  async createRecord(
    studentId: string,
    fileHash: string,
    fileUrl: string,
    degreeType: string,
    classification: string,
    gpa: number,
    conduct: string,
    issueDate: number,
    graduationDate: number,
  ) {
    try {
      const cleanHash = cleanHashFormat(fileHash);
      if (cleanHash.length !== 66) throw new Error("Mã Hash không hợp lệ");

      const tx = await contract.createRecord(
        String(studentId),
        cleanHash,
        String(fileUrl),
        String(degreeType || ""),
        String(classification || ""),
        Number(gpa || 0),
        String(conduct || ""),
        Number(issueDate || 0),
        Number(graduationDate || 0),
      );

      const receipt = await tx.wait();
      return { txHash: receipt.transactionHash, fileHash: cleanHash };
    } catch (error: any) {
      console.error("❌ Blockchain create error:", error);
      throw new Error(error.reason || error.message);
    }
  },

  // 🔥 REVOKE RECORD
  async revokeRecord(fileHash: string) {
    try {
      const cleanHash = cleanHashFormat(fileHash);
      const tx = await contract.revokeRecord(cleanHash);
      const receipt = await tx.wait();
      return { txHash: receipt.transactionHash };
    } catch (error: any) {
      throw new Error(error.reason || error.message);
    }
  },

  // 🔥 GET RECORD BY HASH (Sửa lại)
  async getRecordByHash(fileHash: string) {
    try {
      const cleanHash = cleanHashFormat(fileHash);
      const record = await contract.getRecordByHash(cleanHash);

      // CHỈ return null nếu bằng cấp này CHƯA TỪNG ĐƯỢC TẠO (studentId rỗng)
      // Không check !record.isValid ở đây để vẫn lấy được bằng đã thu hồi
      if (!record || record.studentId === "") {
        return null;
      }

      return mapRecord(record);
    } catch (error) {
      console.error("❌ getRecordByHash error:", error);
      return null;
    }
  },

  // 🔥 GET RECORDS BY STUDENT
  async getRecordsByStudent(studentId: string) {
    try {
      if (!studentId) return [];
      const records = await contract.getRecordByStudentId(studentId);
      return records.map(mapRecord);
    } catch (error) {
      console.error("❌ Blockchain getRecordsByStudent error:", error);
      return [];
    }
  },
  // 🔥 Sửa lại hàm getAllRecords trong blockchainService.ts
  async getAllRecords() {
    try {
      // 1. Phải có dấu () để gọi hàm và await để đợi kết quả
      const countBigNumber = await contract.getRecordCount();

      // 2. Chuyển từ BigNumber của ethers sang string hoặc number để log
      const count = countBigNumber.toString();
      console.log("Tổng số bằng cấp hiện có trên Contract:", count);

      if (count === "0") {
        console.warn("⚠️ Contract đang trả về 0 bằng cấp.");
        return [];
      }

      const records = await contract.getAllRecords();
      return records.map(mapRecord);
    } catch (error) {
      console.error("❌ Blockchain getAllRecords error:", error);
      return [];
    }
  },
};
