///now that we have send tokens from register and login api
//now we need to check these tokens

const aysncHandler = require("express-async-handler");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

const protect = aysncHandler(async (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    res.status(401);
    res.json(
      "Unauthorized, Please register first then access the contact manager app",
    );
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  console.log(decoded);
  req.user = await User.findById(decoded.id);
  next();
});

module.exports = protect;
