import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";
import { formatPrice } from "../utils/formatPrice";

const setActiveClass = ({ isActive }) =>
  isActive ? "btn btn-light btn-sm active" : "btn btn-outline-light btn-sm";
const setActiveTotalClass = ({ isActive }) =>
  isActive
    ? "btn btn-info btn-sm ms-auto active"
    : "btn btn-outline-info btn-sm ms-auto";

const Navbar = () => {
  const navigate = useNavigate();

  const { total } = useCart();

  const { token, logout } = useUser();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container-fluid d-flex flex-wrap align-items-center gap-2">
        <Link to="/" className="navbar-brand mb-0 me-2">
          Pizzería Mamma Mia!
        </Link>

        <NavLink to="/" end className={setActiveClass}>
          🍕 Home
        </NavLink>

        {token ? (
          <>
            <NavLink to="/profile" className={setActiveClass}>
              🔓 Profile
            </NavLink>
            <button
              type="button"
              className="btn btn-outline-light btn-sm"
              onClick={handleLogout}
            >
              🔒 Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className={setActiveClass}>
              🔐 Login
            </NavLink>
            <NavLink to="/register" className={setActiveClass}>
              🔐 Register
            </NavLink>
          </>
        )}

        <NavLink to="/cart" className={setActiveTotalClass}>
          🛒 Total: ${formatPrice(total)}
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
