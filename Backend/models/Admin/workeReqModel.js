import mongoose from "mongoose";

const adminManagedSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["category", "workerVerification"],
      required: true,
    },

    // CATEGORY FIELDS
    name: String,
    isActive: {
      type: Boolean,
      default: true,
    },

    // WORKER VERIFICATION FIELDS
    workerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Worker",
    },
    verificationStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    rejectionReason: String,
  },
  { timestamps: true }
);

export default mongoose.model("workeReq", adminManagedSchema);
