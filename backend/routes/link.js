import express from "express";

import isAuthenticated from "../middleware/auth.js";

import {
  addLink,
  getLinks,
  updateLink,
  deleteLink,
} from "../controllers/linkController.js";

const router = express.Router();

// Get user's links
router.get("/", isAuthenticated, getLinks);

// Add link
router.post("/", isAuthenticated, addLink);

// Update link
router.patch("/:linkId", isAuthenticated, updateLink);

// Delete link
router.delete("/:linkId", isAuthenticated, deleteLink);

export default router;
