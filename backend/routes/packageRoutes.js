const express = require("express");

const {
  createPackage,
  getAllPackages,
  getPackageById,
  updatePackage,
  deletePackage,
} = require("../controllers/packageController");

const router = express.Router();


//Get All Packages
router.get("/",getAllPackages);

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");


//Get Single Package
router.get("/",getPackageById);

// Create Package
router.post("/", createPackage);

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