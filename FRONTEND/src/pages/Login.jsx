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

import { useContext } from "react";
import { AuthContext } from "../context/context.jsx";

import {
  Box,
  Button,
  Typography,
  Card,
  CardContent,
  Avatar,
  Stack,
  Divider,
} from "@mui/material";

import GoogleIcon from "@mui/icons-material/Google";

const Login = () => {
  const { user } = useContext(AuthContext);

  const handleLogin = () => {
    window.location.href = "http://localhost:5000/api/auth/google";
  };

  const handleLogout = () => {
    window.location.href = "http://localhost:5000/api/auth/logout";
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      }}
    >
      <Card
        sx={{
          width: 380,
          borderRadius: 4,
          boxShadow: "0px 15px 40px rgba(0,0,0,0.25)",
          textAlign: "center",
          p: 2,
        }}
      >
        <CardContent>
          {!user ? (
            <Stack spacing={3} alignItems="center">
              <Typography variant="h5" fontWeight="bold">
                Welcome Back 👋
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Sign in to continue to your account
              </Typography>

              <Divider sx={{ width: "100%" }} />

              <Button
                variant="contained"
                startIcon={<GoogleIcon />}
                onClick={handleLogin}
                sx={{
                  backgroundColor: "#db4437",
                  padding: "10px 20px",
                  fontWeight: "bold",
                  borderRadius: 3,
                  textTransform: "none",
                  "&:hover": {
                    backgroundColor: "#c1351d",
                  },
                }}
                fullWidth
              >
                Login with Google
              </Button>
            </Stack>
          ) : (
            <Stack spacing={2} alignItems="center">
              <Avatar
                src={user.photo}
                sx={{ width: 80, height: 80, boxShadow: 3 }}
              />

              <Typography variant="h6">
                Welcome, {user.displayName}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                You are successfully logged in
              </Typography>

              <Divider sx={{ width: "100%" }} />

              <Button
                variant="outlined"
                color="error"
                onClick={handleLogout}
                sx={{
                  borderRadius: 3,
                  textTransform: "none",
                  fontWeight: "bold",
                }}
                fullWidth
              >
                Logout
              </Button>
            </Stack>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default Login;
