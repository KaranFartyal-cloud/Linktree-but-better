import express from "express";
import isAuthenticated from "../middleware/auth.js";

const router = express.Router();


// ======================================
// ADD LINK
// ======================================

router.post("/links", isAuthenticated, async (req, res) => {

  try {

    const {
      title,
      url,
      icon,
    } = req.body;

    req.user.links.push({
      title,
      url,
      icon: icon || "link",
      order: req.user.links.length,
      enabled: true,
    });

    await req.user.save();

    res.status(201).json({
      message: "Link added",
      links: req.user.links,
    });

  } catch (error) {

    res.status(500).json({
      message: "Failed to add link",
    });

  }

});


// ======================================
// UPDATE DESIGN
// ======================================

router.patch(
  "/design",
  isAuthenticated,
  async (req, res) => {

    try {

      req.user.design = {
        ...req.user.design.toObject(),
        ...req.body,
      };

      await req.user.save();

      res.json({
        message: "Design updated",
        design: req.user.design,
      });

    } catch (error) {

      console.error(error);

      res.status(500).json({
        message: "Failed to update design",
      });

    }

  }
);


export default router;