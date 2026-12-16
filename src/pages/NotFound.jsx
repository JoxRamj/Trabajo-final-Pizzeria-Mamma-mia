import { useEffect } from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  useEffect(() => {
    document.title = "404 | Mamma Mia";
  }, []);

  return (
    <div className="container py-5 text-center">
      <div style={{ fontSize: "6rem" }}>🍕</div>
      <h1 className="display-1 fw-bold">404</h1>
      <h2 className="mb-3">¡Ups! Esta pizza no está en el menú</h2>
      <p className="text-muted mb-4">
        La página que buscas no existe o fue movida a otra cocina.
      </p>
      <Link to="/" className="btn btn-dark btn-lg">
        Volver al inicio
      </Link>
    </div>
  );
};

export default NotFound;
