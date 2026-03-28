// Định nghĩa khớp hoàn toàn với Struct Record trong AcademicRecord.sol [cite: 3]
export interface IRecord {
  studentId: string; // Thêm MSSV [cite: 2]
  fileHash: string;
  fileUrl: string; // Thêm trường này [cite: 2]
  degreeType: string; // Thêm loại bằng [cite: 2]
  classification: string; // Thêm xếp loại [cite: 2]
  gpa: number; // Thêm điểm [cite: 3]
  conduct: string; // Thêm hạnh kiểm [cite: 3]
  issueDate: number; // Thêm ngày cấp [cite: 3]
  graduationDate: number; // Thêm ngày tốt nghiệp [cite: 3]
  timestamp: number;
  isValid: boolean;
  isRevoked: boolean; // Trường này cực kỳ quan trọng để check thu hồi [cite: 3]
}

// Định nghĩa kiểu dữ liệu cho phản hồi API chung
export interface IApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  isValid?: boolean;
}
