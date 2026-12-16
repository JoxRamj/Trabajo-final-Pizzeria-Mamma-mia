import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";
import { capitalize, formatPrice } from "../utils/formatPrice";

const Cart = () => {
  const { cart, increaseCount, decreaseCount, clearCart, total } = useCart();
  const { token } = useUser();
  const [message, setMessage] = useState(null);

  useEffect(() => {
    document.title = "Carrito | Mamma Mia";
  }, []);

  const handlePay = () => {
    if (cart.length === 0) {
      setMessage({ type: "warning", text: "Tu carrito está vacío. Agrega al menos una pizza para pagar." });
      return;
    }
    setMessage({
      type: "success",
      text: `¡Compra realizada con éxito! Total pagado: $${formatPrice(total)}. ¡Gracias por elegir Pizzería Mamma Mia! 🍕`,
    });
    clearCart();
  };

  return (
    <div className="container py-4">
      <div className="mx-auto" style={{ maxWidth: "700px" }}>
        {message && (
          <div className={`alert alert-${message.type}`} role="alert">
            {message.text}
          </div>
        )}

        <h5 className="mb-3">Detalles del pedido:</h5>

        {cart.length === 0 ? (
          <p className="text-muted">Tu carrito está vacío. ¡Agrega alguna pizza! 🍕</p>
        ) : (
          <ul className="list-group list-group-flush mb-3">
            {cart.map((item) => (
              <li
                key={item.id}
                className="list-group-item d-flex align-items-center gap-3"
              >
                <img
                  src={item.img}
                  alt={`Pizza ${capitalize(item.name)}`}
                  className="cart-thumb"
                />
                <span className="flex-grow-1">{capitalize(item.name)}</span>
                <span className="text-muted">${formatPrice(item.price)}</span>
                <div className="d-flex align-items-center gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => decreaseCount(item.id)}
                    aria-label={`Disminuir cantidad de ${item.name}`}
                  >
                    -
                  </button>
                  <strong>{item.count}</strong>
                  <button
                    type="button"
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => increaseCount(item.id)}
                    aria-label={`Aumentar cantidad de ${item.name}`}
                  >
                    +
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <h3 className="mb-3">Total: ${formatPrice(total)}</h3>

        <button
          type="button"
          className="btn btn-dark"
          disabled={!token}
          onClick={handlePay}
        >
          Pagar
        </button>
        {!token && (
          <p className="text-muted small mt-2 mb-0">
            Debes iniciar sesión para pagar.
          </p>
        )}
      </div>
    </div>
  );
};

export default Cart;
