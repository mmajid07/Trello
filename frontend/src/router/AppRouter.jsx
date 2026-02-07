import { BrowserRouter, Routes, Route } from "react-router-dom";
import Boards from "../pages/Boards";
import AuthPage from "../pages/AuthPage";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="/boards" element={<Boards />} />
      </Routes>
    </BrowserRouter>
  );
}
