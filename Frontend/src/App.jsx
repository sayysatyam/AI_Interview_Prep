/* eslint-disable no-unused-vars */
/* eslint-disable react-hooks/static-components */
import React from "react";
import { Navigate, Routes } from "react-router-dom";
import { Route } from "react-router-dom";
import Login from "./components/AuthFile/Login";
import Home from "./components/Homepage/Home";
import { useEffect } from "react";
import { userAuthStore } from "./AuthStore/user";
import Signup from "./components/AuthFile/Signup";
import VerifyEmail from "./components/AuthFile/VerifyEmail";
import ForgotPassword from "./components/AuthFile/ForgotPassword";
import AfterForgotPass from "./components/AuthFile/AfterForgotPass";
import ResetPassword from "./components/AuthFile/ResetPassword";
import  { Toaster } from "react-hot-toast";
import PrivacyPolicy from "./components/Pages/PrivacyPolicy";
import Navbar from "./components/Homepage/Navbar";
import InterviewStartPage from "./components/Pages/InterviewStartPage";
import Footer from "./components/Homepage/Footer";
import Interview from "./components/Pages/Interview";
import AfterSubmitInterview from "./components/Pages/AfterSubmitInterview";
import History from "./components/Pages/History";
import HistoryStat from "./components/Pages/HistoryStat";
import CodeStart from "./components/Pages/CodingPages/CodeStart";
import StartCodingInterview from "./components/Pages/CodingPages/StartCodingInterview";
import CodeHistory from "./components/Pages/CodingPages/codeHistory";
import MainHistoryPage from "./components/Pages/MainHistoryPage";
import CodingRoundAnalysis from "./components/Pages/CodingPages/CodingRoundAnalysis";
import CodeHistoryAnalysis from "./components/Pages/CodingPages/CodeHistoryAnalysis";
import Payment from "./components/PaymentPage/Payment";

const ProtectedRoutes = ({ children }) => {
  const { isAuthenticated, user } = userAuthStore();
  if (!isAuthenticated) {
    return (
      <div className="relative min-h-[60vh]">
        {/* Background page */}
        <div className="pointer-events-none select-none blur-[3px]">
          {children}
        </div>

        {/* Login overlay */}
        <div className="fixed inset-0 z-1000 flex items-center justify-center overflow-hidden bg-black/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md">
            <Login />
          </div>
        </div>
      </div>
    );
  }
  if (!user?.isVerified) {
    return <Navigate to="/verify-email" replace />;
  }
 
  

  return children;
};

const RedirectAuthenticatedUser = ({ children }) => {
  const { isAuthenticated, user } = userAuthStore();
  if (isAuthenticated && user?.isVerified) {
    return <Navigate to="/" replace />;
  }
  return children;
};

const VerifyEmailRoute = ({ children }) => {
  const { isAuthenticated, user } = userAuthStore();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user?.isVerified) {
    return <Navigate to="/" replace />;
  }

  return children;
};

const App = () => {
  const { checkAuth, user, isAuthenticated, isCheckingAuth } = userAuthStore();
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);
  if (isCheckingAuth)
    return (
      <div className="w-full min-h-screen bg-[#F0EBE3] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-green-800 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  return (
    <>
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{
          duration: 3000,
          style: {
            background: "#020617",
            color: "#e5e7eb",
            border: "1px solid #7c3aed",
          },
        }}
      />
      <div className="bg-[#F0EBE3]">
        <div className="sticky top-0 z-50 shadow-xs ">
          <Navbar />
        </div>
        <Routes>
          <Route
            path="/login"
            element={
              <RedirectAuthenticatedUser>
                <Login />
              </RedirectAuthenticatedUser>
            }
          />
          <Route
            path="/signup"
            element={
              <RedirectAuthenticatedUser>
                <Signup />
              </RedirectAuthenticatedUser>
            }
          />
          <Route
            path="/verify-email"
            element={
              <VerifyEmailRoute>
                <VerifyEmail />
              </VerifyEmailRoute>
            }
          />

          <Route path="/" element={<Home />} />
          <Route path="/history" element={<ProtectedRoutes>
            <History/>
          </ProtectedRoutes>} />
          <Route path="/historyStats/:hisId" element={<HistoryStat />} />
          <Route
            path="forgot-password"
            element={
              <RedirectAuthenticatedUser>
                <ForgotPassword />
              </RedirectAuthenticatedUser>
            }
          />
          <Route
            path="after-forgotPass"
            element={
              <RedirectAuthenticatedUser>
                <AfterForgotPass />
              </RedirectAuthenticatedUser>
            }
          />
          <Route
            path="/reset-password/:token"
            element={
              <RedirectAuthenticatedUser>
                <ResetPassword />
              </RedirectAuthenticatedUser>
            }
          />
          <Route
            path="/startInterview"
            element={
                <InterviewStartPage/>
            }
          />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/interview" element={<ProtectedRoutes>
            <Interview />
          </ProtectedRoutes>} />
          <Route path="/evaluation" element={<ProtectedRoutes>
            <AfterSubmitInterview />
          </ProtectedRoutes>} />
          <Route path="/code" element={
            <CodeStart/>
         } />
          <Route path="/startCode/:id" element={<ProtectedRoutes>
            <StartCodingInterview />
          </ProtectedRoutes>} />
          <Route path="/codeHistory" element={<ProtectedRoutes>
            <CodeHistory/>
          </ProtectedRoutes>}/>
          <Route path="/historymain" element={<ProtectedRoutes>
            <MainHistoryPage/>
          </ProtectedRoutes>}/>

          <Route path="/code/:id/analysis" element={<ProtectedRoutes>
            <CodingRoundAnalysis />
          </ProtectedRoutes>} />
          <Route path = "/code/:id/history" element={<ProtectedRoutes>
            <CodeHistoryAnalysis/>
          </ProtectedRoutes>}/>
          <Route path="/payment-pricing" element={<ProtectedRoutes>
            <Payment/>
          </ProtectedRoutes>}/>
        </Routes>
        <div>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default App;
