// import React, { useEffect, useState, useContext, useRef } from "react";
// import api from "../api";
// import CreatePost from "../components/CreatePost";
// import PostCard from "../components/PostCard";
// import { AuthContext } from "../contexts/AuthContext";
// import { Box, Typography, Button, IconButton } from "@mui/material";
// import { io } from "socket.io-client";
// import AccountCircleIcon from "@mui/icons-material/AccountCircle";
// import { useNavigate } from "react-router-dom";
// export default function Feed() {
//   const navigate = useNavigate();
//   const { logout } = useContext(AuthContext);
//   const [posts, setPosts] = useState([]);
//   const [page, setPage] = useState(1);
//   const socketRef = useRef();

//   useEffect(() => {
//     fetchPosts(1);
//     socketRef.current = io(import.meta.env.VITE_SOCKET_URL);
//     const socket = socketRef.current;

//     socket.on("new-post", (post) => setPosts((prev) => [post, ...prev]));
//     socket.on("post-updated", (post) =>
//       setPosts((prev) => prev.map((p) => (p._id === post._id ? post : p)))
//     );

//     return () => socket.disconnect();
//   }, []);

//   async function fetchPosts(pg = 1) {
//     try {
//       const res = await api.get(`/posts?page=${pg}&limit=10`);
//       if (pg === 1) setPosts(res.data.posts);
//       else setPosts((prev) => [...prev, ...res.data.posts]);
//       setPage(pg);
//     } catch (err) {
//       console.error(err);
//     }
//   }

//   return (
//     <Box>
//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           mb: 2,
//         }}
//       >
//         <Typography variant="h6">Social Feed</Typography>
//         <Box sx={{ display: "flex", gap: 1 }}>
//           <IconButton onClick={() => navigate("/profile")}>
//             <AccountCircleIcon />
//           </IconButton>
//           <Button onClick={logout}>Logout</Button>
//         </Box>
//       </Box>

//       <CreatePost onCreated={(post) => setPosts((prev) => [post, ...prev])} />

//       <Box sx={{ mt: 2, display: "grid", gap: 2 }}>
//         {posts
//           .filter(Boolean) // ✅ removes any null/undefined posts
//           .map((p) => (
//             <PostCard key={p._id} post={p} />
//           ))}
//       </Box>

//       <Box sx={{ textAlign: "center", mt: 2 }}>
//         <Button variant="outlined" onClick={() => fetchPosts(page + 1)}>
//           Load more
//         </Button>
//       </Box>
//     </Box>
//   );
// }
import React, { useEffect, useState, useContext } from "react";
import api from "../api";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";
import { AuthContext } from "../contexts/AuthContext";
import {
  Box,
  Typography,
  Button,
  IconButton,
  AppBar,
  Toolbar,
  Container,
} from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { useNavigate } from "react-router-dom";

export default function Feed() {
  const navigate = useNavigate();
  const { logout } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchPosts(1);
  }, []);

  async function fetchPosts(pg = 1) {
    try {
      const res = await api.get(`/posts?page=${pg}&limit=10`);
      if (pg === 1) setPosts(res.data.posts);
      else setPosts((prev) => [...prev, ...res.data.posts]);
      setPage(pg);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <Box sx={{ backgroundColor: "#f4f6f8", minHeight: "100vh" }}>
      <AppBar position="sticky" color="primary" elevation={3}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography variant="h6" fontWeight="bold">
            Social Feed
          </Typography>
          <Box>
            <IconButton onClick={() => navigate("/profile")} color="inherit">
              <AccountCircleIcon />
            </IconButton>
            <Button color="inherit" onClick={logout}>
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Container maxWidth="sm" sx={{ py: 3 }}>
        <CreatePost onCreated={(post) => setPosts((prev) => [post, ...prev])} />

        <Box sx={{ mt: 3, display: "grid", gap: 3 }}>
          {posts.filter(Boolean).map((p) => (
            <PostCard key={p._id} post={p} />
          ))}
        </Box>

        <Box sx={{ textAlign: "center", mt: 3 }}>
          <Button variant="outlined" onClick={() => fetchPosts(page + 1)}>
            Load more
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
