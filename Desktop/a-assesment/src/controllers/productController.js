const Product = require("../models/Product");
const APIFeatures = require("../utils/apiFeatures");
const DEFAULT_IMAGE_URL = "https://placehold.co/600x400?text=No+Image";

const createProduct = async (req, res, next) => {
  try {
    if (!req.body.images || req.body.images.length === 0) {
      req.body.images = [{ url: DEFAULT_IMAGE_URL, alt: "Default product image" }];
    }
    const product = await Product.create(req.body);
    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

const getAllProducts = async (req, res, next) => {
  try {
    const baseQuery = Product.find({ isDeleted: false });
    const apiFeatures = new APIFeatures(baseQuery, req.query)
      .search()
      .filter()
      .sort()
      .limitFields()
      .paginate();

    const products = await apiFeatures.query;
    const total = await Product.countDocuments({
      isDeleted: false,
      ...(req.query.category && { category: req.query.category }),
      ...(req.query.brand && { brand: req.query.brand }),
      ...(req.query.status && { status: req.query.status }),
    });

    res.status(200).json({
      success: true,
      count: products.length,
      total,
      pagination: apiFeatures.pagination,
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findOne({
      _id: req.params.id,
      isDeleted: false,
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    if (req.body.images && req.body.images.length === 0) {
      req.body.images = [{ url: DEFAULT_IMAGE_URL, alt: "Default product image" }];
    }
    const product = await Product.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      req.body,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

const softDeleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true, status: "archived" },
      { new: true }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Product soft deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  softDeleteProduct,
};
