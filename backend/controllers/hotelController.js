const Hotel = require("../models/Hotel");
const Destination = require("../models/Destination");
const { resolvePlaceImage } = require("../utils/imageHelper");

// Create Hotel - ADMIN only
const createHotel = async (req, res) => {
  try {
    const {
      name,
      city,
      destination,
      description,
      image,
      pricePerNight,
      rating,
      totalRooms,
      availableRooms,
      amenities,
      address,
    } = req.body;

    // Check required fields
    if (
      !name ||
      !city ||
      !destination ||
      !description ||
      pricePerNight === undefined ||
      !totalRooms ||
      availableRooms === undefined
    ) {
      return res.status(400).json({
        message:
          "Name, city, destination, description, price, total rooms and available rooms are required",
      });
    }

    // Check if destination exists
    const destinationExists = await Destination.findById(destination);

    if (!destinationExists) {
      return res.status(404).json({
        message: "Destination not found",
      });
    }

    // Validate available rooms
    if (availableRooms > totalRooms) {
      return res.status(400).json({
        message: "Available rooms cannot be greater than total rooms",
      });
    }

    const finalImage = resolvePlaceImage({ name, city, image });

    // Create hotel
    const hotel = await Hotel.create({
      name,
      city,
      destination,
      description,
      image: finalImage,
      pricePerNight,
      rating,
      totalRooms,
      availableRooms,
      amenities,
      address,
    });

    return res.status(201).json({
      message: "Hotel created successfully",
      hotel,
    });
  } catch (error) {
    console.error("Create Hotel Error:", error.message);

    return res.status(500).json({
      message: "Server error",
    });
  }
};

// Get all active hotels
const getAllHotels = async (req, res) => {
  try {
    const hotels = await Hotel.find({ isActive: true })
      .populate("destination", "name city category");

    return res.status(200).json({
      message: "Hotels fetched successfully",
      count: hotels.length,
      hotels,
    });
  } catch (error) {
    console.error("Get Hotels Error:", error.message);

    return res.status(500).json({
      message: "Server error",
    });
  }
};

// Get hotel by ID
const getHotelById = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id)
      .populate("destination", "name city category");

    if (!hotel || !hotel.isActive) {
      return res.status(404).json({
        message: "Hotel not found",
      });
    }

    return res.status(200).json({
      message: "Hotel fetched successfully",
      hotel,
    });
  } catch (error) {
    return res.status(400).json({
      message: "Invalid hotel ID",
    });
  }
};

// Update hotel - ADMIN only
const updateHotel = async (req, res) => {
  try {
    // If destination is being changed, verify it exists
    if (req.body.destination) {
      const destinationExists = await Destination.findById(
        req.body.destination
      );

      if (!destinationExists) {
        return res.status(404).json({
          message: "Destination not found",
        });
      }
    }

    // Check room validation if both values are provided
    if (
      req.body.totalRooms !== undefined &&
      req.body.availableRooms !== undefined &&
      req.body.availableRooms > req.body.totalRooms
    ) {
      return res.status(400).json({
        message: "Available rooms cannot be greater than total rooms",
      });
    }

    const hotel = await Hotel.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!hotel) {
      return res.status(404).json({
        message: "Hotel not found",
      });
    }

    return res.status(200).json({
      message: "Hotel updated successfully",
      hotel,
    });
  } catch (error) {
    console.error("Update Hotel Error:", error.message);

    return res.status(400).json({
      message: "Invalid hotel data or ID",
    });
  }
};

// Delete hotel - ADMIN only
const deleteHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findByIdAndDelete(req.params.id);

    if (!hotel) {
      return res.status(404).json({
        message: "Hotel not found",
      });
    }

    return res.status(200).json({
      message: "Hotel deleted successfully",
    });
  } catch (error) {
    console.error("Delete Hotel Error:", error.message);

    return res.status(400).json({
      message: "Invalid hotel ID",
    });
  }
};

module.exports = {
  createHotel,
  getAllHotels,
  getHotelById,
  updateHotel,
  deleteHotel,
};