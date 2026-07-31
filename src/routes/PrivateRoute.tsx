import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../services/authService";

interface PrivateRouteProps {
  children: ReactNode;
}

function PrivateRoute({ children }: PrivateRouteProps) {
  return isAuthenticated() ? children : <Navigate to="/" replace />;
}

export default PrivateRoute;
