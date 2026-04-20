import Worker from "../../models/Worker/profileModel.js";
import Review from "../../models/reviewModel.js";

// /**
//  * GET worker profile
//  */
// export const getWorkerProfile = async (req, res) => {
//   try {
//     const worker = await Worker.findOne({ user: req.user.id });

//     if (!worker) {
//       return res.status(404).json({
//         success: false,
//         message: "Worker profile not found",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       data: worker,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Failed to fetch profile",
//       error: error.message,
//     });
//   }
// };

// /**
//  * CREATE or UPDATE worker profile
//  */
// export const upsertWorkerProfile = async (req, res) => {
//   try {
//     const {
//       name,
//       email,
//       phone,
//       bio,
//       hourlyRate,
//       skills,
//     } = req.body;

//     const worker = await Worker.findOneAndUpdate(
//       { user: req.user.id },
//       {
//         name,
//         email,
//         phone,
//         bio,
//         hourlyRate,
//         skills,
//       },
//       { new: true, upsert: true }
//     );

//     res.status(200).json({
//       success: true,
//       message: "Profile saved successfully",
//       data: worker,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Profile update failed",
//       error: error.message,
//     });
//   }
// };

// /**
//  * Update skills only (optional)
//  */
// export const updateWorkerSkills = async (req, res) => {
//   try {
//     const { skills } = req.body;

//     const worker = await Worker.findOneAndUpdate(
//       { user: req.user.id },
//       { skills },
//       { new: true }
//     );

//     res.status(200).json({
//       success: true,
//       data: worker.skills,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Failed to update skills",
//     });
//   }
// };



/**
 * GET worker profile
 */
const getWorkerProfile = async (req, res) => {
  try {
    const worker = await Worker.findOne({ user: req.user.userId })
      .populate("categories", "name icon description");

    if (!worker) {
      return res.status(404).json({
        success: false,
        message: "Worker profile not found",
      });
    }

    // Fetch reviews
    const reviews = await Review.find({ workerId: worker._id })
      .populate("userId", "username profileImage")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: {
        ...worker.toObject(),
        reviews
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch profile",
      error: error.message,
    });
  }
};

/**
 * CREATE or UPDATE worker profile
 */
const upsertWorkerProfile = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      bio,
      hourlyRate,
      skills,
      experience,
      categories,
      advertisements,
      address,
      profileImage,
      portfolio,
      location, // New
    } = req.body;

    const updateData = {
      name,
      email,
      phone,
      bio,
      hourlyRate,
      skills,
      experience,
      profileImage,
      portfolio,
      ...(categories && { categories }),
      ...(advertisements && { advertisements }),
      ...(location && { location: { type: 'Point', coordinates: [parseFloat(location.lng), parseFloat(location.lat)] } }),
    };

    if (address !== undefined) {
      updateData.address = address;
    }

    const worker = await Worker.findOneAndUpdate(
      { user: req.user.userId },
      updateData,
      { new: true, upsert: true }
    );

    res.status(200).json({
      success: true,
      message: "Profile saved successfully",
      data: worker,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Profile update failed",
      error: error.message,
    });
  }
};

/**
 * Update skills only (optional)
 */
const updateWorkerSkills = async (req, res) => {
  try {

    const { skills } = req.body;

    const worker = await Worker.findOneAndUpdate(
      { user: req.user.userId },
      { skills },
      { new: true }
    );

    if (!worker) {
      return res.status(404).json({
        success: false,
        message: "Worker profile not found",
      });
    }

    res.status(200).json({
      success: true,
      data: worker.skills,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update skills",
      error: error.message,
    });
  }
};

/**
 * UPDATE worker status
 */
const updateWorkerStatus = async (req, res) => {
  try {
    const { status } = req.body; // "Available", "Busy", "Offline"

    if (!["Available", "Busy", "Offline"].includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }

    const worker = await Worker.findOneAndUpdate(
      { user: req.user.userId },
      { availabilityStatus: status },
      { new: true }
    );

    if (!worker) {
      return res.status(404).json({ success: false, message: "Worker not found" });
    }

    res.status(200).json({ success: true, data: worker.availabilityStatus });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

/**
 * GET All Workers (with filters & geo-search)
 */
const getAllWorkers = async (req, res) => {
  try {
    const { category, availability, lat, lng, radius, search } = req.query;

    let query = {};

    // Category Filter (Multiple categories)
    if (category && category !== 'all' && category !== 'undefined') {
      query.categories = { $in: [category] };
    }

    // Availability Filter
    if (availability && availability !== 'all' && availability !== 'undefined') {
      query.availabilityStatus = availability;
    }

    // Text Search
    if (search && search !== 'undefined') {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { "skills": { $regex: search, $options: "i" } },
        { "address": { $regex: search, $options: "i" } }
      ];
    }

    // Geospatial Search (only add if coordinates provided and valid)
    if (lat && lng && lat !== 'undefined' && lng !== 'undefined') {
      const latitude = parseFloat(lat);
      const longitude = parseFloat(lng);
      console.log(`Geospatial Filter: Lat: ${latitude}, Lng: ${longitude}, Radius: ${radius}km`);

      if (!isNaN(latitude) && !isNaN(longitude)) {
        const distanceInMeters = (parseFloat(radius) || 10) * 1000;
        console.log(`Setting $near query with maxDistance: ${distanceInMeters}m`);
        query.location = {
          $near: {
            $geometry: {
              type: "Point",
              coordinates: [longitude, latitude],
            },
            $maxDistance: distanceInMeters,
          },
        };
      }
    }

    console.log("Final Query executing:", JSON.stringify(query));

    let workers;
    try {
      workers = await Worker.find(query)
        .populate("user", "username email profileImage")
        .populate("categories", "name icon description");
      console.log(`Search result count: ${workers.length}`);
    } catch (geoError) {
      // Geo query may fail if index doesn't exist yet — fall back without geo filter
      console.warn("Geo query failed, falling back to non-geo query:", geoError.message);
      const fallbackQuery = { ...query };
      delete fallbackQuery.location;
      workers = await Worker.find(fallbackQuery)
        .populate("user", "username email profileImage")
        .populate("categories", "name icon description");
    }

    res.status(200).json({
      success: true,
      count: workers.length,
      data: workers,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching workers",
      error: error.message,
    });
  }
};

/**
 * GET Public Worker Profile (by ID) with Reviews
 */
const getPublicWorkerProfile = async (req, res) => {
  try {
    const { id } = req.params;

    const worker = await Worker.findById(id)
      .populate("user", "username email profileImage")
      .populate("categories", "name icon description");

    if (!worker) {
      return res.status(404).json({
        success: false,
        message: "Worker not found",
      });
    }

    // Fetch reviews
    const reviews = await Review.find({ workerId: id })
      .populate("userId", "username profileImage")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: {
        worker,
        reviews,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch worker profile",
      error: error.message,
    });
  }
};

export {
  getWorkerProfile,
  upsertWorkerProfile,
  updateWorkerSkills,
  updateWorkerStatus,
  getAllWorkers,
  getPublicWorkerProfile
};
