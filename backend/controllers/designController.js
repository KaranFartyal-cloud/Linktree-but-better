export const getDesign = async (req, res) => {
  try {
    res.status(200).json({
      design: req.user.design,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to get design",
    });
  }
};

export const updateDesign = async (req, res) => {
  try {
    const { theme, banner, background, textColor, buttonStyle, font } =
      req.body;

    if (theme !== undefined) {
      req.user.design.theme = theme;
    }

    if (banner !== undefined) {
      req.user.design.banner = banner;
    }

    if (background !== undefined) {
      req.user.design.background = background;
    }

    if (textColor !== undefined) {
      req.user.design.textColor = textColor;
    }

    if (buttonStyle !== undefined) {
      req.user.design.buttonStyle = buttonStyle;
    }

    if (font !== undefined) {
      req.user.design.font = font;
    }

    await req.user.save();

    res.status(200).json({
      message: "Design updated successfully",

      design: req.user.design,
    });
  } catch (error) {
    console.error("UPDATE DESIGN ERROR:", error);

    res.status(500).json({
      message: "Failed to update design",
    });
  }
};
