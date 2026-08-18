import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/01_Home";
import About from "./pages/02_About";
import Products from "./pages/04_Products";
import ProductDetail from "./pages/05_ProductDetail";
import Contact from "./pages/03_Contact";

const router = createBrowserRouter([{
  path: "/",
  element: <Layout />,
  errorElement: (
  <div className="min-h-screen flex justify-center items-center">
    <h1 className="text-4xl">404 - Page Not Found 🧙‍♂️</h1>
  </div>
  ),
  children: [ 
    {path: "/", element: <Home />}, 
    {path: "/about", element: <About />},
    {path: "/contact", element: <Contact />},
    {path: "/products", element: <Products />},
    {path: "/products/:productId", element: <ProductDetail />},    
  ],

}]);

export default function App() {
  return (
    <RouterProvider router={router} />
  );
}