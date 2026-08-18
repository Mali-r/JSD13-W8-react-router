import { useParams } from "react-router-dom";
import { products } from "../mock-data/products";

export default function ProductDetail() {
    const { productId } = useParams();
    
    const product = products.find((p) => p.id === (productId));

    if(!product) {
        return (
            <div className="min-h-screen flex justify-center items-center"> 
                <h1 className="text-4xl">Product Not Found.🧙‍♂️</h1>
            </div>
        );
    }

    return (
        <div className="max-w-md mx-auto mt-8 bg-white p-6 rounded shadow">
            <h1 className="text-xl font-bold mb-2">{product.name}</h1>
            <p className="text-gray-600 mb-4">{product.description}</p>
            <p className="text-xl font-bold text-teal-600">{`$${product.price.toFixed(2)}`}</p>
        </div>
    );
}