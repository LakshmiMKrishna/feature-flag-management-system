const express = require("express");

const router = express.Router();

const verifyToken =
  require("../middlewares/authMiddleware");

const authorizeRoles =
  require("../middlewares/roleMiddleware");

const {
  createOrg,
  getAllOrganizations,
} = require(
  "../controllers/organizationController"
);


// CREATE ORGANIZATION

router.post(
  "/",
  verifyToken,
  authorizeRoles("super_admin"),
  createOrg
);


// GET ORGANIZATIONS

router.get(
  "/",
  verifyToken,
  authorizeRoles("super_admin"),
  getAllOrganizations
);

module.exports = router;