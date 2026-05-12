import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

const LoginPage = () => {
  const [form, setForm] = useState({ email: "", password: "", role: "student" });
  const { login } = useApp();
  const navigate = useNavigate();
  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    login(form.email, form.role);
    navigate("/dashboard");
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-left">
        <div className="auth-logo">ITR</div>
        <h1>Instituto Técnico Ricaldone</h1>
        <p>Sistema de Matrícula Académica</p>
        <div className="auth-features">
          <div className="feature-item">✅ Gestión de estudiantes y profesores</div>
          <div className="feature-item">🎓 Control de especialidades y materias</div>
          <div className="feature-item">💳 Registro de pagos de matrícula</div>
        </div>
      </div>
      <div className="auth-right">
        <div className="auth-card">
          <h2 className="auth-title">Iniciar Sesión</h2>
          <p className="auth-subtitle">Ingresa tus credenciales para acceder</p>
          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label>Tipo de usuario</label>
              <select value={form.role} onChange={set("role")}>
                <option value="student">Estudiante</option>
                <option value="teacher">Profesor</option>
              </select>
            </div>
            <div className="form-group">
              <label>Correo electrónico</label>
              <input type="email" value={form.email} onChange={set("email")} required placeholder="correo@ejemplo.com" />
            </div>
            <div className="form-group">
              <label>Contraseña</label>
              <input type="password" value={form.password} onChange={set("password")} required placeholder="••••••••" />
            </div>
            <button type="submit" className="btn-primary full-width">Iniciar Sesión</button>
          </form>
          <p className="auth-footer">¿No tienes cuenta? <Link to="/register">Regístrate</Link></p>
          <p className="auth-footer"><Link to="/forgot-password">¿Olvidaste tu contraseña?</Link></p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
