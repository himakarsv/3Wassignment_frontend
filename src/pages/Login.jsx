// import React, { useState, useContext } from "react";
// import { TextField, Button, Typography, Box } from "@mui/material";
// import api from "../api";
// import { AuthContext } from "../contexts/AuthContext";
// import { useNavigate, Link } from "react-router-dom";

// export default function Login() {
//   const [form, setForm] = useState({});
//   const { login } = useContext(AuthContext);
//   const navigate = useNavigate();
//   const [err, setErr] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setErr("");
//     try {
//       const res = await api.post("/auth/login", form);
//       login(res.data.token, res.data.user);
//       navigate("/");
//     } catch (error) {
//       setErr(error?.response?.data?.message || "Login failed");
//     }
//   };

//   return (
//     <Box
//       component="form"
//       onSubmit={handleSubmit}
//       sx={{ display: "grid", gap: 2 }}
//     >
//       <Typography variant="h5">Log in</Typography>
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
//         Log in
//       </Button>
//       <Typography variant="body2">
//         No account? <Link to="/signup">Sign up</Link>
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

export default function Login() {
  const [form, setForm] = useState({});
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [err, setErr] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const res = await api.post("/auth/login", form);
      login(res.data.token, res.data.user);
      navigate("/");
    } catch (error) {
      setErr(error?.response?.data?.message || "Login failed");
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(120deg, #89f7fe 0%, #66a6ff 100%)",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 4,
          width: "100%",
          maxWidth: 400,
          borderRadius: 3,
        }}
      >
        <Typography variant="h5" align="center" fontWeight="bold" gutterBottom>
          Welcome Back
        </Typography>
        <Divider sx={{ mb: 3 }} />

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "grid", gap: 2 }}
        >
          <TextField
            label="Email"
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
            Log In
          </Button>
          {err && <Typography color="error">{err}</Typography>}
          <Typography variant="body2" align="center">
            Don’t have an account?{" "}
            <Link
              to="/signup"
              style={{ textDecoration: "none", color: "#1976d2" }}
            >
              Sign up
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}
