const express = require("express");
const router = express.Router();

const { createBooking,
    getMyBookings,
    getBookingById,
    cancelBooking,
    getAllBookings,
    updateBookingStatus,
 } = require("../controllers/bookingController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

router.post("/", authMiddleware, createBooking);
router.get("/my", authMiddleware, getMyBookings);
router.get("/:id", authMiddleware, getBookingById);
router.patch("/:id/cancel", authMiddleware, cancelBooking);
router.patch("/:id/status",authMiddleware,adminMiddleware,updateBookingStatus);
module.exports = router;