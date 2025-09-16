import { Navigate } from "react-router-dom";

type Props = {
  children: JSX.Element;
  role?: "admin" | "doctor"; // optional role restriction
};

export default function ProtectedRoute({ children, role }: Props) {
  // get auth info from localStorage
  const user = JSON.parse(localStorage.getItem("user") || "null");

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
