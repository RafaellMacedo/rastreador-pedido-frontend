import { Navigate, Route, Routes } from "react-router-dom";

import CreateOrder from "../pages/CreateOrder/CreateOrder";
import Dashboard from "../pages/Dashboard/Dashboard";
import Login from "../pages/Login/Login";
import Orders from "../pages/Orders/Orders";

import PrivateLayout from "../layouts/PrivateLayout";
import PrivateRoute from "./PrivateRoute";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route path="/login" element={<Login />} />

      <Route element={<PrivateRoute />}>
        <Route element={<PrivateLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/orders" element={<Orders />} />

          <Route path="/orders/new" element={<CreateOrder />} />
        </Route>
      </Route>
    </Routes>
  );
}
