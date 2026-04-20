import mongoose from "mongoose";

const availabilitySchema = new mongoose.Schema(
  {
    worker: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Worker",
      required: true,
    },
    date: {
      type: String, // format: "YYYY-MM-DD"
      required: true,
    },
    slots: [
      {
        time: { type: String, required: true }, // e.g., "09:00", "10:00"
        isBooked: { type: Boolean, default: false },
        jobId: { type: mongoose.Schema.Types.ObjectId, ref: "Job" },
      },
    ],
  },
  { timestamps: true }
);

// Unique index to prevent duplicate availability records for a worker on the same date
availabilitySchema.index({ worker: 1, date: 1 }, { unique: true });

export default mongoose.model("Availability", availabilitySchema);
