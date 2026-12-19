import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { loginStatus } from "./utils/helperFunctions";
import HomePage from "./pages/home/Home.page";
import AboutPage from "./pages/about/About.page";
import Login from "./features/auth/Login.page";
import Dashboard from "./features/dashboard/Dashboard.page";
import WalletPage from './features/wallet/Wallet.page'

export default function Router() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route index element={<Login />} />
          <Route path="login" element={<Login />} />
          <Route path="home" element={<HomePage />} />
          <Route path="home" element={<AboutPage />} />

          <Route
            path="dashboard"
            element={
              <ProtectionRoute>
                <Dashboard />
              </ProtectionRoute>
            }
          />

          <Route
            path="wallet"
            element={
              <ProtectionRoute>
                <WalletPage />
              </ProtectionRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

function ProtectionRoute({ children }) {
  
  if (!loginStatus()) 
    return <Navigate to="/login" replace />;

  return children;
}
