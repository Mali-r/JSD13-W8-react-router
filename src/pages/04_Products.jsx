import { useNavigate } from "react-router-dom";
import { products } from "../mock-data/products";

export default function Products() {
    const navigate = useNavigate();

    const handleViewDetails = (productId) => {
        navigate(`/products/${productId}`);
    };

    return (
        <div className="min-h-screen flex flex-col justify-center items-center">
            <h1 className="text-2xl font-bold">Products</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
                {products.map((product) => (
                    <div key={product.id} className="border p-4 rounded-lg shadow-md">
                        <h2 className="text-xl font-semibold">{product.name}</h2>
                        <p>{product.description}</p>
                        <p className="text-gray-600">${product.price.toFixed(2)}</p>
                        <div>
                            <button onClick={() => handleViewDetails(product.id)} className="bg-teal-500 text-white px-4 py-2 rounded hover:bg-gray-600">
                                View Details
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}