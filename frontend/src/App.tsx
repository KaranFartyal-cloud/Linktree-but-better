import "./App.css";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Admin from "./pages/Admin";
import EditProfile from "./pages/EditProfile";
import DesignPage from "./pages/DesignPage";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import ProtectedRoute from "./components/ProtectedRoute";
import AuthInitializer from "./components/authInitializer";

function App() {
  const browserRouter = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
      errorElement: <NotFound />,
    },

    // =========================
    // PUBLIC ROUTES
    // =========================

    {
      path: "/register",
      element: <Register />,
      errorElement: <NotFound />,
    },

    {
      path: "/login",
      element: <Login />,
      errorElement: <NotFound />,
    },

    {
      path: "/signup",
      element: <Signup />,
      errorElement: <NotFound />,
    },

    // =========================
    // PROTECTED ADMIN ROUTES
    // =========================
    {
      element: (
        <ProtectedRoute>
          <Admin />
        </ProtectedRoute>
      ),
      path: "/admin",
      errorElement: <NotFound />,
    },
    {
      element: (
        <ProtectedRoute>
          <EditProfile />
        </ProtectedRoute>
      ),
      path: "/links",
      errorElement: <NotFound />,
    },
    {
      element: (
        <ProtectedRoute>
          <DesignPage />
        </ProtectedRoute>
      ),
      path: "/admin/design",
      errorElement: <NotFound />,
    },
    {
      element: (
        <ProtectedRoute>
          <EditProfile />
        </ProtectedRoute>
      ),
      path: "/admin/links",
      errorElement: <NotFound />,
    },
  ]);

  return (
    <>
      <AuthInitializer />

      <RouterProvider router={browserRouter} />
    </>
  );
}

export default App;
