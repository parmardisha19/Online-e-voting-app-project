import { Outlet, Navigate } from "react-router-dom";

export default function ProtectedRoute(){
  const token = localStorage.getItem("evote_token");
  return token ? <Outlet /> : <Navigate to="/login" />;
}
