const bcrypt = require("bcryptjs");

const {
  findUserByEmail,
  createOrgAdmin,
} = require("../models/authModel");

const generateToken = require("../utils/jwt");


// ================= LOGIN =================

const login = async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await findUserByEmail(email);

    if (!user) {

      return res.status(404).json({
        success: false,
        message: "User not found",
      });

    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {

      return res.status(401).json({
        success: false,
        message: "Invalid password",
      });

    }

    const token = generateToken(user);

    // REMOVE PASSWORD BEFORE RESPONSE
    delete user.password;

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};


// ================= SIGNUP =================

const signup = async (req, res) => {

  try {

    const {
      organization_id,
      name,
      email,
      password,
    } = req.body;

    const existingUser = await findUserByEmail(email);

    if (existingUser) {

      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });

    }

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    await createOrgAdmin(
      organization_id,
      name,
      email,
      hashedPassword
    );

    return res.status(201).json({
      success: true,
      message:
        "Organization admin created successfully",
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};

module.exports = {
  login,
  signup,
};