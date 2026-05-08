const {

  createFeature,
  getFeatures,
  updateFeature,
  deleteFeature,
  checkFeature,

} = require("../models/featureFlagModel");


// CREATE FEATURE

const createFeatureFlag = async (
  req,
  res
) => {

  try {

    const {
      feature_key,
      is_enabled,
    } = req.body;

    await createFeature(
      req.user.organization_id,
      feature_key,
      is_enabled
    );

    return res.status(201).json({
      success: true,
      message:
        "Feature flag created successfully",
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};


// GET FEATURES

const getAllFeatures = async (
  req,
  res
) => {

  try {

    const features =
      await getFeatures(
        req.user.organization_id
      );

    return res.status(200).json({
      success: true,
      features,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};


// UPDATE FEATURE

const updateFeatureFlag = async (
  req,
  res
) => {

  try {

    const { id } = req.params;

    const { is_enabled } = req.body;

    await updateFeature(
      id,
      is_enabled
    );

    return res.status(200).json({
      success: true,
      message:
        "Feature updated successfully",
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};


// DELETE FEATURE

const deleteFeatureFlag = async (
  req,
  res
) => {

  try {

    const { id } = req.params;

    await deleteFeature(id);

    return res.status(200).json({
      success: true,
      message:
        "Feature deleted successfully",
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};


// CHECK FEATURE

const checkFeatureStatus = async (
  req,
  res
) => {

  try {

    const {
      organization_id,
      feature_key,
    } = req.body;

    const feature =
      await checkFeature(
        organization_id,
        feature_key
      );

    if (!feature) {

      return res.status(404).json({
        success: false,
        message: "Feature not found",
      });

    }

    return res.status(200).json({
      success: true,
      feature_key:
        feature.feature_key,
      is_enabled:
        feature.is_enabled,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

module.exports = {
  createFeatureFlag,
  getAllFeatures,
  updateFeatureFlag,
  deleteFeatureFlag,
  checkFeatureStatus,
};