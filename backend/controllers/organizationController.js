const {
  createOrganization,
  getOrganizations,
} = require("../models/organizationModel");


// ================= CREATE =================

const createOrg = async (req, res) => {

  try {

    const { organization_name } = req.body;

    await createOrganization(
      organization_name
    );

    return res.status(201).json({
      success: true,
      message: "Organization created successfully",
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};


// ================= GET ALL =================

const getAllOrganizations = async (
  req,
  res
) => {

  try {

    const organizations =
      await getOrganizations();

    return res.status(200).json({
      success: true,
      organizations,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

module.exports = {
  createOrg,
  getAllOrganizations,
};