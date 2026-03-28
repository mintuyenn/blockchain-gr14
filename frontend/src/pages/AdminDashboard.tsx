import React, { useState, useEffect } from "react";
import FileDropzone from "../components/FileDropzone";
import RecordModal from "../components/RecordModal";
import { recordApi } from "../api/recordApi";
import { useAuth } from "../contexts/AuthContext";
import type { IRecord, IApiResponse } from "../types";

import {
  Send,
  Loader2,
  CheckCircle2,
  List,
  ExternalLink,
  ShieldAlert,
  Eye,
  Search,
  RefreshCw,
} from "lucide-react";

const AdminDashboard = () => {
  const { user } = useAuth();

  // Form State (Dùng để cấp bằng)
  const [studentId, setStudentId] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [degreeType, setDegreeType] = useState("");
  const [classification, setClassification] = useState("");
  const [gpa, setGpa] = useState("");
  const [conduct, setConduct] = useState("");
  const [issueDate, setIssueDate] = useState("");
  const [graduationDate, setGraduationDate] = useState("");

  // Search State (Tách riêng để không bị đơ form)
  const [searchId, setSearchId] = useState("");

  // UI State
  const [loading, setLoading] = useState(false);
  const [records, setRecords] = useState<IRecord[]>([]);
  const [selectedHash, setSelectedHash] = useState<string | null>(null);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    msg: string;
  } | null>(null);

  /* ================= FETCH DATA ================= */
  const fetchRecords = async () => {
    try {
      setLoading(true);
      const res = (await recordApi.getAllRecords()) as IApiResponse<IRecord[]>;
      if (res.success && res.data) {
        setRecords(res.data);
      }
    } catch (error) {
      console.error("❌ Lỗi fetch:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  /* ================= SEARCH BY MSSV ================= */
  const handleSearch = async () => {
    if (!searchId.trim()) {
      fetchRecords(); // Nếu rỗng thì hiện lại tất cả
      return;
    }

    try {
      setLoading(true);
      const res = await recordApi.getStudentRecords(searchId.trim());
      console.log("Dữ liệu nhận được khi tìm kiếm:", res); // <-- THÊM DÒNG NÀ
      if (res.success && res.data) {
        setRecords(res.data);
      } else {
        setRecords([]); // Không thấy thì bảng trống
      }
    } catch (error) {
      console.error("❌ Lỗi tìm kiếm:", error);
      setRecords([]);
    } finally {
      setLoading(false);
    }
  };

  /* ================= CREATE RECORD ================= */
  const handleIssue = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !file ||
      !studentId ||
      !degreeType ||
      !classification ||
      !gpa ||
      !conduct ||
      !issueDate ||
      !graduationDate
    ) {
      setStatus({ type: "error", msg: "Vui lòng điền đầy đủ thông tin." });
      return;
    }

    try {
      setLoading(true);
      setStatus(null);

      const res = await recordApi.createRecord({
        studentId,
        file,
        degreeType,
        classification,
        gpa: parseFloat(gpa),
        conduct,
        issueDate: new Date(issueDate).getTime(),
        graduationDate: new Date(graduationDate).getTime(),
      });

      if (res.success) {
        setStatus({ type: "success", msg: "Cấp bằng thành công 🎉" });
        // Reset Form
        setStudentId("");
        setFile(null);
        setDegreeType("");
        setClassification("");
        setGpa("");
        setConduct("");
        setIssueDate("");
        setGraduationDate("");
        fetchRecords();
      } else {
        setStatus({ type: "error", msg: res.message || "Lỗi cấp bằng" });
      }
    } catch {
      setStatus({ type: "error", msg: "Có lỗi xảy ra khi kết nối server" });
    } finally {
      setLoading(false);
    }
  };

  /* ================= REVOKE ================= */
  const handleRevoke = async (hash: string) => {
    if (!window.confirm("Bạn có chắc chắn muốn thu hồi bằng này không?"))
      return;
    const res = await recordApi.revokeRecord(hash);
    if (res.success) fetchRecords();
  };

  return (
    <div className="min-h-[90vh] relative overflow-hidden py-12 px-4">
      {/* BACKGROUND DECOR */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-200/40 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-200/40 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto space-y-10">
        <div className="flex flex-col items-center text-center space-y-4 py-8">
          {/* Tiêu đề chính: Màu xanh Blue, giãn chữ nhẹ */}
          <h1 className="text-4xl font-extrabold tracking-tight text-blue-700 sm:text-5xl">
            Quản lý hệ thống bằng cấp
          </h1>

          {/* Dòng chào hỏi: In đậm, dãn cách dòng (leading-relaxed) */}
          <p className="text-lg font-bold text-slate-600 leading-relaxed max-w-2xl">
            Xin chào{" "}
            <span className="text-indigo-600 decoration-2">
              {user?.username}
            </span>
            <span className="ml-2 inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
              Quản trị viên
            </span>
          </p>
        </div>
        {/* FORM CẤP BẰNG */}
        <form
          onSubmit={handleIssue}
          className="bg-white/70 backdrop-blur-xl p-8 rounded-[32px] border border-white shadow-2xl space-y-6"
        >
          <h2 className="font-bold flex items-center gap-2 text-blue-600">
            <Send size={18} /> Cấp bằng mới cho sinh viên
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            <input
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              placeholder="Mã số sinh viên (VD: 233154001)"
              className="input-style"
            />
            <FileDropzone onFileSelect={setFile} selectedFile={file} />
            <input
              value={degreeType}
              onChange={(e) => setDegreeType(e.target.value)}
              placeholder="Loại bằng (Ví dụ: Cử nhân CNTT)"
              className="input-style"
            />

            <select
              value={classification}
              onChange={(e) => setClassification(e.target.value)}
              className="input-style"
            >
              <option value="">Chọn xếp loại</option>
              <option>Trung bình</option>
              <option>Khá</option>
              <option>Giỏi</option>
              <option>Xuất sắc</option>
            </select>

            <input
              type="number"
              step="0.01"
              value={gpa}
              onChange={(e) => setGpa(e.target.value)}
              placeholder="Điểm trung bình (GPA)"
              className="input-style"
            />

            <select
              value={conduct}
              onChange={(e) => setConduct(e.target.value)}
              className="input-style"
            >
              <option value="">Hạnh kiểm</option>
              <option>Tốt</option>
              <option>Khá</option>
            </select>

            <div className="flex flex-col">
              <label className="text-xs text-slate-400 ml-1 mb-1">
                Ngày cấp bằng
              </label>
              <input
                type="date"
                value={issueDate}
                onChange={(e) => setIssueDate(e.target.value)}
                className="input-style"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-xs text-slate-400 ml-1 mb-1">
                Ngày tốt nghiệp
              </label>
              <input
                type="date"
                value={graduationDate}
                onChange={(e) => setGraduationDate(e.target.value)}
                className="input-style"
              />
            </div>
          </div>

          <div className="flex flex-col items-center gap-4">
            <button
              disabled={loading}
              className="px-8 py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:scale-105 transition flex items-center gap-2"
            >
              {loading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <CheckCircle2 />
              )}{" "}
              Cấp bằng lên Blockchain
            </button>
            {status && (
              <div
                className={`text-sm font-bold ${status.type === "success" ? "text-green-600" : "text-red-600"}`}
              >
                {status.msg}
              </div>
            )}
          </div>
        </form>

        {/* SEARCH & TABLE SECTION */}
        <div className="bg-white/70 backdrop-blur-xl rounded-[32px] border border-white shadow-2xl overflow-hidden">
          <div className="p-6 border-b flex flex-col md:flex-row justify-between items-center gap-4">
            <h2 className="font-bold flex items-center gap-2">
              <List size={18} /> Danh sách bằng đã cấp
            </h2>

            {/* THANH TÌM KIẾM TÁCH BIỆT */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <div className="relative flex-1">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  size={16}
                />
                <input
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  placeholder="Tìm MSSV..."
                  className="pl-10 pr-4 py-2 border rounded-xl focus:ring-2 ring-blue-500 outline-none w-full"
                />
              </div>
              <button
                onClick={handleSearch}
                className="bg-slate-800 text-white px-4 py-2 rounded-xl hover:bg-slate-700 transition"
              >
                Tìm
              </button>
              <button
                onClick={() => {
                  setSearchId("");
                  fetchRecords();
                }}
                className="p-2 text-slate-400 hover:text-blue-600 transition"
              >
                <RefreshCw size={20} />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-center">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="p-4">MSSV</th>
                  <th>Điểm (GPA)</th>
                  <th>Xếp loại</th>
                  <th>Trạng thái</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {records.map((r) => (
                  <tr
                    key={r.fileHash}
                    className="hover:bg-blue-50/40 transition"
                  >
                    <td className="p-4 font-semibold text-slate-800">
                      {r.studentId}
                    </td>
                    <td>
                      {r.gpa ? `${(Number(r.gpa) / 100).toFixed(1)}/4.0` : "-"}
                    </td>
                    <td>{r.classification || "-"}</td>
                    <td>
                      <span
                        className={`px-3 py-1 text-xs rounded-full font-bold ${r.isRevoked ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"}`}
                      >
                        {r.isRevoked ? "Đã thu hồi" : "Hợp lệ"}
                      </span>
                    </td>
                    <td>
                      <div className="flex justify-center gap-3">
                        {r.fileUrl && (
                          <a
                            href={r.fileUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-blue-600 hover:scale-110 transition"
                          >
                            <Eye size={18} />
                          </a>
                        )}
                        <button
                          onClick={() => setSelectedHash(r.fileHash)}
                          className="text-slate-600 hover:text-blue-600 hover:scale-110 transition"
                        >
                          <ExternalLink size={18} />
                        </button>
                        {!r.isRevoked && (
                          <button
                            onClick={() => handleRevoke(r.fileHash)}
                            className="text-red-500 hover:scale-110 transition"
                          >
                            <ShieldAlert size={18} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {records.length === 0 && !loading && (
                  <tr>
                    <td colSpan={5} className="text-center p-10 text-slate-400">
                      Không tìm thấy dữ liệu nào
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {selectedHash && (
        <RecordModal
          hash={selectedHash}
          onClose={() => setSelectedHash(null)}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
