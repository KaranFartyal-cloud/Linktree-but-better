import { useState } from "react";
import "./App.css";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Admin from "./pages/Admin";
import EditProfile from "./pages/EditProfile";
import DesignPage from "./pages/DesignPage";

function App() {
  const browserRouter = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
      errorElement: <NotFound />, // Handles 404s or app crashes
    },
    {
      path: "/admin",
      element: <Admin />,
      errorElement: <NotFound />,
    },
    {
      path: "/admin/links",
      element: <EditProfile />,
      errorElement: <NotFound />,
    },
    {
      path: "/admin/design",
      element: <DesignPage />,
      errorElement: <NotFound />,
    },
  ]);
  return (
    <>
      <RouterProvider router={browserRouter} />
    </>
  );
}

export default App;
