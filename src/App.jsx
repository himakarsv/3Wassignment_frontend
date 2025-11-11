import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"; // ✅ make sure this exists
import { Container } from "@mui/material";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Feed from "./pages/Feed";
import { AuthContext } from "./contexts/AuthContext";
import Profile from "./pages/Profile";
// ✅ PrivateRoute: blocks access to Feed if not logged in
function PrivateRoute({ children }) {
  const { user } = React.useContext(AuthContext);
  return user ? children : <Navigate to="/login" />;
}

// ✅ GuestRoute: blocks access to login/signup if already logged in
function GuestRoute({ children }) {
  const { user } = React.useContext(AuthContext);
  return user ? <Navigate to="/" /> : children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Container maxWidth="sm" sx={{ pt: 3 }}>
        <Routes>
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Feed />
              </PrivateRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            }
          />

          <Route
            path="/login"
            element={
              <GuestRoute>
                <Login />
              </GuestRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <GuestRoute>
                <Signup />
              </GuestRoute>
            }
          />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}
