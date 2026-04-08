const mongoose = require("mongoose");
const slugify = require("slugify");
const DEFAULT_IMAGE_URL = "https://placehold.co/600x400?text=No+Image";

const variantSchema = new mongoose.Schema(
  {
    size: { type: String, trim: true },
    color: { type: String, trim: true },
    sku: { type: String, trim: true, unique: true, sparse: true },
    stock: { type: Number, default: 0, min: 0 },
    price: { type: Number, min: 0 },
  },
  { _id: false }
);

const imageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    alt: { type: String, trim: true },
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 150 },
    slug: { type: String, unique: true, index: true },
    description: { type: String, trim: true, maxlength: 5000 },
    shortDescription: { type: String, trim: true, maxlength: 500 },

    brand: { type: String, trim: true, index: true },
    category: { type: String, required: true, trim: true, index: true },
    subcategory: { type: String, trim: true },

    price: { type: Number, required: true, min: 0, index: true },
    discountPrice: { type: Number, min: 0 },
    currency: { type: String, default: "USD", uppercase: true, trim: true },

    variants: { type: [variantSchema], default: [] },
    images: {
      type: [imageSchema],
      default: [{ url: DEFAULT_IMAGE_URL, alt: "Default product image" }],
    },
    tags: { type: [String], default: [] },

    status: {
      type: String,
      enum: ["draft", "active", "archived"],
      default: "draft",
      index: true,
    },
    isDeleted: { type: Boolean, default: false, index: true },

    ratings: {
      average: { type: Number, default: 0, min: 0, max: 5, index: true },
      count: { type: Number, default: 0, min: 0 },
    },
  },
  { timestamps: true }
);

productSchema.index({ name: "text", description: "text", tags: "text" });

productSchema.pre("validate", function handleSlug() {
  if (this.isModified("name") || !this.slug) {
    this.slug = slugify(this.name || "", { lower: true, strict: true });
  }
  if (!this.images || this.images.length === 0) {
    this.images = [{ url: DEFAULT_IMAGE_URL, alt: "Default product image" }];
  }
});

productSchema.pre("save", function validateDiscount() {
  if (this.discountPrice && this.discountPrice > this.price) {
    throw new Error("Discount price cannot be greater than base price");
  }
});

module.exports = mongoose.model("Product", productSchema);
