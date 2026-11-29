import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ScaleLoader } from "react-spinners";
import { AuthProvider } from "./context/AuthContext.jsx";
import { ChatProvider } from "./context/MyContext.jsx";
import { useAuth } from "./hooks/useAuth.js";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute.jsx";
import AuthLayout from "./components/Auth/AuthLayout.jsx";
import Welcome from "./pages/Welcome/Welcome.jsx";
import Home from "./pages/Home/Home.jsx";
import Login from "./pages/Login/Login.jsx";
import Register from "./pages/Register/Register.jsx";
import "./App.css";

const PublicAuthRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null;
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  return children;
};

const RootRoute = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="protected-loader-screen">
        <ScaleLoader color="#10a37f" />
        <span>Loading NexaChat...</span>
      </div>
    );
  }

  return isAuthenticated ? <Home /> : <Welcome />;
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ChatProvider>
          <Routes>
            <Route path="/" element={<RootRoute />} />
            <Route
              element={
                <PublicAuthRoute>
                  <AuthLayout />
                </PublicAuthRoute>
              }
            >
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Route>
            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            />
          </Routes>
        </ChatProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
