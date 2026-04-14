import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import dotenv from "dotenv";
import User from "../models/User.js"; // Adjust path if needed

dotenv.config();

// passport setup
const googleClientID = process.env.GOOGLE_CLIENT_ID || process.env.CLIENT_ID || process.env.clientid;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET || process.env.CLIENT_SECRET || process.env.clientsecret;
const googleCallbackURL = process.env.GOOGLE_CALLBACK_URL || process.env.googleCallbackURL || "http://localhost:5000/api/auth/google/callback";
const googleOAuthConfigured = Boolean(googleClientID && googleClientSecret);

console.log("Google OAuth config:", {
  clientID: googleClientID ? "set" : "missing",
  callbackURL: googleCallbackURL,
  configured: googleOAuthConfigured,
});

if (!googleOAuthConfigured) {
    console.warn("Google OAuth credentials are missing. Passport Google strategy will not be initialized.");
} else {
    passport.use(new GoogleStrategy(
        {
            clientID: googleClientID,
            clientSecret: googleClientSecret,
            callbackURL: googleCallbackURL,
        },
        async (accessToken, refreshToken, profile, done) => {
            try {
                let user = await User.findOne({ googleId: profile.id });
                if (!user) {
                    user = await User.create({
                        googleId: profile.id,
                        name: profile.displayName,
                        email: profile.emails[0].value,
                        profilePicture: profile.photos[0].value,
                    });
                    await user.save();
                }
                return done(null, user);
            } catch (error) {
                return done(error, null);
            }
        }
    ));
}

passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
    const user = await User.findById(id);
    done(null, user);
});

export const googleAuthConfigured = googleOAuthConfigured;
export default passport;