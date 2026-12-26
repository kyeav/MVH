// utility functions: use more reusable helper functions not tied to database schema
// generate token for every user account created, compare token whenever user logs in
import jwt from "jsonwebtoken";

// helper function to generate JWT token, contains user ID, role
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

export default generateToken;
