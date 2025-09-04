import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Components/Layout";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Shop from "./Pages/Shop";
import AllProducts from "./Components/Shop/AllProducts";
import Mens from "./Components/Shop/Mens";
import Womens from "./Components/Shop/Womens";
import "./App.css"
function App() {
  let router = createBrowserRouter([
    {
      path: "",
      element: <Layout />,
      children: [
        { index: true, element: <Home /> }, 
        { path: "about", element: <About /> },
        {
          path: "shop",
          element: <Shop />,
          children: [
            { index: true, element: <AllProducts /> }, 
            { path: "mens", element: <Mens /> },       
            { path: "womens", element: <Womens /> },  
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
