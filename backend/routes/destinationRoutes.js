const express = require("express");
const router = express.Router();

const {
  createDestination,
  getAllDestinations,
  getDestinationById,
  updateDestination,
  deleteDestination,
} = require("../controllers/destinationController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Public routes
router.get("/", getAllDestinations);
router.get("/:id", getDestinationById);

// ADMIN only routes
router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN"),
  createDestination
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  updateDestination
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  deleteDestination
);

module.exports = router;