import { NavLink, useNavigate } from "react-router";
import useCart from "../hooks/useCart.js";
import { useAuth } from "../hooks/useAuth.js";

function Header() {
  const { count } = useCart();
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();

  {
    role === "vendor" && <NavLink to="/dashboard">Dashboard</NavLink>;
  }
  {
    role === "admin" && <NavLink to="/admin">Admin</NavLink>;
  }
  {
    role === "student" && <NavLink to="/become-vendor">Sell food</NavLink>;
  }

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <header className="header">
      <h1 className="logo">CampusEats</h1>
      <nav className="nav">
        <NavLink to="/" end className="link">
          Vendors
        </NavLink>
        <NavLink to="/cart" className="link cart">
          Cart <span className="badge">{count}</span>
        </NavLink>
        <NavLink to="/orders" className="link">
          Orders
        </NavLink>

        {user ? (
          <>
            <span className="greeting">
              Hi, {user.displayName || user.email}
            </span>
            <button type="button" className="link" onClick={handleLogout}>
              Log out
            </button>
          </>
        ) : (
          <NavLink to="/login" className="link">
            Log in
          </NavLink>
        )}
      </nav>
    </header>
  );
}
export default Header;
