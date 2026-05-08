const express = require("express");

const router = express.Router();

const verifyToken =
  require("../middlewares/authMiddleware");

const authorizeRoles =
  require("../middlewares/roleMiddleware");

const {

  createFeatureFlag,
  getAllFeatures,
  updateFeatureFlag,
  deleteFeatureFlag,
  checkFeatureStatus,

} = require(
  "../controllers/featureFlagController"
);


// CREATE FEATURE

router.post(
  "/",
  verifyToken,
  authorizeRoles("org_admin"),
  createFeatureFlag
);


// GET FEATURES

router.get(
  "/",
  verifyToken,
  authorizeRoles("org_admin"),
  getAllFeatures
);


// UPDATE FEATURE

router.put(
  "/:id",
  verifyToken,
  authorizeRoles("org_admin"),
  updateFeatureFlag
);


// DELETE FEATURE

router.delete(
  "/:id",
  verifyToken,
  authorizeRoles("org_admin"),
  deleteFeatureFlag
);


// CHECK FEATURE

router.post(
  "/check",
  checkFeatureStatus
);

module.exports = router;