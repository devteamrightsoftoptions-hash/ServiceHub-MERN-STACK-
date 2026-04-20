import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import User from "../models/userModel.js"
import Worker from "../models/Worker/profileModel.js"

const validatePassword = (password) => {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    if (password.length < minLength) return 'Password must be at least 8 characters long';
    if (!hasUpperCase) return 'Password must contain at least one uppercase letter';
    if (!hasLowerCase) return 'Password must contain at least one lowercase letter';
    if (!hasNumber) return 'Password must contain at least one number';
    if (!hasSpecialChar) return 'Password must contain at least one special character';
    return null;
};

export const register = async (req, res) => {
    try {
        const { username, email, password, role } = req.body
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({ message: "User already Exists" })
        }

        const passwordError = validatePassword(password);
        if (passwordError) {
            return res.status(400).json({ success: false, message: passwordError });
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
            message: "User registered Successfully",
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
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

// NEW: Worker Registration with Profile
export const registerWorker = async (req, res) => {
    try {
        const {
            username,
            email,
            password,
            phone,
            bio,
            skills,
            hourlyRate,
            location,
            category,
            categories
        } = req.body

        // Check if user already exists
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User with this email already exists"
            })
        }

        // Validate category/categories
        const finalCategories = categories || (category ? [category] : []);
        if (finalCategories.length === 0) {
            return res.status(400).json({
                success: false,
                message: "At least one category is required"
            })
        }

        const passwordError = validatePassword(password);
        if (passwordError) {
            return res.status(400).json({ success: false, message: passwordError });
        }

        // Create user account first
        const hashedPassword = await bcrypt.hash(password, 10)
        const user = new User({
            username,
            email,
            password: hashedPassword,
            role: 'worker'
        })
        await user.save()

        // Filter skills to only include valid ones
        const allowedSkills = [
            "Plumbing", "Electrical", "Carpentry", "Painting", "HVAC", "Roofing",
            "Flooring", "Landscaping", "Wiring", "Panel Installation", "Maintenance",
            "Pipe Fitting", "Installation", "Repair", "Furniture Making", "Woodwork",
            "Construction", "Brick Work", "Plastering", "Wall Painting", "Texture",
            "Polish", "Arc Welding", "MIG Welding", "Fabrication", "General Work",
            "Cleaning", "Mechanic"
        ];

        const validSkills = (skills || []).filter(skill => allowedSkills.includes(skill));

        // Create worker profile linked to user
        const worker = new Worker({
            user: user._id,
            name: username,
            email,
            phone,
            bio,
            categories: finalCategories, 
            skills: validSkills,
            hourlyRate: hourlyRate || 0,
            address: location,
            isVerified: false // Workers start as unverified
        })
        await worker.save()

        // Generate JWT token
        const token = jwt.sign(
            {
                userId: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "24h" }
        )

        res.status(201).json({
            success: true,
            message: "Worker registered successfully. Please complete your profile and wait for verification.",
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            },
            worker: {
                id: worker._id,
                name: worker.name,
                skills: worker.skills,
                hourlyRate: worker.hourlyRate,
                isVerified: worker.isVerified
            }
        })

    } catch (error) {
        console.error("Worker registration error", error);
        res.status(500).json({
            success: false,
            message: "Error in worker registration",
            error: error.message
        })
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({ message: "User Not Found" })
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid Credentials" })
        }
        const token = jwt.sign(
            { userId: user._id, role: user.role },
            process.env.JWT_SECRET || "your secret key",
            { expiresIn: "24h" }
        )
        res.status(200).json({
            success: true,
            message: "Login Successfull",
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        })

    } catch (error) {
        console.error("Login error", error);
        res.status(500).json
            ({
                success: false,
                message: "Error",
                error: error.message

            })

    }
}
export const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Admin not found" });
        }

        if (user.role !== 'admin') {
            return res.status(403).json({ message: "Access denied. Admin only." });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign(
            { userId: user._id, role: user.role },
            process.env.JWT_SECRET || "your secret key",
            { expiresIn: "24h" }
        );

        res.status(200).json({
            success: true,
            message: "Admin login successful",
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Admin login error", error);
        res.status(500).json({
            success: false,
            message: "Error in admin login",
            error: error.message
        });
    }
};

export const updateProfile = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { username, email, password, phone, profileImage } = req.body;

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
        if (phone) user.phone = phone;
        if (profileImage) user.profileImage = profileImage;

        // Update password (optional)
        if (password) {
            const passwordError = validatePassword(password);
            if (passwordError) {
                return res.status(400).json({ success: false, message: passwordError });
            }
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
                role: user.role,
                phone: user.phone,
                profileImage: user.profileImage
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

export const getProfile = async (req, res) => {
    try {
        const userId = req.user.userId;
        const user = await User.findById(userId).select("-password");
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        res.status(200).json({
            success: true,
            data: {
                id: user._id,
                _id: user._id,
                username: user.username,
                email: user.email,
                role: user.role,
                phone: user.phone,
                profileImage: user.profileImage
            }
        });
    } catch (error) {
        console.error("Get profile error:", error);
        res.status(500).json({
            success: false,
            message: "Error fetching profile",
            error: error.message
        });
    }
};
