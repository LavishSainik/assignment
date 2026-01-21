import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FileUploader from "../components/upload/FileUploader";
import  { useCSVParser } from "../hooks/useCSVParser";

export default function UploadPage() {
  const { parseFile } = useCSVParser();
  const navigate = useNavigate();

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFile = async (file: File) => {
    setError(null);
    setLoading(true);

    try {
      const parsedData = await parseFile(file);
      navigate("/table", { state: { data: parsedData } });
    } catch (err: any) {
      setError(err.message || "Invalid CSV file");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
        <h1 className="text-xl font-semibold mb-4">
          Upload CSV File
        </h1>

        <FileUploader onFileSelect={handleFile} />

        {loading && (
          <p className="mt-3 text-sm text-gray-500">
            Processing file...
          </p>
        )}

        {error && (
          <p className="mt-3 text-sm text-red-600">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
