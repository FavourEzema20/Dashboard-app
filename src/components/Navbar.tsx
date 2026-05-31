import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={{ display: "flex", gap: "10px", padding: "10px" }}>
      <Link to="/dashboard">Dashboard</Link>

      {user && <Link to="/profile">Profile</Link>}

      {user?.role === "Admin" && <Link to="/settings">Settings</Link>}

      {!user ? (
        <Link to="/login">Login</Link>
      ) : (
        <button onClick={handleLogout}>Logout</button>
      )}
    </nav>
  );
}
