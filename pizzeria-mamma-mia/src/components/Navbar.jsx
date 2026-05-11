import { Link } from 'react-router-dom';

const Navbar = () => {
  const total = 25000;

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <div className="container-fluid">
        <Link className="navbar-brand mb-0 h1 text-decoration-none" to="/">
          Pizzería Mamma Mia!
        </Link>

        <div className="d-flex gap-2">
          <Link className="btn btn-outline-light btn-sm" to="/">
            🍕 Home
          </Link>

          <Link className="btn btn-outline-light btn-sm" to="/profile">
            🔓 Profile
          </Link>

          <Link className="btn btn-outline-light btn-sm" to="/login">
            🔐 Login
          </Link>

          <Link className="btn btn-outline-light btn-sm" to="/register">
            🔐 Register
          </Link>

          <Link className="btn btn-outline-info btn-sm" to="/cart">
            🛒 Total: ${total.toLocaleString('es-CL')}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;