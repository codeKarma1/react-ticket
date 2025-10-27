import { Navigate } from "react-router-dom";
import { isAuthed } from "../app/auth";

export default function ProtectedRoute({ children }) {
  return isAuthed() ? children : <Navigate to="/auth/login" replace />;
}
