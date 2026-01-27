// import jwt from "jsonwebtoken";
// // import User from "../models/userModel.js"


// const authMiddleware = (req, res, next) => {
//   try {
//     const authHeader = req.headers.authorization;

//     // Check token
//     if (!authHeader || !authHeader.startsWith("Bearer ")) {
//       return res.status(401).json({
//         success: false,
//         message: "Authorization token missing"
//       });
//     }

//     const token = authHeader.split(" ")[1];

//     // Verify token
//     const decoded = jwt.verify(
//       token,
//       process.env.JWT_SECRET || "your secret key"
//     );

//     req.user = {
//       userId: decoded.userId,
//       role: decoded.role
//     };

//     next();
//   } catch (error) {
//     return res.status(401).json({
//       success: false,
//       message: "Invalid or expired token"
//     });
//   }
// };

// export default authMiddleware;


import jwt from "jsonwebtoken";
import User from "../models/userModel.js"

/**
 * Authentication Middleware
 * Verifies JWT and attaches user info to request
 */
const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // Check if Authorization header exists
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Not authorized, token missing"
      });
    }

    // Extract token
    const token = authHeader.split(" ")[1];

    // Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "your secret key"
    );

    // Attach user info to request
    req.user = {
      userId: decoded.userId,
      role: decoded.role
    };

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Not authorized, token invalid"
    });
  }
};

export default authMiddleware;
