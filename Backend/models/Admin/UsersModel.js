import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["admin", "worker", "customer"],
      default: "customer",
    },

    status: {
      type: String,
      enum: ["active", "suspended"],
      default: "active",
    },

    isApproved: {
      type: Boolean,
      default: false, // for workers
    },
  },
  { timestamps: true }
);

export default mongoose.model("Users", userSchema);
