import React, { useState } from "react";
import { Box, TextField, Button } from "@mui/material";
import api from "../api";

export default function CreatePost({ onCreated }) {
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content && !image) return alert("Add text or image");
    setLoading(true);
    try {
      const form = new FormData();
      form.append("content", content);
      if (image) form.append("image", image);
      await api.post("/posts", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setContent("");
      setImage(null);
      // ❌ Remove manual "onCreated" update — socket will auto-refresh the feed
    } catch (err) {
      console.error(err);
      alert("Create post failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ display: "grid", gap: 1 }}
    >
      <TextField
        multiline
        minRows={2}
        placeholder="What's happening?"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setImage(e.target.files[0])}
      />
      <Button variant="contained" type="submit" disabled={loading}>
        {loading ? "Posting..." : "Post"}
      </Button>
    </Box>
  );
}
