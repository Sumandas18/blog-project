const express = require("express");
const {
  renderProductList,
  renderCreateForm,
  createFromView,
  renderEditForm,
  updateFromView,
  softDeleteFromView,
  renderProductDetail,
} = require("../controllers/productViewController");

const router = express.Router();

router.get("/", renderProductList);
router.get("/create", renderCreateForm);
router.post("/create", createFromView);
router.get("/:id", renderProductDetail);
router.get("/:id/edit", renderEditForm);
router.post("/:id/edit", updateFromView);
router.post("/:id/delete", softDeleteFromView);

module.exports = router;
