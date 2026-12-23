import { v2 as cloudinary } from "cloudinary";
import multer from "multer";

// establish connection with cloudinary
const connectCloudinary = async () => {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_SECRET_KEY,
  });
};

// configure multer to store files in cloudinary
// server memories rather than disk storage
const storage = multer.memoryStorage();
export const upload = multer({ storage });

// helper function to upload files to cloudinary using a stream
export const uploadToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.uploadStream(
      {
        folder: "mvh",
        resource_type: "auto",
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      },
    );
    // feed the file buffer to upload stream and finalise it
    uploadStream.end(fileBuffer);
  });
};

export default connectCloudinary;
