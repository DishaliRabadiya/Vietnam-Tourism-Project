const express = require("express");
const router = express.Router();

const {
  createHotel,
  getAllHotels,
  getHotelById,
  updateHotel,
  deleteHotel,
} = require("../controllers/hotelController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Public routes
router.get("/", getAllHotels);
router.get("/:id", getHotelById);

// ADMIN only routes
router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN"),
  createHotel
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  updateHotel
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  deleteHotel
);

module.exports = router;