import ForgetPassword from "../Components/Pages/Others/Authentication/ForgetPassword";
import LoginSimple from "../Components/Pages/Others/Authentication/LoginSimple";
import ResetPassword from "../Components/Pages/Others/Authentication/ResetPassword";
import Error404 from "../Components/Pages/Others/ErrorPage/Error404";

export const authRoutes = [
    { path: `${process.env.PUBLIC_URL}/others/error-page-404`, element: <Error404 /> },
    { path: `${process.env.PUBLIC_URL}/auth/login`, element: <LoginSimple /> },
    { path: `${process.env.PUBLIC_URL}/auth/forget-password`, element: <ForgetPassword /> },
    { path: `${process.env.PUBLIC_URL}/auth/reset-password`, element: <ResetPassword /> },
]