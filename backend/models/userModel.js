import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Please provide a name"] },
    email: {
      type: String,
      required: [true, "Please provide an email"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Please provide a password"],
      minlength: 6,
    },
    role: { type: String, enum: ["user", "admin"], default: "user" },
    resetPasswordToken: String,
    resetPasswordExpire: Date,
  },
  { timestamps: true }, // timestamps to track when each user was created
);

// hashing password
userSchema.pre("save", async function () {
  // skip hashing if the password field was not newly created/modified
  if (!this.isModified("password")) {
    return;
  }

  const salt = await bcrypt.genSalt(10); // generate cryptographic salt with cost factor of 10 rounds to balance security and hashing speed
  this.password = await bcrypt.hash(this.password, salt); // replace plain text password with hashed version before saving to database
});

// verify login password against the stored hashed password
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// compile user schema into user model in MongoDB collection
const User = mongoose.model("User", userSchema);

export default User;

