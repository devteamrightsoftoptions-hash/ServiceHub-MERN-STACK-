import JobCategory from "../../models/Category/categoryModel.js";

// Get all categories (for workers and public)
export const getAllCategories = async (req, res) => {
  try {
    const categories = await JobCategory.find({ isActive: true })
      .sort({ name: 1 });
    
    res.status(200).json({
      success: true,
      data: categories
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching categories",
      error: error.message
    });
  }
};

// Admin: Create new category
export const createCategory = async (req, res) => {
  try {
    const { name, description, icon } = req.body;

    // Check if category already exists
    const existingCategory = await JobCategory.findOne({ name: name.trim() });
    if (existingCategory) {
      return res.status(400).json({
        success: false,
        message: "Category already exists"
      });
    }

    const category = new JobCategory({
      name: name.trim(),
      description: description?.trim(),
      icon: icon || "🔧",
      createdBy: req.user.userId
    });

    await category.save();

    res.status(201).json({
      success: true,
      message: "Category created successfully",
      data: category
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating category",
      error: error.message
    });
  }
};

// Admin: Update category
export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, icon, isActive } = req.body;

    const category = await JobCategory.findById(id);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found"
      });
    }

    // Check if name is being changed and if new name already exists
    if (name && name.trim() !== category.name) {
      const existingCategory = await JobCategory.findOne({ name: name.trim() });
      if (existingCategory) {
        return res.status(400).json({
          success: false,
          message: "Category with this name already exists"
        });
      }
    }

    const updatedCategory = await JobCategory.findByIdAndUpdate(
      id,
      {
        ...(name && { name: name.trim() }),
        ...(description !== undefined && { description: description?.trim() }),
        ...(icon !== undefined && { icon }),
        ...(isActive !== undefined && { isActive })
      },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Category updated successfully",
      data: updatedCategory
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating category",
      error: error.message
    });
  }
};

// Admin: Delete category
export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await JobCategory.findById(id);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found"
      });
    }

    // Soft delete by setting isActive to false
    await JobCategory.findByIdAndUpdate(id, { isActive: false });

    res.status(200).json({
      success: true,
      message: "Category deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting category",
      error: error.message
    });
  }
};

// Admin: Get category stats
export const getCategoryStats = async (req, res) => {
  try {
    const totalCategories = await JobCategory.countDocuments();
    const activeCategories = await JobCategory.countDocuments({ isActive: true });
    const inactiveCategories = totalCategories - activeCategories;

    res.status(200).json({
      success: true,
      data: {
        totalCategories,
        activeCategories,
        inactiveCategories
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching category stats",
      error: error.message
    });
  }
};
