// import React, { useState, useContext } from "react";
// import { TextField, Button, Typography, Box } from "@mui/material";
// import api from "../api";
// import { AuthContext } from "../contexts/AuthContext";
// import { useNavigate, Link } from "react-router-dom";

// export default function Signup() {
//   const [form, setForm] = useState({});
//   const { login } = useContext(AuthContext);
//   const navigate = useNavigate();
//   const [err, setErr] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setErr("");
//     try {
//       const res = await api.post("/auth/signup", form);
//       login(res.data.token, res.data.user);
//       navigate("/");
//     } catch (error) {
//       setErr(error?.response?.data?.message || "Signup failed");
//     }
//   };

//   return (
//     <Box
//       component="form"
//       onSubmit={handleSubmit}
//       sx={{ display: "grid", gap: 2 }}
//     >
//       <Typography variant="h5">Sign up</Typography>
//       <TextField
//         label="Username"
//         required
//         onChange={(e) => setForm({ ...form, username: e.target.value })}
//       />
//       <TextField
//         label="Email"
//         required
//         onChange={(e) => setForm({ ...form, email: e.target.value })}
//       />
//       <TextField
//         label="Password"
//         type="password"
//         required
//         onChange={(e) => setForm({ ...form, password: e.target.value })}
//       />
//       <Button variant="contained" type="submit">
//         Create account
//       </Button>
//       <Typography variant="body2">
//         Already have an account? <Link to="/login">Log in</Link>
//       </Typography>
//       {err && <Typography color="error">{err}</Typography>}
//     </Box>
//   );
// }
import React, { useState, useContext } from "react";
import {
  TextField,
  Button,
  Typography,
  Box,
  Paper,
  Divider,
} from "@mui/material";
import api from "../api";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({});
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [err, setErr] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const res = await api.post("/auth/signup", form);
      login(res.data.token, res.data.user);
      navigate("/");
    } catch (error) {
      setErr(error?.response?.data?.message || "Signup failed");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%)",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 4,
          width: "100%",
          maxWidth: 400,
          borderRadius: 3,
          backdropFilter: "blur(6px)",
        }}
      >
        <Typography variant="h5" align="center" fontWeight="bold" gutterBottom>
          Create Account
        </Typography>
        <Divider sx={{ mb: 3 }} />

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "grid", gap: 2 }}
        >
          <TextField
            label="Username"
            required
            fullWidth
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />
          <TextField
            label="Email"
            type="email"
            required
            fullWidth
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <TextField
            label="Password"
            type="password"
            required
            fullWidth
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <Button
            variant="contained"
            type="submit"
            size="large"
            sx={{ mt: 1, borderRadius: 2 }}
          >
            Sign Up
          </Button>
          {err && <Typography color="error">{err}</Typography>}
          <Typography variant="body2" align="center">
            Already have an account?{" "}
            <Link
              to="/login"
              style={{ textDecoration: "none", color: "#1976d2" }}
            >
              Log in
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}
