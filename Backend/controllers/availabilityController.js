import Availability from "../models/availabilityModel.js";
import Worker from "../models/Worker/profileModel.js";
import Job from "../models/Worker/jobReqModel.js";

// Generate default hourly slots from 9 AM to 6 PM
const generateDefaultSlots = () => {
  const slots = [];
  for (let hour = 9; hour <= 17; hour++) {
    const start = `${String(hour).padStart(2, '0')}:00`;
    const end = `${String(hour + 1).padStart(2, '0')}:00`;
    slots.push({ time: `${start} - ${end}`, isBooked: false });
  }
  return slots;
};

// 1. Get availability for a specific date
export const getWorkerAvailability = async (req, res) => {
  try {
    const { workerId } = req.params;
    const { date } = req.query; // YYYY-MM-DD

    if (!date) {
      return res.status(400).json({ success: false, message: "Date is required" });
    }

    // Check if the worker has custom availability set for this date
    const availability = await Availability.findOne({ worker: workerId, date });

    let slots;

    if (availability && availability.slots && availability.slots.length > 0) {
      // Use custom availability set by the worker
      slots = availability.slots;
    } else {
      // Auto-generate default slots (9 AM - 6 PM)
      slots = generateDefaultSlots();
    }

    // Cross-check against existing accepted/pending jobs for this date
    const existingJobs = await Job.find({
      worker: workerId,
      date: date,
      status: { $in: ["Pending", "Accepted", "Work In Progress"] }
    });

    // Mark slots as booked if there's a matching job
    const bookedTimes = existingJobs.map(job => job.time || job.timeSlot).filter(Boolean);

    const finalSlots = slots.map(slot => ({
      ...slot,
      isBooked: slot.isBooked || bookedTimes.some(booked =>
        booked === slot.time || booked.startsWith(slot.time.split(" - ")[0])
      )
    }));

    res.status(200).json({
      success: true,
      data: {
        workerId,
        date,
        slots: finalSlots
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// 2. Set worker schedule (Availability for a date)
export const setWorkerAvailability = async (req, res) => {
  try {
    const { date, slots } = req.body; // slots: [{ time: "09:00", isBooked: false }]
    const worker = await Worker.findOne({ user: req.user.userId });

    if (!worker) {
      return res.status(404).json({ success: false, message: "Worker profile not found" });
    }

    const availability = await Availability.findOneAndUpdate(
      { worker: worker._id, date },
      { $set: { slots } },
      { upsert: true, new: true }
    );

    res.status(200).json({ success: true, data: availability });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// 3. Get monthly summary for a worker
export const getWorkerMonthView = async (req, res) => {
  try {
    const { workerId } = req.params;
    const { month } = req.query; // YYYY-MM

    const start = `${month}-01`;
    const end = `${month}-31`;

    const availability = await Availability.find({
      worker: workerId,
      date: { $gte: start, $lte: end }
    });

    res.status(200).json({ success: true, data: availability });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
