import { Router } from "express";
import upload from "../middlewares/upload";
import { authMiddleware } from "../middlewares/auth";

import {
  createRecord,
  verifyRecord,
  getStudentRecords,
  getRecordByHash,
  revokeRecord,
  getAllRecords,
} from "../controllers/recordController";

const router = Router();

/**
 * ===============================
 * ADMIN - GET ALL RECORDS
 * ===============================
 * GET /api/records
 */
router.get("/", authMiddleware.isAdmin, getAllRecords);

/**
 * ===============================
 * CREATE RECORD
 * ===============================
 * POST /api/records/create
 */
router.post(
  "/create",
  authMiddleware.isAdmin,
  upload.single("file"),
  createRecord,
);

/**
 * ===============================
 * VERIFY RECORD
 * ===============================
 * GET  /api/records/verify?hash=...
 * GET  /api/records/verify?studentId=...
 * POST /api/records/verify (upload file)
 */
router.get("/verify", verifyRecord);
router.post("/verify", upload.single("file"), verifyRecord);

/**
 * ===============================
 * GET RECORD BY HASH
 * ===============================
 * GET /api/records/hash/:hash
 */
router.get("/hash/:hash", getRecordByHash);

/**
 * ===============================
 * GET STUDENT RECORDS
 * ===============================
 * GET /api/records/student/:studentId
 */
router.get("/student/:studentId", authMiddleware.isUser, getStudentRecords);

/**
 * ===============================
 * REVOKE RECORD
 * ===============================
 * PATCH /api/records/revoke/:hash
 */
router.patch("/revoke/:hash", authMiddleware.isAdmin, revokeRecord);

export default router;
