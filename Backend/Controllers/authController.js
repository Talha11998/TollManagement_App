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
    if (isstringinvalid(email) || isstringinvalid(password)) {
      return res
        .status(400)
        .json({ message: "EMail id or password is missing ", success: false });
    }
    const user = await User.findOne({ where: { email } });
    if (user) {
      bcrypt.compare(password, user.dataValues.hash, (err, result) => {
        if (err) {
          throw new Error("Something went wrong");
        }
        if (result === true) {
          const user_role = user.dataValues.role;
          return res
            .status(200)
            .json({
              success: true,
              message: "User logged in successfully",
              token: generateAccessToken(
                user.dataValues.id,
                user.dataValues.fullname,
                user.dataValues.email,
              ),
              user_role: user_role,
            });
        } else {
          return res
            .status(400)
            .json({ success: false, message: "Password is incorrect" });
        }
      });
    } else {
      return res
        .status(404)
        .json({ success: false, message: "User Does not exist" });
    }
  } catch (err) {
    res.status(500).json({ message: err, success: false });
  }
};
