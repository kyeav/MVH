import Booking from "../models/bookingModel.js";
import Room from "../models/roomModel.js";

// create booking function
export const createBooking = async (req, res) => {
  try {
    //   destructure guest details
    const {
      roomId,
      firstName,
      lastName,
      email,
      phone,
      city,
      preferredContact,
      checkInDate,
      checkOutDate,
      checkInTime,
      checkOutTime,
      paymentMethod,
    } = req.body;

    //   validate that room exists in database
    const room = await Room.findById(roomId);

    //   if room does not exist, return response with error message
    if (!room) {
      return res.json({ message: "Room not found" });
    }

    //   if room exists, convert check in and check out dates to JS Date objects
    const start = new Date(checkInDate);
    const end = new Date(checkOutDate);

    // ensure that by default, check out date is after check in date
    if (start >= end) {
      return res.json({
        message: "Check-out date must be after check-in date",
      });
    }

    //   search for existing bookings for that room that overlap with the requested dates
    const overlappingBooking = await Booking.findOne({
      room: roomId, // search for bookings with the same room ID
      status: { $ne: "Cancelled" }, // exclude cancelled bookings
      $or: [{ checkInDate: { $lt: end }, checkOutDate: { $gt: start } }], // check for overlapping dates
    });

    //   if there's overlap, stop the booking process and return response with error message
    if (overlappingBooking) {
      return res.json({
        message:
          "Room is already booked for the selected dates. Please choose different dates.",
      });
    }

    //   if there's no overlap, get booking duration
    const diffTime = Math.abs(end - start);

    //   convert milliseconds to days
    const totalNights = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;

    //   get final booking cost
    const totalPrice = totalNights * room.pricePerNight;

    //   create new booking document in database linked to user
    const booking = await Booking.create({
      user: req.user._id,
      room: roomId,
      firstName,
      lastName,
      email,
      phone,
      city,
      preferredContact,
      checkInDate,
      checkOutDate,
      totalPrice,
      paymentMethod,
      paymentStatus: paymentMethod === "pay_on_arrival" ? "Pending" : "Unpaid",
      status: "Received",
    });

    return res.json({
      success: true,
      booking,
      message:
        paymentMethod === "pay_on_arrival"
          ? "Booking created successfully. Please pay on arrival."
          : "Booking created successfully. Please proceed to payment.",
    });
  } catch (error) {
    return res.json({ message: error.message });
  }
};

// get user bookings function
export const getMyBookings = async (req, res) => {
  try {
    //  find bookings for the logged-in user, populate the room field with room details
    const bookings = await Booking.find({ user: req.user._id }).populate(
      "room",
      "roomType roomNumber pricePerNight roomImages",
    );

    // fetch booking count
    res.json({ count: bookings.length, bookings });
  } catch (error) {
    res.json({ message: error.message });
  }
};

// get user booking function
export const getBookingById = async (req, res) => {
  try {
    // find booking document by ID from route param, populate with user and room details
    const booking = await Booking.findById(req.params.id)
      .populate("user", "name, email")
      .populate(
        "room",
        "roomType roomNumber pricePerNight roomImages amenities",
      );

    // if booking does not exist, return response with error message
    if (!booking) {
      return res.json({ message: "Booking not found" });
    }

    // security check: ensure that regular users can only view their own bookings, while admins can view any booking
    if (
      req.user.role !== "admin" &&
      booking.user._id.toString() !== req.user._id.toString()
    ) {
      return res.json({
        message: "You are not authorized to view this booking",
      });
    }
  } catch (error) {
    res.json({ message: error.message });
  }
};

// get all bookings admin function
export const getAllBookingsAdmin = async (req, res) => {
  try {
    // retrieve all bookings from database, populate with user and room details, sort by newest first
    const bookings = await Booking.find({})
      .populate("room", "roomNumber roomType pricePerNight")
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    return res.json({ count: bookings.length, bookings });
  } catch (error) {
    return res.json({ message: error.message });
  }
};

// update booking status admin function
export const updateBookingStatusAdmin = async (req, res) => {
  try {
    // extract booking status and payment status from request body
    const { status, paymentStatus } = req.body;

    // find target booking ID from route param
    const booking = await Booking.findById(req.params.id);

    // if booking does not exist, return response with error message
    if (!booking) {
      return res.json({ message: "Booking not found" });
    }

    // if booking exists, conditionally update status fields if they are provided in the request
    if (status) {
      booking.status = status;
    }
    if (paymentStatus) {
      booking.paymentStatus = paymentStatus;
    }

    // save updated booking document to database
    await booking.save();

    // fetch freshly updated booking document with populated room and user reference
    const updatedBooking = await Booking.findById(booking._id)
      .populate("room", "roomNumber roomType pricePerNight")
      .populate("user", "name email");

    return res.json({
      message: "Booking status updated successfully",
      booking: updatedBooking,
    });
  } catch (error) {
    return res.json({ message: error.message });
  }
};
