import { Link, Outlet } from "react-router-dom";

export default function Shop() {
  return (
    <div>
      <h1>Shop Page</h1>
      <div>
        <Link to="">All Products</Link> |{" "}
        <Link to="mens">Mens</Link> |{" "}
        <Link to="womens">Womens</Link>
      </div>
      <Outlet />
    </div>
  );
}
