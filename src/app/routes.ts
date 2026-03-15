import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import Assignment1 from "./pages/Assignment1";
import Assignment2 from "./pages/Assignment2";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/asignacion-1",
    Component: Assignment1,
  },
  {
    path: "/asignacion-2",
    Component: Assignment2,
  },
]);
