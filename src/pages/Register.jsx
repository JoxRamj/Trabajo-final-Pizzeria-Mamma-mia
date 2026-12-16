import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { API_URL, USE_BACKEND_AUTH } from "../utils/api";
import { CONNECTION_ERROR, translateAuthError } from "../utils/authErrors";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const { login } = useUser();
  const navigate = useNavigate();
  const timer = useRef(null);
  const emailRef = useRef(null);

  useEffect(() => {
    document.title = "Registro | Mamma Mia";

    emailRef.current.focus();

    return () => clearTimeout(timer.current);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      setMessage({ type: "danger", text: "Todos los campos son obligatorios." });
      return;
    }

    if (password.length < 6) {
      setMessage({
        type: "danger",
        text: "La contraseña debe tener al menos 6 caracteres.",
      });
      return;
    }

    if (password !== confirmPassword) {
      setMessage({ type: "danger", text: "Las contraseñas no coinciden." });
      return;
    }

    if (!USE_BACKEND_AUTH) {
      const userEmail = email.trim();
      setMessage({
        type: "success",
        text: "¡Registro exitoso! Tu cuenta fue creada correctamente. Redirigiendo...",
      });
      setEmail("");
      setPassword("");
      setConfirmPassword("");
      timer.current = setTimeout(() => {
        login(userEmail);
        navigate("/");
      }, 1500);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = await response.json();

      if (!response.ok) {
        setMessage({ type: "danger", text: translateAuthError(data.error) });
        return;
      }

      setMessage({
        type: "success",
        text: "¡Registro exitoso! Tu cuenta fue creada correctamente. Redirigiendo...",
      });
      setEmail("");
      setPassword("");
      setConfirmPassword("");

      timer.current = setTimeout(() => {
        login(data.email);
        navigate("/");
      }, 1000);
    } catch (err) {
      setMessage({ type: "danger", text: CONNECTION_ERROR });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <form className="mx-auto" style={{ maxWidth: "420px" }} onSubmit={handleSubmit} noValidate>
        <h1 className="mb-3">Registro</h1>

        {message && (
          <div className={`alert alert-${message.type}`} role="alert">
            {message.text}
          </div>
        )}

        <div className="mb-3">
          <label htmlFor="register-email" className="form-label">Email</label>
          <input
            id="register-email"
            ref={emailRef}
            type="email"
            className="form-control"
            placeholder="Ingresa tu email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="register-password" className="form-label">Contraseña</label>
          <input
            id="register-password"
            type="password"
            className="form-control"
            placeholder="Ingresa tu contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="register-confirm" className="form-label">Confirmar contraseña</label>
          <input
            id="register-confirm"
            type="password"
            className="form-control"
            placeholder="Confirma tu contraseña"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Registrando..." : "Registrarse"}
        </button>
      </form>
    </div>
  );
};

export default Register;
