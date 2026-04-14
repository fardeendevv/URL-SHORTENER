import passport from "passport";
import dotenv from "dotenv";
import User from "../models/User.js"; // Adjust path if needed

dotenv.config();

passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
    const user = await User.findById(id);
    done(null, user);
});

export const googleAuthConfigured = false;
export default passport;