const prisma = require('../db');

const findProducts = async () => {
    const products = await prisma.product.findMany();
    return products;
}

const findProductById = async (id) => {
    const product = await prisma.product.findUnique({
        where: { id },
    });
    return product;
};

const addProduct = async (newProductData) => {
    const product = await prisma.product.create({
        data: {
            name: newProductData.name,
            price: newProductData.price,
            description: newProductData.description,
            image: newProductData.image,
        },
    });
    return product;
};

const removeProduct = async (id) => {
    await prisma.product.delete({
        where: { id },
    });
};

const updateProductById = async (id, productData) => {
    await findProductById(id);

    const product = await prisma.product.update({
        where: { id },
        data: {
            name: productData.name,
            price: productData.price,
            description: productData.description,
            image: productData.image,
        },
    });

    return product;
};

module.exports = {
    findProducts,
    findProductById,
    addProduct,
    removeProduct,
    updateProductById
}