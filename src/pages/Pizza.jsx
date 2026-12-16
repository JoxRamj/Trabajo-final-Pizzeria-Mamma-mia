import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { API_URL } from "../utils/api";
import { capitalize, formatPrice } from "../utils/formatPrice";

const Pizza = () => {

  const { id } = useParams();
  const [pizza, setPizza] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    let ignore = false;

    const getPizza = async () => {
      setLoading(true);
      setError(null);
      setPizza(null);

      try {
        const response = await fetch(`${API_URL}/pizzas/${id}`);
        if (response.status === 404) {
          throw new Error("Esta pizza no existe en nuestro menú");
        }
        if (!response.ok) {
          throw new Error("No se pudo obtener la información de la pizza");
        }
        const data = await response.json();
        if (!ignore) setPizza(data);
      } catch (err) {
        if (!ignore) {
          setError(
            err.message === "Failed to fetch"
              ? "No pudimos conectar con el servidor. Verifica que el backend esté levantado en http://localhost:5000"
              : err.message
          );
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    getPizza();

    return () => {
      ignore = true;
    };
  }, [id]);

  useEffect(() => {
    document.title = pizza
      ? `Pizza ${capitalize(pizza.name)} | Mamma Mia`
      : "Pizza | Mamma Mia";
  }, [pizza]);

  return (
    <div className="container py-4">
      {loading && (
        <div className="text-center my-5">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
        </div>
      )}

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {pizza && (
        <div className="card mx-auto shadow-sm" style={{ maxWidth: "900px" }}>
          <div className="row g-0">
            <div className="col-md-5">
              <img
                src={pizza.img}
                className="img-fluid w-100 h-100 rounded-start"
                style={{ objectFit: "cover" }}
                alt={`Pizza ${capitalize(pizza.name)}`}
              />
            </div>
            <div className="col-md-7">
              <div className="card-body">
                <h2 className="card-title">Pizza {capitalize(pizza.name)}</h2>
                <hr />
                <p className="card-text">{pizza.desc}</p>

                <h5>Ingredientes:</h5>
                <ul className="list-unstyled">
                  {pizza.ingredients.map((ingredient) => (
                    <li key={ingredient}>🍕 {ingredient}</li>
                  ))}
                </ul>

                <h4 className="mb-3">Precio: ${formatPrice(pizza.price)}</h4>

                <div className="d-flex gap-2">
                  <Link to="/" className="btn btn-outline-dark">
                    ← Volver
                  </Link>
                  <button
                    type="button"
                    className="btn btn-dark"
                    onClick={() => addToCart(pizza)}
                  >
                    Añadir 🛒
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Pizza;
