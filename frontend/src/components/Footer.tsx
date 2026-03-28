import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Github,
  Mail,
  Globe,
  ExternalLink,
  Cpu,
} from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200/60 pt-16 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* CỘT 1: BRANDING */}
          <div className="col-span-1 md:col-span-1 space-y-4">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-blue-600 p-1.5 rounded-lg shadow-md shadow-blue-100 group-hover:rotate-12 transition-transform">
                <ShieldCheck size={20} className="text-white" />
              </div>
              <span className="font-extrabold text-lg tracking-tight text-slate-900">
                B-ACADEMIC
              </span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed">
              Giải pháp hàng đầu trong việc số hóa và xác thực văn bằng trên nền
              tảng Blockchain, đảm bảo tính toàn vẹn và chống làm giả tuyệt đối.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="#"
                className="text-slate-400 hover:text-blue-600 transition-colors"
              >
                <Github size={20} />
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-blue-600 transition-colors"
              >
                <Mail size={20} />
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-blue-600 transition-colors"
              >
                <Globe size={20} />
              </a>
            </div>
          </div>

          {/* CỘT 2: NAVIGATION */}
          <div className="space-y-4">
            <h4 className="text-slate-900 font-bold text-sm uppercase tracking-widest">
              Hệ thống
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-slate-500 hover:text-blue-600 transition-all flex items-center gap-1"
                >
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link
                  to="/verify"
                  className="text-slate-500 hover:text-blue-600 transition-all"
                >
                  Xác thực văn bằng
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="text-slate-500 hover:text-blue-600 transition-all"
                >
                  Cổng quản trị
                </Link>
              </li>
            </ul>
          </div>

          {/* CỘT 3: TECHNOLOGY */}
          <div className="space-y-4">
            <h4 className="text-slate-900 font-bold text-sm uppercase tracking-widest">
              Công nghệ
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2 text-slate-500 italic">
                <div className="w-1 h-1 bg-blue-400 rounded-full" /> Solidity &
                Smart Contract
              </li>
              <li className="flex items-center gap-2 text-slate-500 italic">
                <div className="w-1 h-1 bg-blue-400 rounded-full" /> Ethereum /
                Ganache Network
              </li>
              <li className="flex items-center gap-2 text-slate-500 italic">
                <div className="w-1 h-1 bg-blue-400 rounded-full" /> ReactJS &
                NodeJS Stack
              </li>
            </ul>
          </div>

          {/* CỘT 4: STATUS BADGE */}
          <div className="space-y-4">
            <h4 className="text-slate-900 font-bold text-sm uppercase tracking-widest">
              Trạng thái mạng
            </h4>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">Network:</span>
                <span className="text-blue-600 font-bold flex items-center gap-1">
                  Ganache Local <Cpu size={12} />
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">Status:</span>
                <span className="text-emerald-500 font-bold flex items-center gap-1">
                  Active{" "}
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION */}
        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-400">
          <p>© 2026 B-Academic Project. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="hover:text-slate-600 transition-colors flex items-center gap-1"
            >
              Privacy Policy <ExternalLink size={12} />
            </a>
            <a
              href="#"
              className="hover:text-slate-600 transition-colors flex items-center gap-1"
            >
              Technical Docs <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
