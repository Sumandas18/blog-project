const Product = require("../models/Product");
const DEFAULT_IMAGE_URL = "https://placehold.co/600x400?text=No+Image";

const renderProductList = async (req, res, next) => {
  try {
    const products = await Product.find({ isDeleted: false }).sort("-createdAt").lean();
    res.render("products/index", { products });
  } catch (error) {
    next(error);
  }
};

const renderCreateForm = (req, res) => {
  res.render("products/create");
};

const createFromView = async (req, res, next) => {
  try {
    const payload = {
      name: req.body.name,
      description: req.body.description,
      shortDescription: req.body.shortDescription,
      brand: req.body.brand,
      category: req.body.category,
      subcategory: req.body.subcategory,
      price: Number(req.body.price),
      discountPrice: req.body.discountPrice ? Number(req.body.discountPrice) : undefined,
      currency: req.body.currency || "USD",
      status: req.body.status || "draft",
      images: req.body.imageUrl
        ? [{ url: req.body.imageUrl, alt: req.body.imageAlt || "" }]
        : [{ url: DEFAULT_IMAGE_URL, alt: "Default product image" }],
      tags: req.body.tags ? req.body.tags.split(",").map((tag) => tag.trim()).filter(Boolean) : [],
    };

    await Product.create(payload);
    res.redirect("/products");
  } catch (error) {
    next(error);
  }
};

const renderEditForm = async (req, res, next) => {
  try {
    const product = await Product.findOne({ _id: req.params.id, isDeleted: false }).lean();
    if (!product) return res.status(404).send("Product not found");
    return res.render("products/edit", { product });
  } catch (error) {
    return next(error);
  }
};

const updateFromView = async (req, res, next) => {
  try {
    const updateData = {
      name: req.body.name,
      description: req.body.description,
      shortDescription: req.body.shortDescription,
      brand: req.body.brand,
      category: req.body.category,
      subcategory: req.body.subcategory,
      price: Number(req.body.price),
      discountPrice: req.body.discountPrice ? Number(req.body.discountPrice) : undefined,
      currency: req.body.currency || "USD",
      status: req.body.status || "draft",
      images: req.body.imageUrl
        ? [{ url: req.body.imageUrl, alt: req.body.imageAlt || "" }]
        : [{ url: DEFAULT_IMAGE_URL, alt: "Default product image" }],
      tags: req.body.tags ? req.body.tags.split(",").map((tag) => tag.trim()).filter(Boolean) : [],
    };

    await Product.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      updateData,
      { runValidators: true }
    );

    res.redirect("/products");
  } catch (error) {
    next(error);
  }
};

const softDeleteFromView = async (req, res, next) => {
  try {
    await Product.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true, status: "archived" }
    );
    res.redirect("/products");
  } catch (error) {
    next(error);
  }
};

const renderProductDetail = async (req, res, next) => {
  try {
    const product = await Product.findOne({ _id: req.params.id, isDeleted: false }).lean();
    if (!product) return res.status(404).send("Product not found");
    return res.render("products/show", { product });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  renderProductList,
  renderCreateForm,
  createFromView,
  renderEditForm,
  updateFromView,
  softDeleteFromView,
  renderProductDetail,
};
