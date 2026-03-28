import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { BlockchainProvider } from "./contexts/BlockchainContext";

// Layouts - Khung giao diện
import MainLayout from "./layouts/MainLayout";
import AdminLayout from "./layouts/AdminLayout";

// Components - Các thành phần bảo vệ và điều hướng
import ProtectedRoute from "./components/ProtectedRoute";

// Pages - Các trang chức năng chính
import Home from "./pages/Home";
import Verify from "./pages/Verify";
import AdminDashboard from "./pages/AdminDashboard";
import StudentProfile from "./pages/StudentProfile";
import UsersList from "./pages/UserList";

/**
 * File App.tsx đóng vai trò trung tâm kết nối:
 * 1. AuthContext: Quản lý ví MetaMask và quyền hạn (Admin/Student)
 * 2. BlockchainContext: Kết nối Smart Contract trên Ganache
 * 3. React Router: Điều hướng giữa các trang Verify, Admin và Profile
 */
function App() {
  return (
    <AuthProvider>
      <BlockchainProvider>
        <Router>
          <Routes>
            {/* NHÓM 1: GIAO DIỆN CÔNG KHAI & SINH VIÊN (MainLayout) */}
            <Route element={<MainLayout />}>
              {/* Trang chủ giới thiệu */}
              <Route path="/" element={<Home />} />

              {/* Trang xác thực PDF cho mọi người (không cần đăng nhập) */}
              <Route path="/verify" element={<Verify />} />

              {/* Trang cá nhân sinh viên (Bắt buộc đăng nhập ví) */}
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <StudentProfile />
                  </ProtectedRoute>
                }
              />
            </Route>

            {/* NHÓM 2: GIAO DIỆN QUẢN TRỊ (AdminLayout) */}
            <Route
              element={
                <ProtectedRoute requireAdmin={true}>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              {/* Trang Dashboard dành riêng cho Admin (Phòng đào tạo) */}
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/manage-users" element={<UsersList />} />

              {/* Bạn có thể mở rộng thêm các trang như: 
                  <Route path="/admin/manage-users" element={<UsersList />} /> 
              */}
            </Route>

            {/* NHÓM 3: XỬ LÝ LỖI (Redirect về Home nếu sai đường dẫn) */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </BlockchainProvider>
    </AuthProvider>
  );
}

export default App;
