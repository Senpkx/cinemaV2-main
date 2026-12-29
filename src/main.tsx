import { lazy, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./screens/layout";
import "./global.scss";

const MovieList = lazy(() => import("./screens/movieList"));
const Movie = lazy(() => import("./screens/movie"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <MovieList /> },
      { path: "list/:list", element: <MovieList /> },
      { path: "movie/:id", element: <Movie /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
