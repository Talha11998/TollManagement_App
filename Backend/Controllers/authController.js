const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

function isstringinvalid(string) {
  if (string == undefined || string.length === 0) {
    return true;
  } else {
    return false;
  }
}

exports.signup = async (req, res) => {
  try {
    const { fullname, role, email, password } = req.body;
    if (
      isstringinvalid(fullname) ||
      isstringinvalid(email) ||
      isstringinvalid(password) ||
      isstringinvalid(role)
    ) {
      return res
        .status(400)
        .json({ err: "Bad parameters. Something is missing" });
    }
    const saltrounds = 10;
    const hash = await bcrypt.hash(password, saltrounds);
    await User.create({ fullname, role, email, hash: hash });
    res
      .status(201)
      .json({ message: `Successfully Created new ${role}`, role: role });
  } catch (err) {
    console.log(err.errors);
    res.status(500).json({
      message: err.message,
      errors: err.errors,
    });
  }
};

const generateAccessToken = (id, name, email) => {
  return jwt.sign({ userId: id, name: name, email: email }, "secretkey");
};



exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (
      !email ||
      !password ||
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Email or password is missing",
      });
    }

    // Find user
    const user = await User.findOne({
      where: { email: email.trim() },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User does not exist",
      });
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(
      password,
      user.hash
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Password is incorrect",
      });
    }

    // Generate JWT
    const token = generateAccessToken(
      user.id,
      user.fullname,
      user.email
    );

    return res.status(200).json({
      success: true,
      message: "User logged in successfully",
      token: token,
      user_role: user.role,
    });

  } catch (err) {
    console.error("LOGIN ERROR:", err);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

