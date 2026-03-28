import { Request, Response } from "express";
import User from "../models/User";
import { generateFileHash } from "../services/hashService";
import { blockchainService } from "../services/blockchainService";

/* ===============================
   CREATE RECORD
================================ */
/* ===============================
   CREATE RECORD
================================ */
export const createRecord = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Vui lòng upload file PDF bằng cấp",
      });
    }

    const { studentId, gpa, issueDate, graduationDate } = req.body;

    if (!studentId) {
      return res.status(400).json({
        success: false,
        message: "Vui lòng nhập MSSV",
      });
    }

    // ================= USER CHECK =================
    const user = await User.findOne({ studentId });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "MSSV không tồn tại",
      });
    }

    // ================= HASH =================
    const fileHash = await generateFileHash(req.file.path);

    // ================= CHECK HASH OWNER =================
    const existingFile = await blockchainService.getRecordByHash(fileHash);

    if (existingFile) {
      // ❌ HASH đã tồn tại → check owner
      if (existingFile.studentId !== studentId) {
        return res.status(409).json({
          success: false,
          message:
            "File này đã thuộc về sinh viên khác (không thể tái sử dụng)",
        });
      }

      // ❌ Nếu vẫn còn active
      if (existingFile.isValid && !existingFile.isRevoked) {
        return res.status(409).json({
          success: false,
          message: "File này đã tồn tại và đang có hiệu lực",
        });
      }
    }

    // ================= CHECK STUDENT ACTIVE =================
    const studentRecords =
      await blockchainService.getRecordsByStudent(studentId);

    const activeRecord = studentRecords.find(
      (r: any) => r.isValid && !r.isRevoked,
    );

    if (activeRecord) {
      return res.status(409).json({
        success: false,
        message: "Sinh viên đã có bằng đang hiệu lực. Vui lòng thu hồi trước.",
      });
    }

    // ================= CREATE =================
    const fileUrl = `${process.env.BASE_URL}/uploads/${req.file.filename}`;

    const tx = await blockchainService.createRecord(
      studentId,
      fileHash,
      fileUrl,
      req.body.degreeType,
      req.body.classification,
      Math.round(Number(gpa) * 100),
      req.body.conduct,
      Number(issueDate),
      Number(graduationDate),
    );

    return res.status(201).json({
      success: true,
      message: "Cấp bằng thành công 🎉",
      data: tx,
    });
  } catch (error: any) {
    console.error("❌ CREATE ERROR:", error);

    let msg = error.message;

    if (msg.includes("This file belongs to another student")) {
      msg = "File này đã thuộc về sinh viên khác (không thể cấp lại)";
    }

    if (msg.includes("Student already has active record")) {
      msg = "Sinh viên đã có bằng đang hiệu lực";
    }

    return res.status(500).json({
      success: false,
      message: msg,
    });
  }
};

// ================= VERIFY RECORD =================
export const verifyRecord = async (req: Request, res: Response) => {
  try {
    const { studentId, hash } = req.query;

    // ================= BY STUDENT =================
    if (studentId) {
      const records = await blockchainService.getRecordsByStudent(
        studentId as string,
      );

      // Bước 1: Chỉ báo lỗi "Không tìm thấy" khi mảng rỗng (Chưa từng được cấp bằng)
      if (!records || records.length === 0) {
        return res.json({
          success: false,
          message: "Không tìm thấy thông tin bằng cấp cho MSSV này",
        });
      }

      // Bước 2: Trả về toàn bộ danh sách (bao gồm cả bằng hợp lệ và đã thu hồi)
      // Frontend sẽ dựa vào r.isRevoked để hiển thị màu xanh/đỏ tương ứng
      return res.json({
        success: true,
        data: records,
      });
    }
    // ================= BY HASH =================
    if (hash) {
      const record = await blockchainService.getRecordByHash(hash as string);

      if (!record) {
        return res.json({
          success: true,
          isValid: false,
        });
      }

      return res.json({
        success: true,
        isValid: record.isValid && !record.isRevoked,
        data: record,
      });
    }

    // ================= FILE =================
    if (!req.file) {
      return res.json({
        success: false,
        message: "Upload file",
      });
    }

    const fileHash = await generateFileHash(req.file.path);
    const record = await blockchainService.getRecordByHash(fileHash);

    if (!record) {
      return res.json({
        success: true,
        isValid: false,
      });
    }

    return res.json({
      success: true,
      isValid: record.isValid && !record.isRevoked,
      data: record,
    });
  } catch (error: any) {
    console.error("❌ VERIFY ERROR:", error);

    return res.json({
      success: false,
      message: error.message,
    });
  }
};

/* ===============================
   GET STUDENT
================================ */
export const getStudentRecords = async (req: Request, res: Response) => {
  try {
    const studentId =
      typeof req.params.studentId === "string"
        ? req.params.studentId
        : undefined;

    if (!studentId) {
      return res.status(400).json({
        success: false,
        message: "Thiếu MSSV",
      });
    }

    const records = await blockchainService.getRecordsByStudent(studentId);

    return res.json({
      success: true,
      count: records.length,
      data: records,
    });
  } catch (error: any) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

/* ===============================
   GET BY HASH (Sửa lại)
================================ */
export const getRecordByHash = async (req: Request, res: Response) => {
  try {
    const hash =
      typeof req.params.hash === "string" ? req.params.hash : undefined;

    if (!hash) {
      return res.status(400).json({ success: false, message: "Thiếu hash" });
    }

    const record = await blockchainService.getRecordByHash(hash);

    // Nếu record tồn tại (kể cả isRevoked = true) thì vẫn phải trả về data
    if (!record) {
      return res.status(404).json({
        success: false,
        message: "Bằng cấp này không tồn tại trên hệ thống",
      });
    }

    // Trả về data bình thường, để Frontend tự hiển thị nhãn "Đã thu hồi"
    return res.json({
      success: true,
      data: record,
    });
  } catch (error: any) {
    return res.status(500).json({
      message: error.message,
    });
  }
};
/* ===============================
   REVOKE
================================ */
export const revokeRecord = async (req: Request, res: Response) => {
  try {
    const hash =
      typeof req.params.hash === "string" ? req.params.hash : undefined;
    if (!hash) {
      return res.status(400).json({
        success: false,
        message: "Thiếu hash",
      });
    }

    const tx = await blockchainService.revokeRecord(String(hash));

    return res.json({
      success: true,
      message: "Thu hồi thành công",
      tx,
    });
  } catch (error: any) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

/* ===============================
   GET ALL
================================ */
export const getAllRecords = async (req: Request, res: Response) => {
  try {
    const records = await blockchainService.getAllRecords();

    return res.json({
      success: true,
      count: records.length,
      data: records,
    });
  } catch (error: any) {
    return res.status(500).json({
      message: error.message,
    });
  }
};
