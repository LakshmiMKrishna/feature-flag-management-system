const db = require("../config/db");

const createOrganization = async (
  organization_name
) => {

  const [result] = await db.query(
    `INSERT INTO organizations
    (organization_name)
    VALUES (?)`,
    [organization_name]
  );

  return result;

};

const getOrganizations = async () => {

  const [rows] = await db.query(
    `SELECT * FROM organizations`
  );

  return rows;

};

module.exports = {
  createOrganization,
  getOrganizations,
};