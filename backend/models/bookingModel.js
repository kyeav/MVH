import mongoose from "mongoose";

// booking schema: user, room, first name, last name, email, phone, city, preferred contact, check in date, check out date, check in time, check out time, total price, payment method, payment status, stripe payment intent ID, status
const bookingSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.ObjectId, ref: "User", required: true },
    room: { type: mongoose.Schema.ObjectId, ref: "Room", required: true },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    preferredContact: {
      type: String,
      enum: ["Email", "Phone", "WhatsApp"],
      default: "Email",
    },
    checkInDate: { type: Date, required: true },
    checkOutDate: { type: Date, required: true },
    checkInTime: { type: String, default: "14:00" },
    checkOutTime: { type: String, default: "12:00" },
    totalPrice: { type: Number, required: true },
    paymentMethod: {
      type: String,
      enum: ["Stripe", "pay_on_arrival"],
      required: true,
    },
    paymentStatus: {
      type: String,
      enum: ["Pending", "Unpaid", "Paid", "Failed"],
      default: "Pending",
    },
    stripePaymentIntentId: { type: String },
    status: {
      type: String,
      enum: ["Received", "Cancelled", "Completed"],
      default: "Pending",
    },
  },
  { timestamps: true },
);

// booking model
const Booking = mongoose.model("Booking", bookingSchema);
export default Booking;
