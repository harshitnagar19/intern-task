import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { PrimeReactProvider } from "primereact/api";

import "primereact/resources/themes/lara-light-blue/theme.css"; // theme
import "primereact/resources/primereact.min.css"; // core styles
import "primeicons/primeicons.css"; // icons
import "primeflex/primeflex.css";

import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";

import PrimeReact from "primereact/api";
import { routes } from "./utils/routes.tsx";
import Dashboard from "./components/dashboard/Dashboard.tsx";
import Login from "./components/login/Login.tsx";
import Signup from "./components/signup/Signup.tsx";
import ForgetPassword from "./components/forgetpassword/ForgetPassword.tsx";
import Sidenavbar from "./components/navbar/sidenavbar/Sidenavbar.tsx";
import { ToastContainer } from 'react-toastify';

PrimeReact.ripple = true;

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      {/* user */}
      <Route path={"/"} element={<Login />}></Route>
      <Route path={routes.Login} element={<Login />}></Route>
      <Route path={routes.Signup} element={<Signup />}></Route>
      <Route path={routes.ForgetPassword} element={<ForgetPassword />}></Route>
      <Route path={"*"} element={<Signup />}></Route>

      <Route path="" element={<App />}>
        <Route path={routes.Dashboard} element={<Dashboard />}></Route>
        <Route path={"/nav"} element={<Sidenavbar />}></Route>
      </Route>
      
    </>
  )
);

createRoot(document.getElementById("root")!).render(

    <PrimeReactProvider>
      <RouterProvider router={router} />
      <ToastContainer />
    </PrimeReactProvider>
);
