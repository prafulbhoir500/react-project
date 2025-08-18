import { createBrowserRouter } from "react-router-dom";
import { LoginPage, ErrorPage, Setup2FA, Verify2FA, HomePage } from "../features";
import ProtectedRoute from "./ProtectedRoute";

const AppRoutes = createBrowserRouter([
    {
        path: "/login",
        element: <LoginPage />,
        errorElement: <ErrorPage />
    },

    {
        element: <ProtectedRoute />,
        children: [
            {
                path: "/",
                element: <HomePage />,
                errorElement: <ErrorPage />
            },
            {
                path: "/setup-2fa",
                element: <Setup2FA />,
                errorElement: <ErrorPage />
            },
            {
                path: "/verify2FA",
                element: <Verify2FA />,
                errorElement: <ErrorPage />
            },
        ]
    },


])

export default AppRoutes;