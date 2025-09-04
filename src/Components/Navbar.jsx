import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "20px", padding: "10px", background: "#d885baff" }}>
      <Link to="">Home</Link>
      <Link to="shop">Shop</Link>
      <Link to="about">About</Link>
    </nav>
  );
}
