import jwt from "jsonwebtoken";
import User from "../models/userModel.js";
// create authentication and authorisation

// create protection middleware for users by verifying their JWT (login token)
export const protect = async (req, res, next) => {
  // define token
  let token;

  // check if authorisation header exists
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // extract token string from bearer token format
      token = req.headers.authorization.split("")[1];

      // verify token using secret key from env variable
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // fetch user from database using ID embedded in token, excluding password field
      ((req.user = await User.findById(decoded.id)), select("password"));

      return next();
    } catch (error) {
      res.json({ message: "Not authorised, token failed to fetch" });
    }
  }

  // if no token found, return response with message
  if (!token) {
    res.json({ message: "No token found" });
  }
};

// create middleware to restrict specific routes to admin users only
export const adminOnly = (req, res, next) => {
  // check if user is admin, if not return response with message
  if (req.user && req.user.role === "admin") {
    return next();
  } else {
    res.json({ message: "Not authorised, please contact support" });
  }
};
