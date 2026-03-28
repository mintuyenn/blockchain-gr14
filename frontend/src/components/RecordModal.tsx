import React, { useEffect, useState } from "react";
import { recordApi } from "../api/recordApi";
import { type IRecord, type IApiResponse } from "../types";
import {
  Loader2,
  X,
  ShieldCheck,
  ShieldAlert,
  Calendar,
  User,
  Download,
  Printer,
} from "lucide-react";

interface RecordModalProps {
  hash: string;
  onClose: () => void;
}

const RecordModal: React.FC<RecordModalProps> = ({ hash, onClose }) => {
  const [record, setRecord] = useState<IRecord | null>(null);
  const [loading, setLoading] = useState(true);

  // RecordModal.tsx - Cập nhật hàm useEffect
  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        const res = (await recordApi.getRecordByHash(
          hash,
        )) as IApiResponse<IRecord>;

        if (res.success && res.data) {
          setRecord(res.data);
        } else {
          // Trường hợp API trả về success: false (nhưng không ném lỗi)
          setRecord(null);
        }
      } catch (err: unknown) {
        console.error("Lỗi tải chi tiết:", err);
        // Nếu API trả về 404 hoặc 500, Axios sẽ nhảy vào đây
        // Chúng ta vẫn có thể lấy dữ liệu lỗi từ err.response nếu cần
        setRecord(null);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [hash]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden relative animate-in fade-in zoom-in duration-300">
        {/* Nút đóng */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-black/10 transition-colors z-10"
        >
          <X size={20} className="text-gray-500" />
        </button>

        {loading ? (
          <div className="p-20 flex flex-col items-center">
            <Loader2 className="animate-spin text-blue-600" size={40} />
            <p className="mt-4 text-gray-500">Đang truy vấn Blockchain...</p>
          </div>
        ) : record ? (
          <div>
            {/* Header Modal */}
            <div
              className={`p-6 text-center text-white ${record.isRevoked ? "bg-red-600" : "bg-blue-800"}`}
            >
              <div className="flex justify-center mb-2">
                {record.isRevoked ? (
                  <ShieldAlert size={40} />
                ) : (
                  <ShieldCheck size={40} />
                )}
              </div>
              <h2 className="text-xl font-bold uppercase tracking-wider">
                Thông Tin Bằng Cấp
              </h2>
              <p className="text-xs opacity-80 italic">
                Xác thực bởi công nghệ Blockchain
              </p>
            </div>

            {/* Body Nội dung */}
            <div className="p-8 grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase">
                    Sinh viên
                  </label>
                  <p className="font-bold text-gray-800 flex items-center gap-2">
                    <User size={14} /> {record.studentId}
                  </p>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase">
                    Loại bằng & Xếp loại
                  </label>
                  <p className="text-gray-700 font-medium">
                    {record.degreeType}
                  </p>
                  <p className="text-sm text-blue-600 font-bold">
                    {record.classification}
                  </p>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase">
                    Ngày cấp bằng
                  </label>
                  <p className="text-sm text-gray-600 flex items-center gap-2">
                    <Calendar size={14} />{" "}
                    {new Date(record.issueDate!).toLocaleDateString("vi-VN")}
                  </p>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase">
                    Ngày tốt nghiệp
                  </label>
                  <p className="text-sm text-gray-600 flex items-center gap-2">
                    <Calendar size={14} />{" "}
                    {new Date(record.graduationDate!).toLocaleDateString(
                      "vi-VN",
                    )}
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl border border-dashed flex flex-col justify-between">
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase">
                    Điểm GPA
                  </label>
                  <div className="flex items-baseline gap-1">
                    <p className="text-4xl font-black text-blue-700">
                      {(Number(record.gpa) / 100).toFixed(1)}
                    </p>
                    <span className="text-xl font-bold text-slate-400">
                      /4.0
                    </span>
                  </div>
                </div>
                <div className="mt-4">
                  <label className="text-[10px] font-bold text-gray-400 uppercase">
                    Trạng thái
                  </label>
                  <div
                    className={`mt-1 text-xs font-bold py-1 px-3 rounded-full inline-block ${record.isRevoked ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"}`}
                  >
                    {record.isRevoked ? "ĐÃ THU HỒI" : "HỢP LỆ"}
                  </div>
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="text-[10px] font-bold text-gray-400 uppercase">
                  Mã băm (File Hash)
                </label>
                <p className="text-[9px] break-all bg-gray-100 p-2 rounded mt-1 font-mono text-gray-500">
                  {record.fileHash}
                </p>
              </div>
            </div>

            {/* Footer Action */}
            <div className="p-4 bg-gray-50 border-t flex gap-3">
              <button
                onClick={() => window.print()}
                className="flex-1 flex items-center justify-center gap-2 py-2 border rounded-lg hover:bg-white transition-colors text-sm font-medium"
              >
                <Printer size={16} /> In bằng
              </button>
              {record.fileUrl && (
                <a
                  href={record.fileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                >
                  <Download size={16} /> Tải PDF
                </a>
              )}
            </div>
          </div>
        ) : (
          <div className="p-10 text-center text-red-500">
            Không tìm thấy dữ liệu!
          </div>
        )}
      </div>
    </div>
  );
};

export default RecordModal;
