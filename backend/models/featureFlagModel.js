const db = require("../config/db");


// CREATE FEATURE

const createFeature = async (
  organization_id,
  feature_key,
  is_enabled
) => {

  const [result] = await db.query(
    `INSERT INTO feature_flags
    (organization_id, feature_key, is_enabled)
    VALUES (?, ?, ?)`,
    [
      organization_id,
      feature_key,
      is_enabled,
    ]
  );

  return result;

};


// GET FEATURES

const getFeatures = async (
  organization_id
) => {

  const [rows] = await db.query(
    `SELECT * FROM feature_flags
    WHERE organization_id = ?`,
    [organization_id]
  );

  return rows;

};


// UPDATE FEATURE

const updateFeature = async (
  id,
  is_enabled
) => {

  const [result] = await db.query(
    `UPDATE feature_flags
    SET is_enabled = ?
    WHERE id = ?`,
    [is_enabled, id]
  );

  return result;

};


// DELETE FEATURE

const deleteFeature = async (id) => {

  const [result] = await db.query(
    `DELETE FROM feature_flags
    WHERE id = ?`,
    [id]
  );

  return result;

};


// CHECK FEATURE

const checkFeature = async (
  organization_id,
  feature_key
) => {

  const [rows] = await db.query(
    `SELECT * FROM feature_flags
    WHERE organization_id = ?
    AND feature_key = ?`,
    [organization_id, feature_key]
  );

  return rows[0];

};

module.exports = {
  createFeature,
  getFeatures,
  updateFeature,
  deleteFeature,
  checkFeature,
};