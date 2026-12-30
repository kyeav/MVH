import mongoose from "mongoose";

// room schema - room type, room number, price per night, capacity, amenities, room description, availability, images
const roomSchema = new mongoose.Schema(
  {
    roomType: { type: String, required: [true, "Room type is required"] },
    roomNumber: { type: String, required: [true, "Room number is required"] },
    pricePerNight: {
      type: Number,
      required: [true, "Price per night is required"],
    },
    capacity: { type: Number, required: [true, "Capacity is required"] },
    amenities: [String],
    description: {
      type: String,
      required: [true, "Room description is required"],
    },
    isAvailable: { type: Boolean, default: true },
    roomImages: [
      {
        public_id: { type: String, required: true },
        url: { type: String, required: true },
      },
    ],
  },
  { timestamps: true },
);

// create model to store schema
const Room = mongoose.model("Room", roomSchema);
export default Room;
