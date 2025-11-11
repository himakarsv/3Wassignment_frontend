import React, { useEffect, useState, useContext } from "react";
import { Box, TextField, Button, Typography } from "@mui/material";
import api from "../api";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Profile() {
  const { user, logout } = useContext(AuthContext);
  const [profile, setProfile] = useState({});
  const [editMode, setEditMode] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await api.get("/auth/me");
      setProfile(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSave = async () => {
    try {
      await api.put("/auth/me", profile);
      setEditMode(false);
      alert("Profile updated");
    } catch (err) {
      console.error(err);
      alert("Failed to update profile");
    }
  };

  return (
    <Box sx={{ display: "grid", gap: 2 }}>
      <Typography variant="h5">Profile</Typography>

      <TextField
        label="Username"
        value={profile.username || ""}
        disabled={!editMode}
        onChange={(e) => setProfile({ ...profile, username: e.target.value })}
      />
      <TextField
        label="Email"
        value={profile.email || ""}
        disabled={!editMode}
        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
      />

      {!editMode ? (
        <Button variant="contained" onClick={() => setEditMode(true)}>
          Edit
        </Button>
      ) : (
        <Button variant="contained" onClick={handleSave}>
          Save
        </Button>
      )}

      <Button variant="outlined" color="error" onClick={logout}>
        Logout
      </Button>
      <Button onClick={() => navigate("/")}>Back to Feed</Button>
    </Box>
  );
}
