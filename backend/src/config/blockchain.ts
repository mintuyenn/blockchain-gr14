import { ethers } from "ethers";
import dotenv from "dotenv";

dotenv.config();

const provider = new ethers.providers.JsonRpcProvider(
  process.env.GANACHE_URL || "http://127.0.0.1:8545",
);

const privateKey = process.env.ADMIN_PRIVATE_KEY;
const contractAddress = process.env.CONTRACT_ADDRESS;

if (!privateKey || !contractAddress) {
  throw new Error(
    "❌ Vui lòng cấu hình ADMIN_PRIVATE_KEY và CONTRACT_ADDRESS trong file .env",
  );
}

// Tạo Wallet (Signer)
const adminWallet = new ethers.Wallet(privateKey, provider);

export { provider, adminWallet, contractAddress };
