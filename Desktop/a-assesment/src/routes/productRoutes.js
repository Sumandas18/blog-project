const express = require("express");
const {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  softDeleteProduct,
} = require("../controllers/productController");

const router = express.Router();

router.route("/").post(createProduct).get(getAllProducts);
router.route("/:id").get(getProductById).put(updateProduct).delete(softDeleteProduct);

module.exports = router;
