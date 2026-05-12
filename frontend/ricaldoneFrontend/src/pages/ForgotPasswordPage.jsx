import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const ForgotPasswordPage = () => {
  const [step, setStep]         = useState(1);
  const [email, setEmail]       = useState("");
  const [code, setCode]         = useState("");
  const [pass, setPass]         = useState("");
  const navigate = useNavigate();

  if (step === 4) return (
    <div className="auth-wrapper centered">
      <div className="auth-card" style={{ textAlign: "center", padding: "40px" }}>
        <div style={{ fontSize: "56px" }}>🔐</div>
        <h2 style={{ marginTop: "12px" }}>¡Contraseña actualizada!</h2>
        <p className="auth-subtitle">Ya puedes iniciar sesión con tu nueva contraseña.</p>
        <button className="btn-primary" onClick={() => navigate("/login")}>Ir al Login</button>
      </div>
    </div>
  );

  return (
    <div className="auth-wrapper centered">
      <div className="auth-card">
        <div className="auth-logo small">ITR</div>
        {step === 1 && <>
          <h2 className="auth-title">Recuperar Contraseña</h2>
          <p className="auth-subtitle">Ingresa tu correo para recibir un código de 6 dígitos</p>
          <form className="auth-form" onSubmit={e => { e.preventDefault(); setStep(2); }}>
            <div className="form-group"><label>Correo electrónico</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="correo@ejemplo.com" /></div>
            <button className="btn-primary full-width">Enviar código</button>
          </form>
        </>}
        {step === 2 && <>
          <h2 className="auth-title">Ingresa el código</h2>
          <p className="auth-subtitle">Código enviado a <strong>{email}</strong></p>
          <form className="auth-form" onSubmit={e => { e.preventDefault(); if (code.length === 6) setStep(3); }}>
            <div className="form-group">
              <input style={{ textAlign: "center", fontSize: "28px", letterSpacing: "10px" }}
                maxLength={6} value={code} onChange={e => setCode(e.target.value)} required placeholder="000000" /></div>
            <button className="btn-primary full-width">Verificar código</button>
          </form>
        </>}
        {step === 3 && <>
          <h2 className="auth-title">Nueva contraseña</h2>
          <form className="auth-form" onSubmit={e => { e.preventDefault(); setStep(4); }}>
            <div className="form-group"><label>Nueva contraseña</label>
              <input type="password" value={pass} onChange={e => setPass(e.target.value)} required minLength={6} placeholder="Mínimo 6 caracteres" /></div>
            <button className="btn-primary full-width">Actualizar contraseña</button>
          </form>
        </>}
        <p className="auth-footer"><Link to="/login">← Volver al login</Link></p>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
