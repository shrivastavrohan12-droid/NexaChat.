import { Navigate } from "react-router-dom";
import { ScaleLoader } from "react-spinners";
import { useAuth } from "../../hooks/useAuth.js";
import "./ProtectedRoute.css";

export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="protected-loader-screen">
        <ScaleLoader color="#10a37f" />
        <span>Loading NexaChat...</span>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
