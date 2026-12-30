import express from "express";
import {
  addRoom,
  deleteRoom,
  editRoom,
  listAllRooms,
  listSpecificRoomById,
} from "../controllers/roomController.js";
import { upload } from "../config/cloudinary.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

// create router instance
const roomRouter = express.Router();

// create room routes
roomRouter.get("/", listAllRooms);
roomRouter.get("/:id", listSpecificRoomById);

roomRouter.post("/add", protect, adminOnly, upload.array("images", 5), addRoom);
roomRouter.put(
  "/edit/:id",
  protect,
  adminOnly,
  upload.array("images", 5),
  editRoom,
);
roomRouter.delete("/delete/:id", protect, adminOnly, deleteRoom);

export default roomRouter;
