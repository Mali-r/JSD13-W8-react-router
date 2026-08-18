import { createBrowserRouter, RouterProvider } from "react-router-dom";

const router = createBrowserRouter([{
  path: "/",
  element: <Layout />,
  children: [ 
    {path: "home", element: <Home />}, 
    {path: "about", element: <About />},
    {path: "products", element: <Products />},
    {path: "products/:id", element: <ProductDetail />},    
  ]
}])

export default function App() {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
}