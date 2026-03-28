import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { BrowserProvider, Contract, type InterfaceAbi } from "ethers";
import { useAuth } from "./AuthContext";
import AcademicRecordABI from "../contracts/AcademicRecord.json";

// ✅ Fix ABI chuẩn cho ethers
const abi: InterfaceAbi =
  (AcademicRecordABI as { abi?: InterfaceAbi }).abi ??
  (AcademicRecordABI as InterfaceAbi);

// ✅ type MetaMask
interface EthereumProvider {
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
}

declare global {
  interface Window {
    ethereum?: EthereumProvider;
  }
}

interface BlockchainContextType {
  provider: BrowserProvider | null;
  contract: Contract | null;
}

const BlockchainContext = createContext<BlockchainContextType | undefined>(
  undefined,
);

export const BlockchainProvider = ({ children }: { children: ReactNode }) => {
  const { account } = useAuth();

  const [provider, setProvider] = useState<BrowserProvider | null>(null);
  const [contract, setContract] = useState<Contract | null>(null);

  const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS as string;

  useEffect(() => {
    const init = async () => {
      try {
        if (!window.ethereum) {
          console.error("❌ Chưa cài MetaMask");
          return;
        }

        if (!CONTRACT_ADDRESS) {
          console.error("❌ Thiếu CONTRACT_ADDRESS");
          return;
        }

        const provider = new BrowserProvider(window.ethereum);

        // ✅ connect ví
        await provider.send("eth_requestAccounts", []);

        const signer = await provider.getSigner();

        const contractInstance = new Contract(CONTRACT_ADDRESS, abi, signer);

        setProvider(provider);
        setContract(contractInstance);

        console.log("✅ Ethers init thành công");
      } catch (err) {
        console.error("❌ Blockchain error:", err);
      }
    };

    if (account) init();
  }, [account, CONTRACT_ADDRESS]);

  return (
    <BlockchainContext.Provider value={{ provider, contract }}>
      {children}
    </BlockchainContext.Provider>
  );
};

// eslint-disable-next-line
export const useBlockchain = () => {
  const ctx = useContext(BlockchainContext);
  if (!ctx) {
    throw new Error("useBlockchain must be used within BlockchainProvider");
  }
  return ctx;
};
