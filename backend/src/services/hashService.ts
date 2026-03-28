import crypto from "crypto";
import fs from "fs";

export const generateFileHash = async (filePath: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    const hash = crypto.createHash("sha256");
    const stream = fs.createReadStream(filePath);

    stream.on("data", (data) => hash.update(data));

    stream.on("end", () => {
      const fileHash = hash.digest("hex");

      // thêm 0x để dùng cho bytes32 trong blockchain
      resolve("0x" + fileHash);
    });

    stream.on("error", (err) => reject(err));
  });
};
