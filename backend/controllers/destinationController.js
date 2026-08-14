const Destination = require("../models/Destination");
const { resolvePlaceImage } = require("../utils/imageHelper");

// Create Destination - ADMIN only
const createDestination = async (req, res) => {
  try {
    const {
      name,
      city,
      description,
      image,
      category,
      location,
      bestTimeToVisit,
      rating,
    } = req.body;

    // Check required fields
    if (!name || !city || !description || !category) {
      return res.status(400).json({
        message: "Name, city, description and category are required",
      });
    }

    const finalImage = resolvePlaceImage({ name, city, image });

    const destination = await Destination.create({
      name,
      city,
      description,
      image: finalImage,
      category,
      location,
      bestTimeToVisit,
      rating,
    });

    return res.status(201).json({
      message: "Destination created successfully",
      destination,
    });
  } catch (error) {
    console.error("Create Destination Error:", error.message);

    return res.status(500).json({
      message: "Server error",
    });
  }
};

// Get all destinations
const getAllDestinations = async (req, res) => {
  try {
    const destinations = await Destination.find({ isActive: true });

    return res.status(200).json({
      message: "Destinations fetched successfully",
      count: destinations.length,
      destinations,
    });
  } catch (error) {
    console.error("Get Destinations Error:", error.message);

    return res.status(500).json({
      message: "Server error",
    });
  }
};

// Get destination by ID
const getDestinationById = async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);

    if (!destination || !destination.isActive) {
      return res.status(404).json({
        message: "Destination not found",
      });
    }

    return res.status(200).json({
      message: "Destination fetched successfully",
      destination,
    });
  } catch (error) {
    return res.status(400).json({
      message: "Invalid destination ID",
    });
  }
};

// Update destination - ADMIN only
const updateDestination = async (req, res) => {
  try {
    const destination = await Destination.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!destination) {
      return res.status(404).json({
        message: "Destination not found",
      });
    }

    return res.status(200).json({
      message: "Destination updated successfully",
      destination,
    });
  } catch (error) {
    console.error("Update Destination Error:", error.message);

    return res.status(400).json({
      message: "Invalid destination data or ID",
    });
  }
};


// Delete destination - ADMIN only
const deleteDestination = async (req, res) => {
  try {
    const destination = await Destination.findByIdAndDelete(
      req.params.id
    );

    if (!destination) {
      return res.status(404).json({
        message: "Destination not found",
      });
    }

    return res.status(200).json({
      message: "Destination deleted successfully",
    });
  } catch (error) {
    console.error("Delete Destination Error:", error.message);

    return res.status(400).json({
      message: "Invalid destination ID",
    });
  }
};

module.exports = {
  createDestination,
  getAllDestinations,
  getDestinationById,
  updateDestination,
  deleteDestination,
};