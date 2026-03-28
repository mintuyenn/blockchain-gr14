import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { recordApi } from "../api/recordApi";
import type { IRecord, IApiResponse } from "../types";
import RecordModal from "../components/RecordModal";

import {
  GraduationCap,
  Calendar,
  FileText,
  Loader2,
  CheckCircle2,
  ShieldAlert,
  Eye,
  Info,
} from "lucide-react";

const StudentProfile = () => {
  const { user } = useAuth();

  const [records, setRecords] = useState<IRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedHash, setSelectedHash] = useState<string | null>(null);

  /* ================= FETCH ================= */
  const fetchRecords = async () => {
    if (!user?.studentId) return;

    try {
      const res = (await recordApi.getStudentRecords(
        user.studentId,
      )) as IApiResponse<IRecord[]>;

      if (res.success && res.data) {
        setRecords(res.data);
      }
    } catch (error) {
      console.error("❌ Lỗi:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, [user]);

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  return (
    <div className="min-h-[90vh] relative overflow-hidden py-12 px-4">
      {/* BACKGROUND giống Home */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-200/40 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-200/40 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-5xl mx-auto space-y-10">
        {/* PROFILE CARD */}
        <div className="relative group p-8 bg-white/70 backdrop-blur-xl rounded-[32px] border border-white shadow-2xl shadow-slate-200/50 transition-all duration-500">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200 group-hover:rotate-6 transition-transform">
              <GraduationCap size={32} className="text-white" />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-slate-800">
                {user?.username}
              </h1>
              <p className="text-slate-500 text-sm">MSSV: {user?.studentId}</p>

              <span className="mt-2 inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-semibold">
                Sinh viên
              </span>
            </div>
          </div>
        </div>

        {/* HEADER */}
        <div className="flex items-center gap-2 text-2xl font-bold text-blue-700">
          <FileText size={24} />
          Văn bằng của bạn
        </div>

        {/* EMPTY */}
        {records.length === 0 ? (
          <div className="bg-white/70 backdrop-blur-xl p-10 text-center border border-white rounded-[28px] shadow-xl">
            <p className="text-slate-400">Chưa có bằng</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {records.map((r) => {
              const isValid = r.isValid && !r.isRevoked;

              return (
                <div
                  key={r.fileHash}
                  className="relative group p-6 bg-white/70 backdrop-blur-xl rounded-[28px] border border-white shadow-xl shadow-slate-200/50 hover:shadow-blue-200/40 transition-all duration-500 overflow-hidden"
                >
                  {/* hover glow */}
                  <div className="absolute -right-10 -top-10 w-32 h-32 bg-blue-50 rounded-full opacity-60 group-hover:scale-150 transition-transform duration-700" />

                  <div className="relative z-10 flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-lg text-blue-700">
                        {r.degreeType || "Văn bằng tốt nghiệp"}
                      </h3>

                      {/* INFO */}
                      <div className="flex flex-wrap gap-4 mt-3 text-sm text-slate-500">
                        <span className="flex items-center gap-1">
                          <Calendar size={14} />
                          Ngày cấp:{" "}
                          {r.issueDate
                            ? new Date(r.issueDate).toLocaleDateString("vi-VN")
                            : "N/A"}
                        </span>

                        <span
                          className={`px-2 py-1 rounded-full text-xs flex items-center gap-1 font-semibold
                          ${
                            isValid
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {isValid ? (
                            <>
                              <CheckCircle2 size={12} />
                              Hợp lệ
                            </>
                          ) : (
                            <>
                              <ShieldAlert size={12} />
                              Đã thu hồi
                            </>
                          )}
                        </span>
                      </div>
                    </div>

                    {/* ACTIONS */}
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => setSelectedHash(r.fileHash)}
                        className="text-slate-500 hover:text-blue-600 flex items-center gap-1 text-sm font-semibold transition-all hover:gap-2"
                      >
                        <Info size={16} />
                        Chi tiết
                      </button>

                      {r.fileUrl && (
                        <a
                          href={r.fileUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-600 hover:text-blue-700 flex items-center gap-1 text-sm font-semibold transition-all hover:gap-2"
                        >
                          <Eye size={16} />
                          Xem PDF
                        </a>
                      )}
                    </div>
                  </div>

                  {/* HASH */}
                  <div className="mt-4 pt-3 border-t border-slate-200">
                    <p className="text-[10px] text-slate-400 break-all font-mono">
                      Mã định danh (Hash): {r.fileHash}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* MODAL */}
      {selectedHash && (
        <RecordModal
          hash={selectedHash}
          onClose={() => setSelectedHash(null)}
        />
      )}
    </div>
  );
};

export default StudentProfile;
