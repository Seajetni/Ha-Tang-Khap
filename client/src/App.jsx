import {
  createBrowserRouter,
  RouterProvider,
  Outlet
} from "react-router-dom";
import { Home } from "./pages/Home/Home";
import { Products } from "./pages/Products/Products";
import { Product } from "./pages/Product/Product";
import { Footer } from "./components/Homepages/Footer/Footer";
import "./App.scss";
import "./components/Homepages/Content/Content.scss";

import Models from "./pages/P3d/Lobby/Hoodie/Models";
import Lobby from "./pages/P3d/Lobby/Lobby/Lobby";
import Navber from "./components/Homepages/Navber/Navber";
import Appp from "./pages/P3d/Appp";
import About from "./pages/About/About";
import { Slider } from "./components/Homepages/Slider/Slider";




const Layout = () => {
  return (
    <div className="app">
      
      <Navber className="sticky-navber" />
      <Outlet />
      
    </div>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home /> ,
      },
      {
        path: "/Product/:id",
        element: <Product />,
      },
      {
        path: "/Products/:id",
        element: <Products />,
      },
      {
        path: "/3d/Home",
        element: <Lobby />,
      },
      {
        path: "/3d/Home/1",
        element: <Models />,
      },
      {
        path: "/3d/Home/2",
        element: <Appp />,
      },
      {
        path: "/about",
        element: <About/>,
      },

    ],
  },
]);

function App() {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
