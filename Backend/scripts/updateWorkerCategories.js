import mongoose from "mongoose";
import JobCategory from "../models/Category/categoryModel.js";
import Worker from "../models/Worker/profileModel.js";
import dotenv from "dotenv";

dotenv.config();

const updateWorkerCategories = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    // Get all categories
    const categories = await JobCategory.find({});
    console.log(`Found ${categories.length} categories`);

    // Get all workers without categories
    const workersWithoutCategory = await Worker.find({ category: { $exists: false } });
    console.log(`Found ${workersWithoutCategory.length} workers without categories`);

    if (workersWithoutCategory.length === 0) {
      console.log("All workers already have categories assigned!");
      return;
    }

    // Update each worker with a random category
    for (const worker of workersWithoutCategory) {
      const randomCategory = categories[Math.floor(Math.random() * categories.length)];
      
      await Worker.findByIdAndUpdate(worker._id, {
        category: randomCategory._id
      });
      
      console.log(`Updated worker "${worker.name}" with category "${randomCategory.name}"`);
    }

    console.log("Successfully updated all workers with categories!");

    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  } catch (error) {
    console.error("Error updating worker categories:", error);
    process.exit(1);
  }
};

updateWorkerCategories();
