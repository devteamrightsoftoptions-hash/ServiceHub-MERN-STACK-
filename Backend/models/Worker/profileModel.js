import mongoose from "mongoose";

const workerSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
    },

    phone: {
      type: String,
      required: true,
    },

    bio: {
      type: String,
      maxLength: 500,
    },

    hourlyRate: {
      type: Number,
      min: 0,
      default: 0,
    },

    skills: [
      {
        type: String,
        enum: [
          "Plumbing",
          "Electrical",
          "Carpentry",
          "Painting",
          "HVAC",
          "Roofing",
          "Flooring",
          "Landscaping",
        ],
      },
    ],

    profileImage: {
      type: String, // Cloudinary / local path
    },

    idDocument: {
      type: String, // Cloudinary / local path
    },

    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);


export default mongoose.model("Worker", workerSchema);
