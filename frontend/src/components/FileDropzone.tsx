import React, {  useState } from "react";
import { Upload, FileText, X } from "lucide-react";

interface FileDropzoneProps {
  onFileSelect: (file: File | null) => void;
  selectedFile: File | null;
}

const FileDropzone: React.FC<FileDropzoneProps> = ({
  onFileSelect,
  selectedFile,
}) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(e.type === "dragover");
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type === "application/pdf") {
      onFileSelect(file);
    } else {
      alert("Chỉ chấp nhận file định dạng PDF!");
    }
  };

  return (
    <div
      className={`border-2 border-dashed rounded-xl p-8 transition-all text-center ${
        isDragging
          ? "border-blue-500 bg-blue-50"
          : "border-gray-300 hover:border-blue-400"
      }`}
      onDragOver={handleDrag}
      onDragLeave={handleDrag}
      onDrop={handleDrop}
    >
      {!selectedFile ? (
        <label className="cursor-pointer flex flex-col items-center">
          <Upload className="text-blue-500 mb-3" size={48} />
          <span className="text-gray-700 font-medium">
            Kéo thả file PDF vào đây
          </span>
          <span className="text-gray-400 text-sm mt-1">
            Hoặc nhấn để chọn file (Max 5MB)
          </span>
          <input
            type="file"
            className="hidden"
            accept=".pdf"
            onChange={(e) => onFileSelect(e.target.files?.[0] || null)}
          />
        </label>
      ) : (
        <div className="flex items-center justify-between bg-blue-50 p-4 rounded-lg border border-blue-200">
          <div className="flex items-center gap-3">
            <FileText className="text-blue-600" />
            <div className="text-left">
              <p className="text-sm font-semibold text-gray-800 truncate max-w-xs">
                {selectedFile.name}
              </p>
              <p className="text-xs text-gray-500">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>
          <button
            onClick={() => onFileSelect(null)}
            className="p-1 hover:bg-blue-100 rounded"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>
      )}
    </div>
  );
};

export default FileDropzone;
