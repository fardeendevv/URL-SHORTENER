// import { useContext } from "react";
// import { AuthContext } from "../context/context.jsx";

// const Login = () => {
//   const { user } = useContext(AuthContext);

//   const handleLogin = () => {
//     window.location.href = "http://localhost:5000/api/auth/google";
//   };

//   const handleLogout = () => {
//     window.location.href = "http://localhost:5000/api/auth/logout";
//   };

//   return (
//     <>
//       <div>
//         {user ? (
//           <div>
//             <h2>Welcome {user.displayName}</h2>
//             <img src={user.photo} alt="user avatar" />
//             <button onClick={handleLogout}>Logout</button>
//           </div>
//         ) : (
//           <button onClick={handleLogin}>Login With Google</button>
//         )}
//       </div>
//     </>
//   );
// };

// export default Login;

import { useContext, useState } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/context.jsx";

import {
  Box,
  Button,
  Typography,
  Card,
  CardContent,
  Stack,
  Divider,
  TextField,
  Alert,
} from "@mui/material";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

const Login = () => {
  const { user, isLoading, setUser } = useContext(AuthContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLocalLogin = async () => {
    setError("");
    if (!name.trim() || !email.trim()) {
      setError("Please enter both name and email to continue.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: name.trim(), email: email.trim() }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Unable to log in. Please try again.");
      }

      setUser(data);
    } catch (err) {
      setError(err.message || "Unable to log in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (isLoading) {
    return (
      <Box
        sx={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#f4f6fb",
        }}
      >
        <Typography>Checking login status...</Typography>
      </Box>
    );
  }

  if (user) {
    return <Navigate to="/home" replace />;
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        p: 2,
      }}
    >
      <Card
        sx={{
          width: 380,
          borderRadius: 4,
          boxShadow: "0px 15px 40px rgba(0,0,0,0.25)",
          textAlign: "center",
          p: 3,
        }}
      >
        <CardContent>
          <Stack spacing={3} alignItems="center">
            <Typography variant="h5" fontWeight="bold">
              Welcome Back 👋
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Sign in to manage your URLs.
            </Typography>
            <TextField
              label="Name"
              fullWidth
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <TextField
              label="Email"
              fullWidth
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {error && <Alert severity="error" sx={{ width: "100%" }}>{error}</Alert>}
            <Button
              variant="contained"
              onClick={handleLocalLogin}
              disabled={loading}
              sx={{
                backgroundColor: "#2563eb",
                padding: "10px 20px",
                fontWeight: "bold",
                borderRadius: 3,
                textTransform: "none",
                width: "100%",
                "&:hover": {
                  backgroundColor: "#1d4ed8",
                },
              }}
            >
              {loading ? "Signing in..." : "Sign in"}
            </Button>
            <Divider sx={{ width: "100%" }}>
              <Typography variant="body2" color="text.secondary">
                Local login only
              </Typography>
            </Divider>
            <Typography variant="body2" color="text.secondary">
              Google login is disabled until valid OAuth credentials are configured.
            </Typography>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Login;
