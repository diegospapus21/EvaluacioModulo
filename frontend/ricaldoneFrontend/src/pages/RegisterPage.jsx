import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const [step, setStep]   = useState(1);
  const [email, setEmail] = useState("");
  const [code, setCode]   = useState("");
  const navigate = useNavigate();
  if (step === 3) return (
    <div className="auth-wrapper centered">
      <div className="auth-card" style={{ textAlign:"center", padding:"40px" }}>
        <div style={{ fontSize:"56px" }}>✅</div>
        <h2 style={{ marginTop:"12px" }}>¡Correo verificado!</h2>
        <p className="auth-subtitle">Tu cuenta fue activada. Ya puedes iniciar sesión.</p>
        <button className="btn-primary" onClick={() => navigate("/login")}>Ir al Login</button>
      </div>
    </div>
  );
  if (step === 2) return (
    <div className="auth-wrapper centered">
      <div className="auth-card">
        <div className="auth-logo small">ITR</div>
        <h2 className="auth-title">Verifica tu correo</h2>
        <p className="auth-subtitle">Código enviado a <strong>{email}</strong></p>
        <form className="auth-form" onSubmit={e => { e.preventDefault(); if (code.length===6) setStep(3); }}>
          <div className="form-group"><label>Código de 6 dígitos</label>
            <input style={{textAlign:"center",fontSize:"28px",letterSpacing:"10px"}}
              maxLength={6} value={code} onChange={e=>setCode(e.target.value)} required placeholder="000000"/></div>
          <button className="btn-primary full-width">Verificar cuenta</button>
        </form>
        <p className="auth-footer"><Link to="/login">← Volver al login</Link></p>
      </div>
    </div>
  );
  return (
    <div className="auth-wrapper">
      <div className="auth-left">
        <div className="auth-logo">ITR</div>
        <h1>Crear Cuenta</h1>
        <p>Recibirás un código de 6 dígitos para verificar tu identidad</p>
      </div>
      <div className="auth-right">
        <div className="auth-card">
          <h2 className="auth-title">Registro</h2>
          <form className="auth-form" onSubmit={e => { e.preventDefault(); setStep(2); }}>
            <div className="form-group"><label>Tipo</label><select><option>Estudiante</option><option>Profesor</option></select></div>
            <div className="form-group"><label>Nombre</label><input required placeholder="Ej: María García"/></div>
            <div className="form-group"><label>Correo</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="correo@ejemplo.com"/></div>
            <div className="form-group"><label>Contraseña</label><input type="password" required minLength={6} placeholder="Mínimo 6 caracteres"/></div>
            <button className="btn-primary full-width">Registrarme</button>
          </form>
          <p className="auth-footer">¿Ya tienes cuenta? <Link to="/login">Iniciar Sesión</Link></p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
