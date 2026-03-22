const asyncHandler = require("express-async-handler");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

const sendTokenCookie = (res, userId) => {
  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });

  //now set in the response
  res.cookie("token", token, {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    sameSite: "strict",
  });
};

const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error("User already exists");
  }
  const newContact = await User.create({ name, email, password });
  sendTokenCookie(res, newContact._id);
  res.status(201).json({ msessage: "User successfuly registered", newContact });
});

const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (!user || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error("Invalid email or password");
  }
  sendTokenCookie(res, user._id);

  res.status(200).json({ message: "Logged in Successfully", user });
};
const logout = (req, res) => {
  //dont need to check the tokens for logout
  res.cookie("token", "", {
    httpOnly: true,
    expires: new Date(0),
  });
  res.status(200).json({ message: "Logged out successfully" });
};

const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    message: "Logged in user fetched successfully",
    user: req.user, // ← req.user not req
  });
});

const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find();
  res
    .status(200)
    .json({ message: "All users fecthed successfully", users: users });
});

module.exports = { register, login, logout, getMe, getUsers };
