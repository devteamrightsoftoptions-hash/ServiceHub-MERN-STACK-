import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    worker: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Worker",
      required: true,
    },

    category: String,

    date: String,
    time: String,
    timeSlot: String, // format: "09:00-10:00"

    price: Number,

    description: String,

    status: {
      type: String,
      enum: ["Pending", "Accepted", "Rejected", "Work In Progress", "Completed", "Reviewed", "Cancelled"],
      default: "Pending",
    },

    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number],
        index: "2dsphere",
      },
      address: String,
    },

    review: {
      rating: { type: Number, min: 1, max: 5 },
      comment: String,
    },

    startTime: Date,
    endTime: Date,

    // Payment tracking
    paymentInfo: {
      advanceStatus: {
        type: String,
        enum: ["Pending", "Paid"],
        default: "Pending"
      },
      advanceOrderId: String, // 50% Advance
      advancePaymentId: String,
      
      balanceStatus: {
        type: String,
        enum: ["Pending", "Paid"],
        default: "Pending"
      },
      balanceOrderId: String, // 50% Balance
      balancePaymentId: String,

      totalAmount: Number,
      advanceAmount: Number,
      balanceAmount: Number,
    }
  },
  { timestamps: true }
);

// Create index for geospatial queries on jobs as well (optional but good for 'jobs near me')

export default mongoose.model("Job", jobSchema);
