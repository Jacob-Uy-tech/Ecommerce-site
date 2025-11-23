import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import NewArrivals from "./pages/NewArrivals";
import Sales from "./pages/Sales";
import Men from "./pages/Men";
import Women from "./pages/Women";
import Children from "./pages/Children";
import Brand from "./pages/Brand";
import Cart from "./pages/Cart";
import Search from "./pages/Search";
import Singleproduct from "./pages/Singleproduct";
const router = createBrowserRouter([
  {
    element: <App />,
    path: "/",

    children: [
      {
        index: true,
        element: <Home />,
      },
      { path: "/newarrivals", element: <NewArrivals /> },
      { path: "/sales", element: <Sales /> },
      { path: "/men", element: <Men /> },
      { path: "/women", element: <Women /> },
      { path: "/children", element: <Children /> },
      { path: "/brand", element: <Brand /> },
      { path: "/cart", element: <Cart /> },
      { path: "/singleproduct/:id", element: <Singleproduct /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
