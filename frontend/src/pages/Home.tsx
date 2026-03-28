import React from "react";
import { Link } from "react-router-dom";
import {
  FileSearch,
  GraduationCap,
  ShieldCheck,
  Zap,
  ArrowRight,
  Database,
} from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-[90vh] relative overflow-hidden flex flex-col items-center justify-center py-16 px-4">
      {/* BACKGROUND DECORATION - Hiệu ứng các khối màu mờ ảo phía sau */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-200/40 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-200/40 rounded-full blur-[120px]" />
      </div>

      {/* HERO SECTION */}
      <div className="max-w-4xl mx-auto text-center space-y-6 mb-16 animate-in fade-in zoom-in duration-700">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-bold tracking-wide border border-blue-100 mb-2">
          <ShieldCheck size={16} />
          SECURED BY ETHEREUM BLOCKCHAIN
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Xác thực tương lai với <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            B-Academic
          </span>
        </h1>

        <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
          Giải pháp minh bạch, an toàn tuyệt đối và chống làm giả hồ sơ học
          thuật dựa trên nền tảng Smart Contract.
        </p>
      </div>

      {/* MAIN CARDS SECTION */}
      <div className="grid md:grid-cols-2 gap-8 w-full max-w-5xl px-4">
        {/* CARD: EMPLOYER */}
        <Link
          to="/verify"
          className="relative group p-10 bg-white/70 backdrop-blur-xl rounded-[32px] border border-white shadow-2xl shadow-slate-200/50 hover:shadow-blue-200/40 transition-all duration-500 overflow-hidden"
        >
          {/* Decor element */}
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-blue-50 rounded-full group-hover:scale-150 transition-transform duration-700" />

          <div className="relative z-10 space-y-6">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-200 group-hover:rotate-6 transition-transform">
              <FileSearch size={32} className="text-white" />
            </div>

            <div className="space-y-3">
              <h2 className="text-3xl font-bold text-slate-800">
                Dành cho Nhà tuyển dụng
              </h2>
              <p className="text-slate-500 leading-relaxed">
                Kiểm tra tính nguyên bản của văn bằng qua mã Hash hoặc file PDF.
                Xác thực tức thời dữ liệu On-chain.
              </p>
            </div>

            <div className="flex items-center gap-2 text-blue-600 font-bold group-hover:gap-4 transition-all">
              Bắt đầu xác thực <ArrowRight size={20} />
            </div>
          </div>
        </Link>

        {/* CARD: SCHOOL */}
        <Link
          to="/admin"
          className="relative group p-10 bg-white/70 backdrop-blur-xl rounded-[32px] border border-white shadow-2xl shadow-slate-200/50 hover:shadow-indigo-200/40 transition-all duration-500 overflow-hidden"
        >
          {/* Decor element */}
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-indigo-50 rounded-full group-hover:scale-150 transition-transform duration-700" />

          <div className="relative z-10 space-y-6">
            <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200 group-hover:-rotate-6 transition-transform">
              <GraduationCap size={32} className="text-white" />
            </div>

            <div className="space-y-3">
              <h2 className="text-3xl font-bold text-slate-800">
                Dành cho Cơ sở đào tạo
              </h2>
              <p className="text-slate-500 leading-relaxed">
                Quản lý hồ sơ sinh viên, cấp bằng trực tiếp lên Blockchain và
                đảm bảo tính bất biến của dữ liệu.
              </p>
            </div>

            <div className="flex items-center gap-2 text-indigo-600 font-bold group-hover:gap-4 transition-all">
              Truy cập quản trị <ArrowRight size={20} />
            </div>
          </div>
        </Link>
      </div>

      {/* FEATURE FOOTER - Những điểm nổi bật nhỏ */}
      <div className="mt-20 grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-16 border-t border-slate-200 pt-12 w-full max-w-4xl px-8">
        <div className="flex flex-col items-center gap-2">
          <Zap className="text-amber-500" size={24} />
          <span className="font-bold text-slate-700">Xác thực nhanh</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Database className="text-blue-500" size={24} />
          <span className="font-bold text-slate-700">Lưu trữ Hybrid</span>
        </div>
        <div className="hidden md:flex flex-col items-center gap-2">
          <ShieldCheck className="text-green-500" size={24} />
          <span className="font-bold text-slate-700">Bảo mật cao</span>
        </div>
      </div>
    </div>
  );
};

export default Home;
