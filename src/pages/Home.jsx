import { useEffect, useState } from "react";
import CardPizza from "../components/CardPizza";
import Header from "../components/Header";
import { useCart } from "../context/CartContext";
import { API_URL } from "../utils/api";

const Home = () => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    document.title = "Pizzería Mamma Mia!";
  }, []);

  useEffect(() => {
    const getPizzas = async () => {
      try {
        const response = await fetch(`${API_URL}/pizzas`);
        if (!response.ok) {
          throw new Error("No se pudo obtener el listado de pizzas");
        }
        const data = await response.json();
        setPizzas(data);
      } catch (err) {
        setError(
          "No pudimos cargar las pizzas. Verifica que el backend esté levantado en http://localhost:5000"
        );
      } finally {
        setLoading(false);
      }
    };

    getPizzas();
  }, []);

  return (
    <>
      <Header />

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

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {pizzas.map((pizza) => (
            <div className="col" key={pizza.id}>
              <CardPizza
                id={pizza.id}
                name={pizza.name}
                price={pizza.price}
                ingredients={pizza.ingredients}
                img={pizza.img}
                onAdd={() => addToCart(pizza)}
              />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
