import { useNavigate } from "react-router-dom";
import { Box, Button, Card, CardContent, Stack, Typography } from "@mui/material";

const Signup = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #fb7185 0%, #f97316 100%)",
      }}
    >
      <Card sx={{ width: 380, borderRadius: 4, boxShadow: "0px 15px 40px rgba(0,0,0,0.25)", p: 2 }}>
        <CardContent>
          <Stack spacing={2} alignItems="center">
            <Typography variant="h5" fontWeight="bold">
              Create an Account
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center" }}>
              Signup is handled through local credentials. Enter your name and email on the login page to continue.
            </Typography>
            <Button variant="contained" fullWidth onClick={() => navigate("/login")}>Continue to login</Button>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Signup;