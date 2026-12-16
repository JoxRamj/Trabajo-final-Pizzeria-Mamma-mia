import { useEffect } from "react";
import { useUser } from "../context/UserContext";

const Profile = () => {

  const { email, logout } = useUser();

  useEffect(() => {
    document.title = "Mi perfil | Mamma Mia";
  }, []);

  return (
    <div className="container py-5">
      <div className="card mx-auto shadow-sm text-center" style={{ maxWidth: "420px" }}>
        <div className="card-body">
          <div className="display-1 mb-2">👤</div>
          <h2 className="card-title">Mi perfil</h2>
          <p className="card-text">
            Email: <strong>{email}</strong>
          </p>
          <button type="button" className="btn btn-dark" onClick={logout}>
            Cerrar sesión
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
