import Room from "../models/roomModel.js";
import { uploadToCloudinary } from "../config/cloudinary.js"; // function to upload to cloud
import { v2 as cloudinary } from "cloudinary";

export const addRoom = async (req, res) => {
  try {
    //   get room details from request body
    const {
      roomType,
      roomNumber,
      pricePerNight,
      capacity,
      amenities,
      description,
    } = req.body;

    const roomExists = await Room.findOne({ roomNumber }); //   check if room number already exists

    //   if room exists, return response with message
    if (roomExists) {
      return res.json({ message: "Room number already exists" });
    }

    //   if not, create new room with details and save to database
    let roomImages = [];
    //   if files are attached in multipart request, upload them to cloudinary and get the public_id and url of each image
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const result = await uploadToCloudinary(file.buffer);
        roomImages.push({
          public_id: result.public_id,
          url: result.secure_url,
        });
      }
    }

    const room = await Room.create({
      roomType,
      roomNumber,
      pricePerNight,
      capacity,
      amenities: amenities
        ? Array.isArray(amenities)
          ? amenities
          : JSON.parse(amenities)
        : [],
      description,
      roomImages,
    });

    res.json({ message: "Room added successfully" });
  } catch (error) {
    res.json({ message: error.message });
  }
};

export const editRoom = async (req, res) => {
  try {
    let room = await Room.findById(req.params.id); //   find room in database using ID passed in route parameter

    //   if can't find room, return response with message
    if (!room) {
      return res.json({ message: "Room not found" });
    }

    //   if room is found, preserve existing rooom images by default
    let updatedImages = room.roomImages;

    //   to re-add images, delete the previous images
    if (req.files && req.files.length > 0) {
      for (const img of room.roomImages) {
        if (img.public_id) {
          await cloudinary.uploader.destroy(img.public_id);
        }
      }

      updatedImages = [];

      //   upload each newly provided image
      for (const file of req.files) {
        const result = await uploadToCloudinary(file.buffer);
        updatedImages.push({
          public_id: result.public_id,
          url: result.secure_url,
        });
      }
    }

    //   assemble the updated object
    const updateData = {
      ...req.body,
      roomImages: updatedImages,
      amenities: req.body.amenities
        ? Array.isArray(req.body.amenities)
          ? req.body.amenities
          : JSON.parse(req.body.amenities)
        : room.amenities,
    };

    //   update room in database
    room = await Room.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    res.json({ message: "Room updated successfully", room });
  } catch (error) {
    res.json({ message: error.message });
  }
};

export const deleteRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id); //   find room in database using ID passed in route parameter

    //   if can't find room, return response with message
    if (!room) {
      return res.json({ message: "Room not found" });
    }

    //   if room is found, delete room images from cloudinary
    for (const img of room.roomImages) {
      if (img.public_id) {
        await cloudinary.uploader.destroy(img.public_id);
      }
    }

    //   delete room from database
    await room.deleteOne();

    res.json({ message: "Room deleted successfully" });
  } catch (error) {
    res.json({ message: error.message });
  }
};

export const listAllRooms = async (req, res) => {
  try {
    //   find all rooms in database
    const rooms = await Room.find();

    res.json({ count: rooms.length, rooms });
  } catch (error) {
    res.json({ message: error.message });
  }
};

export const listSpecificRoomById = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id); //   find room in database using ID passed in route parameter

    //   if can't find room, return response with message
    if (!room) {
      return res.json({ message: "Room not found" });
    }

    res.json({ success: true, room });
  } catch (error) {
    res.json({ message: error.message });
  }
};
