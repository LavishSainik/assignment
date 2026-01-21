import { Routes, Route } from "react-router-dom";
import UploadPage from "../pages/UploadPage";
import TablePage from "../pages/TablePage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<UploadPage />} />
      <Route path="/table" element={<TablePage />} />
    </Routes>
  );
}
