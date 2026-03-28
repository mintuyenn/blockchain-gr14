import React from "react";
import { Outlet } from "react-router-dom";

const AuthLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-indigo-800 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">B-Academic</h1>
          <p className="text-gray-500 mt-2">
            Hệ thống quản lý văn bằng Blockchain
          </p>
        </div>

        <Outlet />

        <div className="mt-8 text-center text-sm text-gray-400">
          Vui lòng kết nối ví MetaMask để tiếp tục
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
