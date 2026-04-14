import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/connectDB.js"; 
import urlRoutes from "./Routes/UrlRoutes.js"; 
import authRoutes from "./Routes/authRoutes.js"; 
import session from "express-session";
import passport from "./Passport/Passport.js";


// Load env variables
dotenv.config();

const app = express();

// Middleware
const SESSION_SECRET = process.env.SESSION_SECRET || "dev-session-secret";

app.use(express.json());
app.use(cors());

app.use(session({
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
}));

app.use(passport.initialize()); 
app.use(passport.session()); 

app.use("/api/urls", urlRoutes);
app.use("/api/auth", authRoutes); 

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Port
const PORT = process.env.PORT || 5000;

// Start server after DB connection
const startServer = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer().catch((error) => {
  console.error("SERVER START FAILED", error);
});