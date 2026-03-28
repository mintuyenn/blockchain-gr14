import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import {
  LayoutDashboard,
  ShieldCheck,
  GraduationCap,
  LogOut,
  Wallet,
  ChevronDown,
} from "lucide-react";

const Navbar: React.FC = () => {
  const { account, user, isAdmin, isStudent, connectWallet, logout } =
    useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // Helper function để kiểm tra Link đang active
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/60 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* LOGO AREA */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group transition-all"
          >
            <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-200 group-hover:scale-110 transition-transform">
              <ShieldCheck size={24} className="text-white" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-tight text-slate-900 leading-none">
                B-ACADEMIC
              </span>
              <span className="text-[10px] font-bold text-blue-600 tracking-[0.2em] uppercase">
                Blockchain Secure
              </span>
            </div>
          </Link>

          {/* NAVIGATION LINKS */}
          <div className="hidden md:flex items-center gap-1">
            <Link
              to="/verify"
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                isActive("/verify")
                  ? "bg-blue-50 text-blue-600"
                  : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
              }`}
            >
              Xác thực bằng cấp
            </Link>

            {isAdmin && (
              <Link
                to="/admin"
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                  isActive("/admin")
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-slate-600 hover:bg-slate-50 hover:text-indigo-600"
                }`}
              >
                <LayoutDashboard size={18} />
                Quản trị hệ thống
              </Link>
            )}

            {isStudent && (
              <Link
                to="/profile"
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                  isActive("/profile")
                    ? "bg-emerald-50 text-emerald-600"
                    : "text-slate-600 hover:bg-slate-50 hover:text-emerald-600"
                }`}
              >
                <GraduationCap size={18} />
                Văn bằng của tôi
              </Link>
            )}
          </div>

          {/* ACCOUNT & ACTION AREA */}
          <div className="flex items-center gap-4">
            {account ? (
              <div className="flex items-center gap-3 bg-slate-50 p-1.5 pr-4 rounded-2xl border border-slate-100 shadow-sm">
                {/* Avatar / Status Icon */}
                <div className="h-10 w-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-blue-600 shadow-sm relative">
                  <Wallet size={20} />
                  <div className="absolute -top-1 -right-1 h-3 w-3 bg-green-500 rounded-full border-2 border-white" />
                </div>

                {/* Info */}
                <div className="hidden sm:flex flex-col">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">
                    {user?.username || "Connected"}
                  </span>
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-mono font-medium text-slate-700">
                      {account.slice(0, 6)}...{account.slice(-4)}
                    </span>
                    <ChevronDown size={14} className="text-slate-400" />
                  </div>
                </div>

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="ml-2 p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all group"
                  title="Đăng xuất"
                >
                  <LogOut
                    size={18}
                    className="group-hover:translate-x-0.5 transition-transform"
                  />
                </button>
              </div>
            ) : (
              <button
                onClick={connectWallet}
                className="group relative flex items-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-2xl font-bold shadow-xl shadow-slate-200 hover:bg-blue-600 hover:shadow-blue-100 transition-all active:scale-95 overflow-hidden"
              >
                <div className="absolute inset-0 w-1/4 h-full bg-white/10 skew-x-[-20deg] -translate-x-full group-hover:translate-x-[400%] transition-transform duration-700" />
                <Wallet size={18} />
                <span>Kết nối MetaMask</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
