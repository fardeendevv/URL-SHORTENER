import express from "express";
import passport, { googleAuthConfigured } from "../Passport/Passport.js";
import User from "../models/User.js";
const router = express.Router();

const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

// Routes Setup
router.get("/google", (req, res) => {
    res.status(501).json({ error: "Google login is disabled. Use local login with name and email." });
});

router.post("/login", async (req, res, next) => {
    try {
        const { name, email } = req.body;

        if (!name || !email) {
            return res.status(400).json({ error: "Name and email are required." });
        }

        let user = await User.findOne({ email });

        if (!user) {
            user = await User.create({
                googleId: `local-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`,
                name,
                email,
                profilePicture: "",
            });
        }

        req.login(user, (err) => {
            if (err) {
                return next(err);
            }

            return res.json({
                id: user.id,
                googleId: user.googleId,
                displayName: user.name,
                email: user.email,
                photo: user.profilePicture,
            });
        });
    } catch (error) {
        next(error);
    }
});

// logout functionality
router.get("/logout", (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        res.redirect(`${FRONTEND_URL}/login`);
    });
});

router.get("/user", (req, res) => {
    if (!req.user) {
        return res.json(null);
    }

    const { id, googleId, name, email, profilePicture } = req.user;
    return res.json({
        id,
        googleId,
        displayName: name,
        email,
        photo: profilePicture,
    });
});

export default router;