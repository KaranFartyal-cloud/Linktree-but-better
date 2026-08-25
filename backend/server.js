import "dotenv/config";

import express from "express";
import cors from "cors";
import session from "express-session";
import MongoStore from "connect-mongo";
import passport from "passport";
import connectDB from "./config/db.js";
import "./config/passport.js";
import authRoutes from "./routes/auth.js";
import designRoutes from "./routes/design.js";
import linkRoutes from "./routes/link.js";

const app = express();

// ======================================
// DATABASE
// ======================================

await connectDB();

// ======================================
// MIDDLEWARE
// ======================================

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// ======================================
// SESSION
// ======================================

app.use(
  session({
    secret: process.env.SESSION_SECRET,

    resave: false,

    saveUninitialized: false,

    store: MongoStore.create({
      mongoUrl: process.env.MONGO_URI,
    }),

    cookie: {
      httpOnly: true,

      maxAge: 1000 * 60 * 60 * 24 * 7,

      // For localhost development
      secure: false,

      sameSite: "lax",
    },
  }),
);

// ======================================
// PASSPORT
// ======================================

app.use(passport.initialize());

app.use(passport.session());

// ======================================
// ROUTES
// ======================================

app.use("/api/auth", authRoutes);
app.use("/api/user/design", designRoutes);
app.use("/api/user/links", linkRoutes);

// ======================================
// TEST
// ======================================

app.get("/", (req, res) => {
  res.json({
    message: "Linktree API running",
  });
});

// ======================================
// SERVER
// ======================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
