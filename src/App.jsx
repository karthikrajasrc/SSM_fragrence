import { createBrowserRouter, RouterProvider } from "react-router"
import Navbar from "./components/Navbar";
import Plasma from './component/backmotions.jsx/Plasma';
import Products from "./pages/Products";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";


const App = () => {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Navbar />,
      children: [
        {
          path: "",
          element: <Home />
        },
        {
          path: "products",
          element: <Products />
        },
        {
          path: "cart",
          element: <Cart />
        },
        {
          path: "orders",
          element: <Orders />
        }
      ]
    }
  ]);

  return (
    <>
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: -1,
        backgroundColor: "black"
      }}
      >
        <Plasma
          color="#a2a6a9"
          speed={2.0}
          direction="forward"
          scale={1.1}
          opacity={0.8}
          mouseInteractive={false}
        />
      </div>
      <RouterProvider router={router} />
    </>
  )
}

export default App
