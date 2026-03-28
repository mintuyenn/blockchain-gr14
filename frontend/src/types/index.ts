// ================= USER =================
export interface IUser {
  _id: string;
  address: string;
  username: string;
  role: "Admin" | "Student" | "Recruiter";
  email?: string;
  createdAt: string;
  studentId?: string;
}

// ================= RECORD (BLOCKCHAIN) =================
export interface IRecord {
  studentId: string;
  fileHash: string;

  // metadata
  fileName?: string;
  fileUrl?: string;

  // academic info
  gpa?: number;
  classification?: string; // Giỏi, Khá...
  degreeType?: string;

  // trạng thái từ blockchain
  isValid: boolean;
  isRevoked: boolean;

  timestamp: number;
  issueDate?: number;
  graduationDate?: number;
}

// ================= VERIFY =================
export interface IVerifyRecord {
  issueDate: string | number | Date;
  studentId: string;
  fileHash: string;

  isValid: boolean;
  isRevoked: boolean;

  timestamp: number;

  // optional hiển thị thêm
  fileUrl?: string;
  gpa?: number;
  classification?: string;
}

// ================= STUDENT RECORD =================
export interface IStudentRecord {
  studentId: string;
  fileHash: string;

  isValid: boolean;
  isRevoked: boolean;

  timestamp: number;

  fileUrl?: string;
  gpa?: number;
  classification?: string;
  issueDate?: number;
  graduationDate?: number;
}

// ================= API RESPONSE =================
export interface IApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;

  isValid?: boolean;
  count?: number;
}
