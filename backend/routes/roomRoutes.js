import express from "express";
import {
  addRoom,
  deleteRoom,
  editRoom,
  listAllRooms,
  listSpecificRoomById,
} from "../controllers/roomController.js";
import { upload } from "../config/cloudinary.js";

// create router instance
const roomRouter = express.Router();

// create room routes
roomRouter.get("/", listAllRooms);
roomRouter.get("/:id", listSpecificRoomById);
roomRouter.post("/add", upload.array("images", 5), addRoom);
roomRouter.put("/edit/:id", upload.array("images", 5), editRoom);
roomRouter.delete("/delete/:id", deleteRoom);

export default roomRouter;
