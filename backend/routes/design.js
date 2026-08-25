import express from "express";

import isAuthenticated from "../middleware/auth.js";

import { getDesign, updateDesign } from "../controllers/designController.js";

const router = express.Router();

router.get("/", isAuthenticated, getDesign);

router.patch("/", isAuthenticated, updateDesign);

export default router;
