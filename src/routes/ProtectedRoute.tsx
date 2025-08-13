import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import type { StoreModel } from "../state/store";
export const LoginGuard = () => {
  const isLoggedIn = useSelector((state: StoreModel) => state.auth.token);
  return !isLoggedIn ? <Outlet /> : <Navigate to="/" replace />;
};
export const MainGuard = () => {
  const isLoggedIn = useSelector((state: StoreModel) => state.auth.token);
  return isLoggedIn ? <Outlet /> : <Navigate to="/login" replace />;
};
