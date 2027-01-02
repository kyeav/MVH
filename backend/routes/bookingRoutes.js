import express from "express";
import {
  createBooking,
  getAllBookingsAdmin,
  getBookingById,
  getMyBookings,
  updateBookingStatusAdmin,
} from "../controllers/bookingController.js";
import { adminOnly, protect } from "../middleware/authMiddleware.js";

// initialise express router instance to group all booking related endpoints
const bookingRouter = express.Router();

// API endpoints
bookingRouter.post("/create", createBooking); // post method to create a new booking
bookingRouter.get("/admin/all", protect, adminOnly, getAllBookingsAdmin);
bookingRouter.get("/:id", protect, getBookingById);
bookingRouter.get("/my-bookings", protect, getMyBookings);
bookingRouter.put(
  "/admin/update/:id",
  protect,
  adminOnly,
  updateBookingStatusAdmin,
);

export default bookingRouter;
