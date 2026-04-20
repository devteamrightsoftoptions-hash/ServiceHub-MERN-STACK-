import mongoose from "mongoose";
import JobCategory from "../models/Category/categoryModel.js";
import User from "../models/userModel.js";
import dotenv from "dotenv";

dotenv.config();

const seedCategories = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/servicehub");
    console.log("Connected to MongoDB");

    // Find an admin user to assign as createdBy
    const adminUser = await User.findOne({ role: "admin" });
    if (!adminUser) {
      console.log("No admin user found. Creating one first...");
      const newAdmin = new User({
        username: "admin",
        email: "admin@servicehub.com",
        password: "admin123", // You should change this
        role: "admin"
      });
      await newAdmin.save();
      console.log("Admin user created");
    }

    const admin = await User.findOne({ role: "admin" });

    // Default categories
    const defaultCategories = [
      {
        name: "Plumbing",
        description: "Professional plumbing services including installation, repair, and maintenance",
        icon: "🔧",
        createdBy: admin._id
      },
      {
        name: "Electrical",
        description: "Electrical installation, repair, and maintenance services",
        icon: "⚡",
        createdBy: admin._id
      },
      {
        name: "Carpentry",
        description: "Woodworking, furniture making, and carpentry services",
        icon: "🔨",
        createdBy: admin._id
      },
      {
        name: "Painting",
        description: "Interior and exterior painting services",
        icon: "🎨",
        createdBy: admin._id
      },
      {
        name: "HVAC",
        description: "Heating, ventilation, and air conditioning services",
        icon: "❄️",
        createdBy: admin._id
      },
      {
        name: "Roofing",
        description: "Roof installation, repair, and maintenance",
        icon: "🏠",
        createdBy: admin._id
      },
      {
        name: "Flooring",
        description: "Floor installation and repair services",
        icon: "🪵",
        createdBy: admin._id
      },
      {
        name: "Landscaping",
        description: "Garden and landscape design and maintenance",
        icon: "🌿",
        createdBy: admin._id
      },
      {
        name: "Cleaning",
        description: "Professional cleaning services for residential and commercial properties",
        icon: "🧹",
        createdBy: admin._id
      },
      {
        name: "Mechanic",
        description: "Vehicle repair and maintenance services",
        icon: "🚗",
        createdBy: admin._id
      }
    ];

    // Clear existing categories
    await JobCategory.deleteMany({});
    console.log("Cleared existing categories");

    // Insert new categories
    const insertedCategories = await JobCategory.insertMany(defaultCategories);
    console.log(`Successfully created ${insertedCategories.length} categories:`);
    insertedCategories.forEach(cat => {
      console.log(`- ${cat.icon} ${cat.name}`);
    });

    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  } catch (error) {
    console.error("Error seeding categories:", error);
    process.exit(1);
  }
};

seedCategories();
