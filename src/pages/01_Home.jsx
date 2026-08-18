import { Link, useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="text-center mt-8">
      <h1 className="text-2xl font-bold mb-4">Welcome to Our App</h1>
      <button
        onClick={() => navigate("/about")}
        className="bg-teal-500 text-white px-4 py-2 rounded mb-2"
      >
        Go to About
      </button>
      <br />
      <Link to="/contact" className="text-teal-600 underline">
        Go to Contact
      </Link>
    </div>
  );
}