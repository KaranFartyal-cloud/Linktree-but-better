import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import bcrypt from "bcrypt";
import User from "../models/User.js";

// ============================
// SERIALIZE USER
// ============================

passport.serializeUser((user, done) => {
  done(null, user.id);
});

// ============================
// DESERIALIZE USER
// ============================

passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);

    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

// ============================
// LOCAL STRATEGY
// ============================

passport.use(
  new LocalStrategy(
    {
      usernameField: "email",
      passwordField: "password",
    },

    async (email, password, done) => {
      try {
        const user = await User.findOne({
          email: email.toLowerCase(),
        }).select("+password");

        if (!user) {
          return done(null, false, {
            message: "Invalid email or password",
          });
        }

        // Google account has no password
        if (!user.password) {
          return done(null, false, {
            message: "This account uses Google login.",
          });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
          return done(null, false, {
            message: "Invalid email or password",
          });
        }

        return done(null, user);
      } catch (error) {
        return done(error);
      }
    },
  ),
);

// ============================
// GOOGLE STRATEGY
// ============================

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },

    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails?.[0]?.value?.toLowerCase();

        if (!email) {
          return done(null, false, {
            message: "Google account has no email.",
          });
        }

        let user = await User.findOne({ email }).select("+password");

        // ==========================================
        // EXISTING ACCOUNT
        // ==========================================

        if (user) {
          // If local account exists,
          // convert it to Google account.
          user.authProvider = "google";
          user.googleId = profile.id;

          // IMPORTANT:
          // remove password
          user.password = undefined;

          // Update name if necessary
          if (!user.name) {
            user.name = profile.displayName;
          }

          await user.save();

          console.log("account is already there");

          return done(null, user);
        }

        // ==========================================
        // NEW GOOGLE ACCOUNT
        // ==========================================

        user = await User.create({
          name: profile.displayName,
          email,
          authProvider: "google",
          googleId: profile.id,

          // NO PASSWORD
          links: [],

          design: {
            theme: "default",
            background: {
              type: "color",
              value: "#ffffff",
            },
            textColor: "#000000",
            buttonStyle: "rounded",
            font: "Inter",
          },
        });

        console.log("account saved");

        return done(null, user);
      } catch (error) {
        console.error(error);
        return done(error);
      }
    },
  ),
);

export default passport;
