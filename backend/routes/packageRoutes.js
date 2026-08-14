const express = require("express");

const {
  createPackage,
  getAllPackages,
  getPackageById,
  updatePackage,
  deletePackage,
} = require("../controllers/packageController");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");


// Public routes
router.get("/", getAllPackages);
router.get("/:id", getPackageById);

// ADMIN routes
router.post(
  "/",
  authMiddleware,
  roleMiddleware("ADMIN"),
  createPackage
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  updatePackage
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  deletePackage
);

module.exports = router;