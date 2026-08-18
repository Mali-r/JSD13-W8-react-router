import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-teal-500 p-4 flex justify-center gap-6">
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/products">Products</Link>
    </nav>
  );
}