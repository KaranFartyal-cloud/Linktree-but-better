// Add a new link
export const addLink = async (req, res) => {
  try {
    const { title, url, icon } = req.body;

    if (!title || !url) {
      return res.status(400).json({
        message: "Title and URL are required",
      });
    }

    const newLink = {
      title,
      url,
      icon: icon || "link",
      order: req.user.links.length,
      enabled: true,
    };

    req.user.links.push(newLink);

    await req.user.save();

    const createdLink = req.user.links[req.user.links.length - 1];

    res.status(201).json({
      message: "Link added successfully",
      link: createdLink,
    });
  } catch (error) {
    console.error("ADD LINK ERROR:", error);

    res.status(500).json({
      message: "Failed to add link",
    });
  }
};

// Get all links
export const getLinks = async (req, res) => {
  try {
    res.json({
      links: req.user.links,
    });
  } catch (error) {
    console.error("GET LINKS ERROR:", error);

    res.status(500).json({
      message: "Failed to get links",
    });
  }
};

// Update a link
export const updateLink = async (req, res) => {
  try {
    const { linkId } = req.params;

    const link = req.user.links.id(linkId);

    if (!link) {
      return res.status(404).json({
        message: "Link not found",
      });
    }

    const { title, url, icon, enabled } = req.body;

    if (title !== undefined) {
      link.title = title;
    }

    if (url !== undefined) {
      link.url = url;
    }

    if (icon !== undefined) {
      link.icon = icon;
    }

    if (enabled !== undefined) {
      link.enabled = enabled;
    }

    await req.user.save();

    res.json({
      message: "Link updated successfully",
      link,
    });
  } catch (error) {
    console.error("UPDATE LINK ERROR:", error);

    res.status(500).json({
      message: "Failed to update link",
    });
  }
};

// Delete a link
export const deleteLink = async (req, res) => {
  try {
    const { linkId } = req.params;

    const link = req.user.links.id(linkId);

    if (!link) {
      return res.status(404).json({
        message: "Link not found",
      });
    }

    link.deleteOne();

    await req.user.save();

    res.json({
      message: "Link deleted successfully",
    });
  } catch (error) {
    console.error("DELETE LINK ERROR:", error);

    res.status(500).json({
      message: "Failed to delete link",
    });
  }
};
