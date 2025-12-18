import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import UserContextProvider from "./contexts/UserContext.tsx";
import GamesPageLayout from "./GamesPageLayout/GamesPageLayout.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <GamesPageLayout />,
    index: true,
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <UserContextProvider>
      <RouterProvider router={router} />
    </UserContextProvider>
  </StrictMode>
);
