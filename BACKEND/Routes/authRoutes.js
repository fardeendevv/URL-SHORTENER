import express from "express";
import passport from "passport";
const router = express.Router();

// Routes Setup 
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));

// setting our callback route

router.get("/google/callback", passport.authenticate("google", { failureRedirect: "/login" }),
async (req, res) => {
    res.redirect("http://localhost:5173/home"); // Redirect to homepage or dashboard after successful login
});

// logut functionality

router.get("/logout", (req, res) => {
    req.logout();
    res.redirect("http://localhost:5173"); // Redirect to homepage after logout
});

export default router;