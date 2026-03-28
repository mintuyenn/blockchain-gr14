import React, { useEffect, useState } from "react";
import { userApi } from "../api/userApi";
import { type IUser } from "../types";

import {
  Users,
  Mail,
  Wallet,
  ShieldCheck,
  GraduationCap,
  Loader2,
  Pencil,
  Trash2,
  Plus,
} from "lucide-react";

const UserList = () => {
  const [users, setUsers] = useState<IUser[]>([]);
  const [loading, setLoading] = useState(true);

  const [editingUser, setEditingUser] = useState<IUser | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
  });

  const [createForm, setCreateForm] = useState({
    username: "",
    email: "",
    studentId: "",
    address: "",
  });

  /* ================= FETCH ================= */
  const fetchUsers = async () => {
    try {
      const response = await userApi.getAllUsers();
      if (response.success && response.data) {
        setUsers(response.data);
      }
    } catch (error) {
      console.error("Lỗi:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  /* ================= ACTION ================= */
  const handleCreate = async () => {
    const res = await userApi.createStudent(createForm);
    if (res.success) {
      setShowCreateModal(false);
      setCreateForm({
        username: "",
        email: "",
        studentId: "",
        address: "",
      });
      fetchUsers();
    }
  };

  const handleEdit = (user: IUser) => {
    setEditingUser(user);
    setFormData({
      username: user.username || "",
      email: user.email || "",
    });
  };

  const handleUpdate = async () => {
    if (!editingUser) return;
    const res = await userApi.updateUser(editingUser._id, formData);
    if (res.success) {
      setEditingUser(null);
      fetchUsers();
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Xóa user này?")) return;
    const res = await userApi.deleteUser(id);
    if (res.success) fetchUsers();
  };

  /* ================= LOADING ================= */
  if (loading) {
    return (
      <div className="flex justify-center py-20">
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

      <div className="max-w-6xl mx-auto space-y-8">
        {/* HEADER */}
        <div className="flex justify-between items-center">
          <div className="flex flex-col items-center text-center space-y-4 py-10">
            {/* Badge nhỏ thông báo số lượng hoặc trạng thái hệ thống */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 shadow-sm text-indigo-700 text-xs font-bold uppercase tracking-widest">
              <Users size={14} className="animate-pulse" />
              Hệ thống người dùng
            </div>

            {/* Tiêu đề chính: Màu xanh Blue, Font đậm hiện đại */}
            <h1 className="text-4xl font-extrabold tracking-tight text-blue-700 sm:text-5xl flex items-center justify-center gap-3">
              Quản lý người dùng
            </h1>

            {/* Phụ đề: In đậm, dãn cách dòng và căn giữa */}
            <p className="text-lg font-bold text-slate-600 leading-relaxed max-w-xl">
              Danh sách toàn bộ tài khoản và phân quyền trong hệ thống
            </p>

            {/* Đường gạch trang trí màu Indigo để phân biệt với phần bằng cấp */}
            <div className="w-32 h-1.5 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full mt-2"></div>
          </div>

          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-5 py-3 rounded-xl text-white font-semibold 
            bg-gradient-to-r from-blue-500 to-indigo-600 
            hover:scale-105 transition-all shadow-lg"
          >
            <Plus size={16} /> Thêm sinh viên
          </button>
        </div>

        {/* TABLE CARD */}
        <div className="bg-white/70 backdrop-blur-xl rounded-[32px] border border-white shadow-2xl overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-600 text-sm">
              <tr>
                <th className="px-6 py-4">Người dùng</th>
                <th className="px-6 py-4">Vai trò</th>
                <th className="px-6 py-4">Ví</th>
                <th className="px-6 py-4">Ngày tạo</th>
                <th className="px-6 py-4">Hành động</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm">
              {users.map((u) => (
                <tr key={u._id} className="hover:bg-blue-50/40 transition">
                  <td className="px-6 py-4">
                    <div className="font-bold text-slate-800">{u.username}</div>
                    {u.email && (
                      <div className="text-slate-500 flex items-center gap-1">
                        <Mail size={12} /> {u.email}
                      </div>
                    )}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 w-fit ${
                        u.role === "Admin"
                          ? "bg-purple-100 text-purple-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {u.role === "Admin" ? (
                        <ShieldCheck size={12} />
                      ) : (
                        <GraduationCap size={12} />
                      )}
                      {u.role === "Admin" ? "Admin" : "Sinh viên"}
                    </span>
                  </td>

                  <td className="px-6 py-4 font-mono text-slate-500">
                    <div className="flex items-center gap-1">
                      <Wallet size={12} />
                      {u.address ? `${u.address.slice(0, 10)}...` : "Không có"}
                    </div>
                  </td>

                  <td className="px-6 py-4 text-slate-500">
                    {u.createdAt
                      ? new Date(u.createdAt).toLocaleDateString("vi-VN")
                      : "-"}
                  </td>

                  <td className="px-6 py-4 flex gap-3">
                    <button
                      onClick={() => handleEdit(u)}
                      className="text-yellow-600 hover:scale-110 transition"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      onClick={() => handleDelete(u._id)}
                      className="text-red-600 hover:scale-110 transition"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {users.length === 0 && (
            <div className="text-center py-10 text-slate-400">
              Không có người dùng
            </div>
          )}
        </div>
      </div>

      {/* CREATE MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center">
          <div className="bg-white/80 backdrop-blur-xl p-8 rounded-[28px] w-96 space-y-4 shadow-2xl">
            <h2 className="text-xl font-bold">Tạo sinh viên</h2>

            {["username", "email", "studentId", "address"].map((field) => (
              <input
                key={field}
                placeholder={field}
                value={(createForm as unknown as Record<string, string>)[field]}
                onChange={(e) =>
                  setCreateForm({
                    ...createForm,
                    [field]: e.target.value,
                  })
                }
                className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-400 outline-none"
              />
            ))}

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 bg-slate-200 rounded-xl"
              >
                Hủy
              </button>

              <button
                onClick={handleCreate}
                className="px-4 py-2 text-white rounded-xl bg-gradient-to-r from-green-500 to-emerald-600"
              >
                Tạo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {editingUser && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center">
          <div className="bg-white/80 backdrop-blur-xl p-8 rounded-[28px] w-96 space-y-4 shadow-2xl">
            <h2 className="text-xl font-bold">Cập nhật</h2>

            {["username", "email"].map((field) => (
              <input
                key={field}
                value={(formData as unknown as Record<string, string>)[field]}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    [field]: e.target.value,
                  })
                }
                className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-400 outline-none"
              />
            ))}

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setEditingUser(null)}
                className="px-4 py-2 bg-slate-200 rounded-xl"
              >
                Hủy
              </button>

              <button
                onClick={handleUpdate}
                className="px-4 py-2 text-white rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600"
              >
                Lưu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserList;
