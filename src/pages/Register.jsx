import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/local/register", {
        username,
        email,
        password,
      });

      localStorage.setItem("token", res.data.jwt);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/");
      window.location.reload();
    } catch (err) {
      alert("❌ فشل التسجيل، تأكد من صحة البيانات");
      console.error(err);
    }
  };

  return (
    <div className="container text-center">
      <h2 className="mb-4">📝 إنشاء حساب جديد</h2>
      <form onSubmit={handleRegister} className="mx-auto" style={{ maxWidth: "400px" }}>
        <input
          type="text"
          className="form-control mb-3"
          placeholder="اسم المستخدم"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="email"
          className="form-control mb-3"
          placeholder="البريد الإلكتروني"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          className="form-control mb-3"
          placeholder="كلمة المرور"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="btn btn-primary w-100">تسجيل</button>
      </form>
    </div>
  );
}
