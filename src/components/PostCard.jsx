import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardContent,
  CardActions,
  IconButton,
  Typography,
  Avatar,
  Box,
  TextField,
  Button,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ChatBubbleIcon from "@mui/icons-material/ChatBubble";
import api from "../api";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { AuthContext } from "../contexts/AuthContext";

export default function PostCard({ post }) {
  const [p, setP] = useState(post);
  const [commentText, setCommentText] = useState("");
  const [commenting, setCommenting] = useState(false);
  const { user } = React.useContext(AuthContext);
  if (!p) return null;
  const isOwner = user && user.id === p.authorId; // match post owner

  const toggleLike = async () => {
    try {
      const res = await api.post(`/posts/${p._id}/like`);
      setP(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const submitComment = async () => {
    if (!commentText.trim()) return;
    setCommenting(true);
    try {
      const res = await api.post(`/posts/${p._id}/comment`, {
        text: commentText,
      });
      setP(res.data);
      setCommentText("");
    } catch (err) {
      console.error(err);
    } finally {
      setCommenting(false);
    }
  };
  const handleDelete = async (postId) => {
    if (!window.confirm("Delete this post?")) return;
    try {
      await api.delete(`/posts/${postId}`);
      // Optional: remove immediately from feed
      setP(null);
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  const handleEdit = async (post) => {
    const newText = prompt("Edit post text:", post.content);
    if (newText === null) return;
    try {
      const res = await api.put(`/posts/${post._id}`, { content: newText });
      setP(res.data);
    } catch (err) {
      console.error(err);
      alert("Edit failed");
    }
  };

  return (
    <Card
      elevation={3}
      sx={{
        borderRadius: 3,
        overflow: "hidden",
        backgroundColor: "#fff",
        boxShadow: "0px 2px 8px rgba(0,0,0,0.08)",
        transition: "transform 0.2s ease",
        "&:hover": { transform: "scale(1.01)" },
      }}
    >
      <CardHeader
        avatar={<Avatar>{p.authorName?.[0]?.toUpperCase()}</Avatar>}
        title={p.authorName}
        subheader={new Date(p.createdAt).toLocaleString()}
      />
      <CardContent>
        {p.content && (
          <Typography variant="body1" sx={{ whiteSpace: "pre-wrap" }}>
            {p.content}
          </Typography>
        )}
        {p.image && (
          <Box
            component="img"
            src={p.image}
            alt="post"
            sx={{ width: "100%", mt: 1, borderRadius: 1 }}
          />
        )}
      </CardContent>
      <CardActions>
        <IconButton onClick={toggleLike}>
          <FavoriteIcon
            color={
              p.likes?.includes?.(localStorage.getItem("userId"))
                ? "error"
                : "inherit"
            }
          />
        </IconButton>
        <Typography>{p.likes?.length || 0}</Typography>
        {isOwner && (
          <>
            <IconButton onClick={() => handleEdit(p)}>
              <EditIcon />
            </IconButton>
            <IconButton onClick={() => handleDelete(p._id)}>
              <DeleteIcon />
            </IconButton>
          </>
        )}
        <IconButton>
          <ChatBubbleIcon />
        </IconButton>
        <Typography>{p.comments?.length || 0}</Typography>
      </CardActions>

      <Box sx={{ p: 2 }}>
        <Box sx={{ display: "flex", gap: 1 }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Write a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
          />
          <Button
            variant="contained"
            size="small"
            onClick={submitComment}
            disabled={commenting}
          >
            Send
          </Button>
        </Box>

        {p.comments &&
          p.comments
            .slice(-3)
            .reverse()
            .map((c) => (
              <Box key={c._id} sx={{ mt: 1 }}>
                <Typography variant="subtitle2">{c.username}</Typography>
                <Typography variant="body2">{c.text}</Typography>
              </Box>
            ))}
      </Box>
    </Card>
  );
}
