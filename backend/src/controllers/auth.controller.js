const userModel = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function registerUser(req, res) {
  const { name, email, password, role = "user" } = req.body;

  const isUserAlreadyExists = await userModel.findOne({
    $or: [{ name }, { email }],
  });

  if (isUserAlreadyExists) {
    res.status(409).json({
      message: "Your user already exists",
    });
  }

  const hash = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    name,
    email,
    password: hash,
    role,
  });

  const token = jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SEC,
  );

  res.cookie("token", token, {
    httpOnly: true, // ← prevents JS from reading the cookie (security)
    sameSite: "lax", // ← allows cross-port requests on localhost
    maxAge: 7 * 24 * 60 * 60 * 1000, // ← 7 days in milliseconds
  });

  res.status(201).json({
    message: "User registered suceessfully",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
}

async function loginUser(req, res) {
  const { name, email, password } = req.body;

  const user = await userModel.findOne({
    $or: [{ name }, { email }],
  });

  if (!user) {
    return res.status(401).json({
      message: "Invalid Credentials",
    });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    return res.status(401).json({
      message: "Invalid Credentials",
    });
  }

  const token = jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SEC,
    {expiresIn: "1d"}
  );

  res.cookie("token", token);

  res.status(200).json({
    message: "User logged in sucessfully",
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  });
}

module.exports = { registerUser, loginUser };
