import headerImage from "../assets/Header.jpg";

const Header = () => {
  return (
    <header
      className="header-pizza text-white text-center d-flex flex-column justify-content-center align-items-center"
      style={{ backgroundImage: `url(${headerImage})` }}
    >
      <h1 className="display-4 fw-bold">¡Pizzería Mamma Mia!</h1>
      <p className="lead mb-0">¡Tenemos las mejores pizzas que podrás encontrar!</p>
    </header>
  );
};

export default Header;
