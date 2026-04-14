import express from "express";
import passport, { googleAuthConfigured } from "../Passport/Passport.js";
const router = express.Router();

// Routes Setup 
if (!googleAuthConfigured) {
    router.get("/google", (req, res) => {
        res.status(500).json({ error: "Google OAuth is not configured. Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET." });
    });
} else {
    router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));
}

const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5177";

// setting our callback route

router.get("/google/callback", passport.authenticate("google", { failureRedirect: `${FRONTEND_URL}/login` }),
async (req, res) => {
    res.redirect(`${FRONTEND_URL}/home`); // Redirect to homepage or dashboard after successful login
});

// logout functionality

router.get("/logout", (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        res.redirect("http://localhost:5177/home"); // Redirect to homepage after logout
    });
});

router.get("/user", (req, res) => {
    res.json(req.user || null); // Return user data if logged in, otherwise return null
});

export default router;