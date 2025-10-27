import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Landing from "../pages/Landing";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Dashboard from "../pages/Dashboard";
import Tickets from "../pages/Tickets";

const router = createBrowserRouter([
  { path: "/", element: <Landing /> },
  { path: "/auth/login", element: <Login /> },
  { path: "/auth/signup", element: <Signup /> },
  { path: "/dashboard", element: <Dashboard /> },
  { path: "/tickets", element: <Tickets /> },
]);

export default function AppRoutes() {
  return <RouterProvider router={router} />;
}
