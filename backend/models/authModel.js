const db = require("../config/db");

const findUserByEmail = async (email) => {
  const [rows] = await db.query(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );

  return rows[0];
};

const createOrgAdmin = async (
  organization_id,
  name,
  email,
  hashedPassword
) => {
  const [result] = await db.query(
    `INSERT INTO users 
    (organization_id, name, email, password, role)
    VALUES (?, ?, ?, ?, ?)`,
    [
      organization_id,
      name,
      email,
      hashedPassword,
      "org_admin",
    ]
  );

  return result;
};

module.exports = {
  findUserByEmail,
  createOrgAdmin,
};