const prisma = require("../db");
const {
  findProducts,
  findProductById,
  addProduct,
  removeProduct,
  updateProductById,
} = require("./product.repository");

const getAllProducts = async () => {
  const products = await findProducts();

  return products;
};

const getProductById = async (id) => {
  const product = await findProductById(id);
  if (!product) {
    throw new Error("Product not found");
  }
  return product;
};

const createProduct = async (newProductData) => {
  const product = await addProduct(newProductData);

  return product;
};

const deleteProduct = async (id) => {
  await getProductById(id);

  await removeProduct(id);
};

const editProductById = async (id, productData) => {
  await getProductById(id);

  const product = await updateProductById(id, productData);

  return product;
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct,
  editProductById,
};
