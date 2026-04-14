import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/connectDB.js"; 
import urlRoutes from "./Routes/UrlRoutes.js"; 
// import authRoutes from "./Routes/authRoutes.js"; 
// import session from "express-session";
// import passport from "./Passport/Passport.js";


// Load env variables
dotenv.config();

const app = express();

// Middleware
const SESSION_SECRET = process.env.SESSION_SECRET || "dev-session-secret";

const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5174";
const allowedOrigins = [
    FRONTEND_URL,
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5177",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
];

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("CORS policy: origin not allowed"));
        }
    },
    credentials: true,
}));

// app.set("trust proxy", 1);

// app.use(session({
//     secret: SESSION_SECRET,
//     resave: false,
//     saveUninitialized: false,
//     cookie: {
//         secure: process.env.NODE_ENV === "production",
//         httpOnly: true,
//         sameSite: "none",
//         maxAge: 1000 * 60 * 60 * 24, // 1 day
//     },
// }));

// app.use(passport.initialize());
// app.use(passport.session()); 

app.use("/api/urls", urlRoutes);
// app.use("/api/auth", authRoutes); 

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