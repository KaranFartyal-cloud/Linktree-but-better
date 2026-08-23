import express from "express";
import passport from "passport";
import bcrypt from "bcrypt";

import User from "../models/User.js";

const router = express.Router();

// ======================================
// LOCAL SIGNUP
// ======================================

router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const normalizedEmail = email.toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Account already exists. Please login.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      authProvider: "local",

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

    // Automatically login after signup
    req.login(user, (error) => {
      if (error) {
        return res.status(500).json({
          message: "Login failed after signup",
        });
      }

      console.log("account created");

      return res.status(201).json({
        message: "Account created",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      });
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
});

// ======================================
// LOCAL LOGIN
// ======================================

router.post(
  "/login",

  passport.authenticate("local"),

  (req, res) => {
    console.log("accound login");

    res.json({
      message: "Login successful",

      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        authProvider: req.user.authProvider,
      },
    });
  },
);

// ======================================
// GOOGLE LOGIN
// ======================================

router.get(
  "/google",

  passport.authenticate("google", {
    scope: ["profile", "email"],
  }),
);

// ======================================
// GOOGLE CALLBACK
// ======================================

router.get(
  "/google/callback",

  passport.authenticate("google", {
    failureRedirect: `${process.env.CLIENT_URL}/login`,
  }),

  (req, res) => {
    res.redirect(`${process.env.CLIENT_URL}/admin`);
  },
);

// ======================================
// CURRENT USER
// ======================================

router.get("/me", (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({
      message: "Not authenticated",
    });
  }

  res.json({
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      authProvider: req.user.authProvider,
      links: req.user.links,
      design: req.user.design,
    },
  });
});

// ======================================
// LOGOUT
// ======================================

router.post("/logout", (req, res) => {
  req.logout((error) => {
    if (error) {
      return res.status(500).json({
        message: "Logout failed",
      });
    }

    req.session.destroy((error) => {
      if (error) {
        return res.status(500).json({
          message: "Session destruction failed",
        });
      }

      res.clearCookie("connect.sid");

      res.json({
        message: "Logged out successfully",
      });
    });
  });
});

export default router;
