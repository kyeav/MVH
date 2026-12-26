import User from "../models/userModel.js";
import generateToken from "../utils/generateToken.js";

// controllers function: all the logic for creating, deleting a user, etc.
// create login user, login admin, forgot password, etc.
// user validation already done in schema

export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.json({ message: "User already exists" });
    }

    // create new user
    const user = await User.create({
      name,
      email,
      password,
      role: "user",
    });

    if (user) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id, user.role),
      });
    } else {
      res.json({ message: "Invalid user data" });
    }
  } catch (error) {
    res.json({ message: error.message });
  }
};

// if user account is created successfully, user should be able to login with their details
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body; // extract email and password from request body

    const user = await User.findOne({ email }); // find user by email

    // if user exists and password matches database, verify user generated token
    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id, user.role),
      });
    } else {
      res.json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.json({ message: error.message });
  }
};

export const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body; // extract email and password from request body

    // compare email and password with admin credentials stored in environment variables
    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      let adminUser = await User.findOne({ email: process.env.ADMIN_EMAIL }); // check if admin user already exists in database

      // if no account for admin exists, generate token with static admin ID
      if (!adminUser) {
        adminUser = await User.create({
          name: "Admin",
          email: process.env.ADMIN_EMAIL,
          password: process.env.ADMIN_PASSWORD,
          role: "admin",
        });
      }

      res.json({
        _id: adminUser._id,
        name: adminUser.name,
        email: adminUser.email,
        role: "admin",
        token: generateToken(adminUser._id, "admin"),
      });
    } else {
      res.json({ message: "Invalid admin credentials" });
    }
  } catch (error) {
    res.json({ message: error.message });
  }
};

// TODO: forgot password
