import {
  BrowserRouter as Container,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useSelector } from "react-redux";
// import { LoginScreen } from "@/components/onboarding/LoginScreen";
import { MainGuard, LoginGuard } from "./ProtectedRoute";
import type { StoreModel } from "../state/store";
import NotFound from "../pages/NotFound";

export const AppRoutes = () => {
  const isValid = useSelector((store: StoreModel) => store.auth.token);

  return (
    <Container>
      <Routes>
        {/* Auth Routes */}
        <Route element={<LoginGuard />}>
          {/* <Route path="/login" element={<LoginScreen />} />
          <Route path="/forgot-password" element={<ForgetPassword />} />
          <Route path="/verify-identity" element={<VerifyIdentity />} />
          <Route path="/set-new-password" element={<SetNewPassword />} /> */}
        </Route>


        <Route path="*" element={<NotFound />} />
      </Routes>
    </Container>
  );
};

export default AppRoutes;