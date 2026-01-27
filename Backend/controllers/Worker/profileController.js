
// import Worker from "../../models/Worker/profileModel.js"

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


import Worker from "../../models/Worker/profileModel.js";

/**
 * GET worker profile
 */
export const getWorkerProfile = async (req, res) => {
  try {
    const worker = await Worker.findOne({ user: req.user.userId });

    if (!worker) {
      return res.status(404).json({
        success: false,
        message: "Worker profile not found",
      });
    }

    res.status(200).json({
      success: true,
      data: worker,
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
export const upsertWorkerProfile = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      bio,
      hourlyRate,
      skills,
    } = req.body;

    const worker = await Worker.findOneAndUpdate(
      { user: req.user.userId },
      {
        name,
        email,
        phone,
        bio,
        hourlyRate,
        skills,
      },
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
export const updateWorkerSkills = async (req, res) => {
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
