const Package = require("../models/Package");
const Destination = require("../models/Destination");
const Hotel = require("../models/Hotel");
const { resolvePlaceImage } = require("../utils/imageHelper");

// Create Package - ADMIN only
const createPackage = async (req, res) => {
  try {
    const {
      title,
      destination,
      description,
      image,
      durationDays,
      durationNights,
      price,
      hotels,
      maxTravelers,
      availableSeats,
      included,
      excluded,
    } = req.body;

    // Check required fields
    if (
      !title ||
      !destination ||
      !description ||
      durationDays === undefined ||
      durationNights === undefined ||
      price === undefined ||
      !maxTravelers ||
      availableSeats === undefined
    ) {
      return res.status(400).json({
        message: "Required package fields are missing",
      });
    }

    // Check if destination exists
    const destinationExists = await Destination.findById(destination);

    if (!destinationExists) {
      return res.status(404).json({
        message: "Destination not found",
      });
    }

    // Check if available seats are valid
    if (availableSeats > maxTravelers) {
      return res.status(400).json({
        message: "Available seats cannot be greater than max travelers",
      });
    }

    // Validate hotels if hotels are provided
    if (hotels && hotels.length > 0) {
      const hotelCount = await Hotel.countDocuments({
        _id: { $in: hotels },
      });

      if (hotelCount !== hotels.length) {
        return res.status(404).json({
          message: "One or more hotels not found",
        });
      }
    }

    const finalImage = resolvePlaceImage({
      title,
      name: destinationExists.name,
      city: destinationExists.city,
      image,
    });

    // Create package
    const tourPackage = await Package.create({
      title,
      destination,
      description,
      image: finalImage,
      durationDays,
      durationNights,
      price,
      hotels,
      maxTravelers,
      availableSeats,
      included,
      excluded,
    });

    return res.status(201).json({
      message: "Package created successfully",
      package: tourPackage,
    });
  } catch (error) {
    console.error("Create Package Error:", error.message);

    return res.status(500).json({
      message: "Server error",
    });
  }
};

// Get All Packages
const getAllPackages = async (req, res) => {
  try {
    const filter = {};
    if (req.query.destination) {
      filter.destination = req.query.destination;
    }

    const packages = await Package.find(filter)
      .populate("destination")
      .populate("hotels")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Packages fetched successfully",
      count: packages.length,
      packages,
    });
  } catch (error) {
    console.error("Get Packages Error:", error.message);

    return res.status(500).json({
      message: "Server error",
    });
  }
};


// Get Single Package
// Get single package by ID
const getPackageById = async (req, res) => {
  try {
    const tourPackage = await Package.findById(req.params.id)
      .populate("destination", "name city category image")
      .populate(
        "hotels",
        "name city image pricePerNight rating amenities address"
      );

    if (!tourPackage || tourPackage.isActive === false) {
      return res.status(404).json({
        message: "Package not found",
      });
    }

    return res.status(200).json({
      message: "Package fetched successfully",
      package: tourPackage,
    });
  } catch (error) {
    console.error("Get Package Error:", error.message);

    return res.status(400).json({
      message: "Invalid package ID",
    });
  }
};

// Update package - ADMIN only
const updatePackage = async (req, res) => {
  try {
    const {
      destination,
      hotels,
      maxTravelers,
      availableSeats,
    } = req.body;

    // If destination is being changed, check it exists
    if (destination) {
      const destinationExists = await Destination.findById(destination);

      if (!destinationExists) {
        return res.status(404).json({
          message: "Destination not found",
        });
      }
    }

    // If hotels are being changed, check all hotels exist
    if (hotels && hotels.length > 0) {
      const hotelCount = await Hotel.countDocuments({
        _id: { $in: hotels },
      });

      if (hotelCount !== hotels.length) {
        return res.status(404).json({
          message: "One or more hotels not found",
        });
      }
    }

    // Validate seats when both values are provided
    if (
      maxTravelers !== undefined &&
      availableSeats !== undefined &&
      availableSeats > maxTravelers
    ) {
      return res.status(400).json({
        message: "Available seats cannot be greater than max travelers",
      });
    }

    const tourPackage = await Package.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!tourPackage) {
      return res.status(404).json({
        message: "Package not found",
      });
    }

    return res.status(200).json({
      message: "Package updated successfully",
      package: tourPackage,
    });
  } catch (error) {
    console.error("Update Package Error:", error.message);

    return res.status(400).json({
      message: "Invalid package data or ID",
    });
  }
};

// Delete package - ADMIN only
const deletePackage = async (req, res) => {
  try {
    const tourPackage = await Package.findByIdAndDelete(req.params.id);

    if (!tourPackage) {
      return res.status(404).json({
        message: "Package not found",
      });
    }

    return res.status(200).json({
      message: "Package deleted successfully",
    });
  } catch (error) {
    console.error("Delete Package Error:", error.message);

    return res.status(400).json({
      message: "Invalid package ID",
    });
  }
};

module.exports = {
  createPackage,
  getAllPackages,
  getPackageById,
  updatePackage,
  deletePackage,
};