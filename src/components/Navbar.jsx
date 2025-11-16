import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, totalPoints, setUser, setToken } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    setToken(null);
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 shadow-sm">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" to="/">
          🎓 منصة م علاء حامد
        </Link>

        <div className="collapse navbar-collapse justify-content-end">
          {user ? (
            <div className="d-flex align-items-center gap-3">
              <Link to="/profile" className="text-light text-decoration-none fw-bold">
                👋 {user.username} | 🏅 {totalPoints} نقطة
              </Link>
              {/* <span className="text-light">
                👋 {user.username} | 🏅 {totalPoints} نقطة
              </span> */}
              <button
                className="btn btn-outline-danger btn-sm"
                onClick={handleLogout}
              >
                تسجيل الخروج
              </button>
            </div>
          ) : (
            <div className="d-flex gap-2">
              <Link to="/login" className="btn btn-outline-light btn-sm">
                تسجيل الدخول
              </Link>
              <Link to="/register" className="btn btn-outline-success btn-sm">
                إنشاء حساب
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
