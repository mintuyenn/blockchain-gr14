import React, { useState } from "react";
import { recordApi } from "../api/recordApi";
import type { IVerifyRecord, IStudentRecord } from "../types";
import {
  Loader2,
  Eye,
  ShieldAlert,
  ShieldCheck,
  FileSearch,
} from "lucide-react";

type TabType = "file" | "student" | "hash";

const Verify = () => {
  const [tab, setTab] = useState<TabType>("file");
  const [file, setFile] = useState<File | null>(null);
  const [studentId, setStudentId] = useState("");
  const [hash, setHash] = useState("");
  const [loading, setLoading] = useState(false);

  const [result, setResult] = useState<IVerifyRecord | null>(null);
  const [records, setRecords] = useState<IStudentRecord[]>([]);
  const [message, setMessage] = useState("");

  const reset = () => {
    setResult(null);
    setRecords([]);
    setMessage("");
  };

  /* ================= ACTION ================= */
  const verifyFile = async () => {
    if (!file) return;
    reset();
    setLoading(true);

    const res = await recordApi.verifyRecord(file);

    if (res.success && res.data) {
      setResult(res.data);
    } else {
      // Khi không tìm thấy: Ép kiểu để hiện khung "Văn bằng giả"
      setResult({
        studentId: "Không xác định (File lạ)",
        fileHash: null, // Đánh dấu là giả
        isRevoked: false,
        isValid: false,
      } as unknown as IVerifyRecord);
    }
    setLoading(false);
  };

  const searchStudent = async () => {
    if (!studentId) return;
    reset();
    setLoading(true);

    try {
      const res = await recordApi.verifyByStudentId(studentId);
      if (res.success && res.data) {
        const dataArray = Array.isArray(res.data) ? res.data : [res.data];
        setRecords(dataArray);
        if (dataArray.length === 0)
          setMessage("Sinh viên này chưa được cấp bằng.");
      } else {
        setMessage(res.message || "Không tìm thấy dữ liệu trên Blockchain");
      }
    } catch (error) {
      console.error("Lỗi khi tìm kiếm theo MSSV:", error);
      setMessage("Lỗi kết nối hệ thống.");
    } finally {
      setLoading(false);
    }
  };

  const searchHash = async () => {
    if (!hash) return;
    reset();
    setLoading(true);

    const res = await recordApi.verifyByHash(hash);
    if (res.success && res.data) {
      setResult(res.data);
    } else {
      setResult({
        studentId: "Mã Hash không tồn tại",
        fileHash: null,
        isRevoked: false,
        isValid: false,
      } as unknown as IVerifyRecord);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-[90vh] relative overflow-hidden py-12 px-4 font-sans text-slate-900">
      {/* BACKGROUND DECOR */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-200/40 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-200/40 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto space-y-10">
        {/* HEADER */}
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-black text-blue-700 tracking-tight">
            Xác thực văn bằng
          </h1>
          <p className="text-slate-500 font-bold uppercase text-xs tracking-[0.2em]">
            Minh bạch • Bất biến • Blockchain
          </p>
        </div>

        {/* TABS */}
        <div className="bg-white/80 backdrop-blur-xl p-2 rounded-2xl border border-white shadow-2xl flex gap-2">
          {[
            { key: "file", label: "Upload PDF" },
            { key: "student", label: "MSSV" },
            { key: "hash", label: "Hash" },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => {
                setTab(t.key as TabType);
                reset();
              }}
              className={`flex-1 py-3 rounded-xl font-bold transition-all ${
                tab === t.key
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* INPUT CARD */}
        <div className="bg-white/90 backdrop-blur-xl p-8 rounded-[32px] border border-white shadow-2xl space-y-6">
          {tab === "file" && (
            <div className="space-y-5">
              <div className="relative border-2 border-dashed border-slate-300 rounded-2xl p-10 text-center hover:border-blue-400 hover:bg-blue-50/50 transition-all cursor-pointer group">
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <div className="space-y-3">
                  <div className="mx-auto w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 group-hover:scale-110 transition">
                    <FileSearch size={24} />
                  </div>
                  <p className="text-slate-600 font-bold">
                    Kéo & thả file PDF hoặc click để chọn
                  </p>
                </div>
              </div>
              {file && (
                <div className="flex items-center justify-between bg-blue-50 border border-blue-100 rounded-xl px-5 py-3">
                  <span className="text-sm font-semibold text-blue-700 truncate">
                    📄 {file.name}
                  </span>
                  <button
                    onClick={() => setFile(null)}
                    className="text-xs text-red-500 font-black hover:underline uppercase tracking-tighter"
                  >
                    Xóa
                  </button>
                </div>
              )}
              <button
                onClick={verifyFile}
                disabled={!file || loading}
                className="w-full py-4 rounded-xl text-white font-black bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-xl hover:scale-[1.01] transition-all flex justify-center items-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="animate-spin" />
                ) : (
                  "XÁC THỰC NGAY"
                )}
              </button>
            </div>
          )}

          {tab === "student" && (
            <div className="space-y-4">
              <input
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                placeholder="Nhập mã số sinh viên cần kiểm tra..."
                className="w-full p-4 rounded-xl border border-slate-200 focus:ring-4 focus:ring-blue-100 outline-none font-bold transition-all"
              />
              <button
                onClick={searchStudent}
                disabled={loading}
                className="w-full py-4 rounded-xl text-white font-black bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg"
              >
                {loading ? (
                  <Loader2 className="animate-spin mx-auto" />
                ) : (
                  "TÌM KIẾM HỒ SƠ"
                )}
              </button>
            </div>
          )}

          {tab === "hash" && (
            <div className="space-y-4">
              <input
                value={hash}
                onChange={(e) => setHash(e.target.value)}
                placeholder="Nhập mã Hash SHA-256 của văn bằng..."
                className="w-full p-4 rounded-xl border border-slate-200 focus:ring-4 focus:ring-blue-100 outline-none font-mono text-sm transition-all"
              />
              <button
                onClick={searchHash}
                disabled={loading}
                className="w-full py-4 rounded-xl text-white font-black bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg"
              >
                {loading ? (
                  <Loader2 className="animate-spin mx-auto" />
                ) : (
                  "XÁC THỰC THEO HASH"
                )}
              </button>
            </div>
          )}
        </div>

        {/* RESULT SINGLE */}
        {result && (
          <div
            className={`bg-white/90 backdrop-blur-xl p-8 rounded-[32px] border border-white shadow-2xl space-y-6 transition-all duration-500 ${!result.fileHash ? "ring-4 ring-red-100" : ""}`}
          >
            {result.fileHash && (
              <div
                className={`inline-block px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest ${!result.isRevoked ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}
              >
                Trạng thái: {!result.isRevoked ? "Hợp lệ" : "Đã thu hồi"}
              </div>
            )}

            <div
              className={`p-6 rounded-2xl border-2 ${result.fileHash ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}`}
            >
              <div className="flex items-center gap-4">
                <div
                  className={`p-3 rounded-2xl ${result.fileHash ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`}
                >
                  {result.fileHash ? (
                    <ShieldCheck size={32} />
                  ) : (
                    <ShieldAlert size={32} />
                  )}
                </div>
                <div>
                  <h2
                    className={`text-2xl font-black ${result.fileHash ? "text-green-700" : "text-red-700"}`}
                  >
                    {result.fileHash ? "VĂN BẰNG THẬT" : "VĂN BẰNG GIẢ"}
                  </h2>
                  <p className="text-slate-500 font-bold text-sm">
                    Xác thực bởi hệ thống B-Academic Blockchain
                  </p>
                </div>
              </div>
              <p className="text-sm font-medium text-slate-600 mt-4 leading-relaxed">
                {result.fileHash
                  ? result.isRevoked
                    ? "⚠️ Cảnh báo: Văn bằng này đã bị Nhà trường thu hồi."
                    : "✅ Thông tin văn bằng khớp 100% với dữ liệu gốc trên Blockchain."
                  : "🚫 Cảnh báo: Mã băm của tài liệu này không tồn tại trên hệ thống. Văn bằng có thể đã bị chỉnh sửa hoặc làm giả."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Chủ sở hữu
                </p>
                <p
                  className={`text-lg font-black ${!result.fileHash ? "text-red-500" : "text-slate-800"}`}
                >
                  {result.studentId}
                </p>
              </div>
              {result.fileHash && (
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    Ngày cấp
                  </p>
                  <p className="text-lg font-black text-slate-800">
                    {result.issueDate
                      ? new Date(Number(result.issueDate)).toLocaleDateString(
                          "vi-VN",
                        )
                      : "N/A"}
                  </p>
                </div>
              )}
            </div>

            {result.fileUrl && result.fileHash && (
              <a
                href={result.fileUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-blue-600 text-white font-black hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
              >
                <Eye size={20} /> XEM BẢN GỐC VĂN BẰNG
              </a>
            )}
          </div>
        )}

        {/* LIST SEARCH BY MSSV */}
        {records.length > 0 && (
          <div className="grid gap-6">
            <h3 className="font-black text-slate-700 px-2 uppercase text-sm tracking-widest flex items-center gap-2">
              <div className="w-1.5 h-6 bg-blue-600 rounded-full"></div>
              Kết quả tìm kiếm ({records.length})
            </h3>

            {records.map((r) => {
              const isActuallyValid = r.isValid && !r.isRevoked;

              return (
                <div
                  key={r.fileHash}
                  className="group bg-white/80 backdrop-blur-xl p-6 rounded-[24px] border border-white shadow-xl hover:shadow-blue-200/50 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="p-1.5 bg-blue-100 text-blue-600 rounded-lg">
                          <ShieldCheck size={18} />
                        </span>
                        <p className="font-black text-slate-800 text-lg">
                          MSSV: {r.studentId}
                        </p>
                      </div>
                      <p className="text-[11px] font-bold text-green-600 uppercase tracking-tight">
                        ✨ Văn bằng thật đã được cấp cho sinh viên
                      </p>
                    </div>

                    <span
                      className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm ${
                        isActuallyValid
                          ? "bg-green-100 text-green-700 border border-green-200"
                          : "bg-red-100 text-red-700 border border-red-200"
                      }`}
                    >
                      {isActuallyValid ? "Hợp lệ" : "Đã thu hồi"}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 py-4 border-t border-slate-100">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                        Ngày phát hành
                      </p>
                      <p className="font-black text-slate-700">
                        {r.issueDate
                          ? new Date(Number(r.issueDate)).toLocaleDateString(
                              "vi-VN",
                            )
                          : "N/A"}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                        Xếp loại học tập
                      </p>
                      <p className="font-black text-blue-600 uppercase italic">
                        {r.classification || "N/A"}
                      </p>
                    </div>
                  </div>

                  {/* NÚT XEM FILE CHI TIẾT */}
                  {r.fileUrl && (
                    <div className="mt-2 pt-4 border-t border-dashed border-slate-100">
                      <a
                        href={r.fileUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-blue-600 transition-all shadow-lg active:scale-95"
                      >
                        <Eye size={16} />
                        XEM CHI TIẾT VĂN BẰNG
                      </a>
                    </div>
                  )}

                  <p className="mt-3 text-[9px] font-mono text-slate-400 truncate opacity-0 group-hover:opacity-100 transition-opacity">
                    Hash: {r.fileHash}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {message && !result && records.length === 0 && (
          <div className="text-center font-bold text-slate-400 animate-pulse">
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

export default Verify;
