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

    categories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "JobCategory",
      }
    ],

    advertisements: [
      {
        title: { type: String, required: true },
        description: { type: String, required: true },
        price: { type: Number },
        createdAt: { type: Date, default: Date.now }
      }
    ],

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
          "Wiring",
          "Panel Installation",
          "Maintenance",
          "Pipe Fitting",
          "Installation",
          "Repair",
          "Furniture Making",
          "Woodwork",
          "Construction",
          "Brick Work",
          "Plastering",
          "Wall Painting",
          "Texture",
          "Polish",
          "Arc Welding",
          "MIG Welding",
          "Fabrication",
          "General Work",
          "Cleaning",
          "Mechanic"
        ],
      },
    ],

    experience: [
      {
        title: { type: String, required: true },
        company: { type: String, required: true },
        years: { type: String },
      }
    ],

    profileImage: {
      type: String,
    },

    idDocument: {
      type: String,
    },

    availabilityStatus: {
      type: String,
      enum: ["Available", "Busy", "Offline"],
      default: "Offline",
    },

    location: {
      type: {
        type: String,
        enum: ['Point'],
      },
      coordinates: {
        type: [Number],
        default: undefined,
      },
    },

    address: {
      type: String,
    },

    preferredLocations: [String],
    averageRating: {
      type: Number,
      default: 0,
    },

    reviewCount: {
      type: Number,
      default: 0,
    },

    completedJobs: {
      type: Number,
      default: 0,
    },

    totalEarnings: {
      type: Number,
      default: 0,
    },

    portfolio: [
      {
        url: { type: String, required: true },
        title: { type: String },
        description: { type: String }
      }
    ],

    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// 2dsphere index for geospatial queries (sparse so workers without location are not excluded)
workerSchema.index({ location: '2dsphere' }, { sparse: true });

export default mongoose.model("Worker", workerSchema);
