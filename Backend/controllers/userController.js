import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import User from "../models/userModel.js"

export const register = async (req, res) => {
    try {
        const { username, email, password, role } = req.body
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({ message: "USer already Exists" })
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        const user = new User({
            username,
            email,
            password: hashedPassword,
            role
        })
        await user.save()
        
          const token = jwt.sign(
            {
           userId: user._id,
            role: user.role
           },
          process.env.JWT_SECRET,
         { expiresIn: "24h" }
         );


        res.status(201).json({
            success: true,
            message: "USer registered Successfully",
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email

            }
        })

    } catch (error) {
        console.error("Registration error", error);
        res.status(500).json({
            success: false,
            message: "Error in registration",
            error: error.message
        })

    }
}

export const login = async  (req, res) => {
    try {
        const {email , password } = req.body;
        const user = await User.findOne({email})
        if(!user) {
            return res.status(400).json({ message: "User Not Found"})
        }
const isMatch = await bcrypt.compare(password, user.password)
if(!isMatch) {
    return res.status(400).json({message: "Invalid Credentials"})
}
const token = jwt.sign(
    {userId: user._id, role: user.role},
    process.env.JWT_SECRET || "your secret key",
    {expiresIn: "24h"}
)
res.status(200).json({
    success: true,
    message: "Login Successfull",
    token,
    user: {
        id: user._id,
        username:user.username,
        email: user.email
    }
})

    } catch (error) {
        console.error("Login error",error);
        res.status(500).json 
        ({
            success:false,
            message: "Error",
            error: error.message

        })
        
    }
}
export const updateProfile = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { username, email, password } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check email uniqueness
    if (email && email !== user.email) {
      const emailExists = await User.findOne({ email });
      if (emailExists) {
        return res.status(400).json({ message: "Email already in use" });
      }
      user.email = email;
    }

    if (username) user.username = username;

    // Update password (optional)
    if (password) {
      const hashedPassword = await bcrypt.hash(password, 8);
      user.password = hashedPassword;
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({
      success: false,
      message: "Error updating profile",
      error: error.message
    });
  }
};



