import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { BrowserProvider } from "ethers";
import { userApi } from "../api/userApi";
import { type IUser } from "../types";

// ✅ type MetaMask
interface EthereumProvider {
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
}

declare global {
  interface Window {
    ethereum?: EthereumProvider;
  }
}

interface AuthContextType {
  account: string | null;
  user: IUser | null;
  isAdmin: boolean;
  isStudent: boolean;
  loading: boolean;
  connectWallet: () => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [account, setAccount] = useState<string | null>(null);
  const [user, setUser] = useState<IUser | null>(null);
  const [loading, setLoading] = useState(true);

  // 🔥 LOGIN BACKEND
  const handleLoginBackend = async (address: string) => {
    try {
      const res = await userApi.loginWithWallet(address);

      if (res?.data && res?.success) {
        setUser(res.data);
        localStorage.setItem("walletAddress", address);
      } else {
        console.warn("⚠️ Không có user từ backend");
      }
    } catch (error) {
      console.error("❌ Login backend lỗi:", error);
    }
  };

  // 🔥 CONNECT WALLET (ethers)
  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        alert("❌ Bạn chưa cài MetaMask");
        return;
      }

      const provider = new BrowserProvider(window.ethereum);

      // request connect
      await provider.send("eth_requestAccounts", []);

      const signer = await provider.getSigner();
      const address = (await signer.getAddress()).toLowerCase();

      setAccount(address);

      await handleLoginBackend(address);
    } catch (error: unknown) {
      console.error("❌ Connect wallet lỗi:", error);

      if (error instanceof Error) {
        alert(error.message);
      } else {
        alert("Không thể kết nối ví");
      }
    }
  };

  // 🔥 LOGOUT
  const logout = () => {
    setAccount(null);
    setUser(null);
    localStorage.removeItem("walletAddress");
  };

  // 🔥 AUTO LOGIN (reload)
  useEffect(() => {
    const init = async () => {
      try {
        if (!window.ethereum) {
          setLoading(false);
          return;
        }

        const provider = new BrowserProvider(window.ethereum);

        const accounts = (await provider.send("eth_accounts", [])) as string[];

        if (accounts.length > 0) {
          const address = accounts[0].toLowerCase();

          setAccount(address);

          await handleLoginBackend(address);
        }
      } catch (error) {
        console.error("❌ Auto login lỗi:", error);
      } finally {
        setLoading(false);
      }
    };

    init();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        account,
        user,
        isAdmin: user?.role === "Admin",
        isStudent: user?.role === "Student",
        loading,
        connectWallet,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
};
