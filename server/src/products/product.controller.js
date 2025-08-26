const express = require("express");
const prisma = require("../db");
const router = express.Router();
const {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct,
  editProductById,
} = require("./product.service");

router.get("/", async (req, res) => {
  const products = await getAllProducts();
  res.send(products);
});

router.get("/:id", async (req, res) => {
  try {
    const productId = req.params.id;
    const product = await getProductById(productId);
    res.send(product);
  } catch (error) {
    res.status(404).send(error.message);
  }
});

router.post("/", async (req, res) => {
  try {
    const newProductData = req.body;
    const product = await createProduct(newProductData);
    res.send({
      data: product,
      message: "Product created successfully",
    });
  } catch (error) {
    res.status(400).send(error.message);
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const productId = req.params.id;
    await deleteProduct(productId);
    res.send({
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(404).send(error.message);
  }
});

router.put("/:id", async (req, res) => {
  const productId = req.params.id;
  const productData = req.body;

  if (
    !(
      productData.name &&
      productData.price &&
      productData.description &&
      productData.image
    )
  ) {
    return res.status(400).send({
      message: "fields are missing",
    });
  }

  const product = await editProductById(productId, productData);
  res.send({
    data: product,
    message: "Product updated successfully",
  });
});

router.patch("/:id", async (req, res) => {
  try {
    const productId = req.params.id;
    const productData = req.body;

    const product = await editProductById(productId, productData);
    res.send({
      data: product,
      message: "Product updated successfully",
    });
  } catch (error) {
    res.status(404).send(error.message);
  }
});

module.exports = router;
