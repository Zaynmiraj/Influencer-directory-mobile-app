import { generateInfluencers } from "../utils/generateInfluencers.js";

// Generate influencers
const influencers = generateInfluencers();

// Get all influencers
export const getInfluencers = async (req, res) => {
  try {
    const {
      page = 1,
      pageSize = 20,
      q = "",
      name = "",
      platform = "",
      country = "",
      minFollowers = 0,
      category = "",
    } = req.query;

    // Filter influencers based on query params
    let filteredInfluencers = influencers;

    // If a 'q' search term is provided, filter by name or platform
    if (q) {
      filteredInfluencers = filteredInfluencers.filter(
        (influencer) =>
          influencer.name.toLowerCase().includes(q.toLowerCase()) ||
          influencer.platform.toLowerCase().includes(q.toLowerCase())
      );
    }

    // If a specific 'name' search term is provided, filter by name only
    if (name) {
      filteredInfluencers = filteredInfluencers.filter(
        (influencer) => influencer.name.toLowerCase() === name.toLowerCase()
      );
    }

    // Filter by platform if provided
    if (platform) {
      filteredInfluencers = filteredInfluencers.filter(
        (influencer) =>
          influencer.platform.toLowerCase() === platform.toLowerCase()
      );
    }

    // Filter by country if provided
    if (country) {
      filteredInfluencers = filteredInfluencers.filter(
        (influencer) =>
          influencer.country.toLowerCase() === country.toLowerCase()
      );
    }

    // Filter by category if provided
    if (category) {
      filteredInfluencers = filteredInfluencers.filter(
        (influencer) =>
          influencer.category.toLowerCase() === category.toLowerCase()
      );
    }

    // Filter by minimum followers if provided
    if (minFollowers) {
      filteredInfluencers = filteredInfluencers.filter(
        (influencer) => influencer.followers >= parseInt(minFollowers)
      );
    }

    // Pagination: slice the array based on page and pageSize
    const paginatedInfluencers = filteredInfluencers.slice(
      (page - 1) * pageSize,
      page * pageSize
    );

    // Send the paginated influencers list as a response
    res.json(paginatedInfluencers);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// Get influencer by id
export const getInfluencerById = async (req, res) => {
  try {
    const { id } = req.params;

    const influencer = influencers.find(
      (influencer) => influencer.id === parseInt(id)
    );
    if (!influencer) {
      return res.status(404).json({ message: "Influencer not found" });
    }
    res.json(influencer);
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

// Create new influencer
export const createInfluencer = async (req, res) => {
  try {
    const user = req.user;

    if (user.role !== "admin")
      return res.status(403).json({ message: "Forbidden" });

    const newInfluencer = { id: influencers.length + 1, ...req.body };
    influencers.push(newInfluencer);
    res.status(201).json({
      message: "Influencer created successfully",
      influencer: newInfluencer,
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

// Update influencer
export const updateInfluencer = async (req, res) => {
  try {
    const { id } = req.params;
    const user = req.user;

    if (user.role !== "admin" && user.role !== "admin")
      return res.status(403).json({ message: "Forbidden" });

    const influencer = influencers.find(
      (influencer) => influencer.id === parseInt(id)
    );
    if (!influencer)
      return res.status(404).json({ message: "Influencer not found" });

    Object.assign(influencer, req.body);
    return res.status(200).json({
      message: "Influencer updated successfully",
      influencer: influencer,
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

// Delete influencer
export const deleteInfluencer = async (req, res) => {
  try {
    const user = req.user;

    if (user.role !== "admin")
      return res.status(403).json({ message: "Forbidden" });

    const index = influencers.findIndex(
      (influencer) => influencer.id === parseInt(req.params.id)
    );
    if (index === -1)
      return res.status(404).json({ message: "Influencer not found" });

    influencers.splice(index, 1);

    return res.status(200).json({ message: "Influencer deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};
