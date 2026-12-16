import { Link } from "react-router-dom";
import { capitalize, formatPrice } from "../utils/formatPrice";

const CardPizza = ({ id, name, price, ingredients, img, onAdd }) => {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={img}
        className="card-img-top card-pizza-img"
        alt={`Pizza ${capitalize(name)}`}
      />

      <div className="card-body border-bottom">
        <h5 className="card-title mb-0">Pizza {capitalize(name)}</h5>
      </div>

      <div className="card-body border-bottom text-center">
        <p className="text-muted mb-2">Ingredientes:</p>
        <ul className="list-unstyled mb-0">
          {ingredients.map((ingredient) => (
            <li key={ingredient}>🍕 {ingredient}</li>
          ))}
        </ul>
      </div>

      <div className="card-body text-center">
        <h4 className="mb-3">Precio: ${formatPrice(price)}</h4>
        <div className="d-flex justify-content-between">
          <Link to={`/pizza/${id}`} className="btn btn-outline-dark">
            Ver Más 👀
          </Link>
          <button type="button" className="btn btn-dark" onClick={onAdd}>
            Añadir 🛒
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardPizza;
