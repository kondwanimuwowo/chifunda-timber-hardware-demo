import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { RouterProvider, createRootRoute, createRoute, createRouter, Outlet } from "@tanstack/react-router"
import { HomePage } from "./components/HomePage"
import "./styles.css"

const rootRoute = createRootRoute({ component: Outlet })
const indexRoute = createRoute({ getParentRoute: () => rootRoute, path: "/", component: HomePage })
const router = createRouter({ routeTree: rootRoute.addChildren([indexRoute]) })

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
