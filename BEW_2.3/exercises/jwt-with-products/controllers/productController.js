const Product = require("../models/Product")

exports.allProducts = async (req, res) => {
    res.json(await Product.find())
}

exports.getProductById = async (req, res) => {
    res.json(await Product.findById(req.params.id))
}

exports.createProduct = async (req, res) => {
    try {
        const product = new Product(req.body)
        await product.save()
        res.status(201).json(product)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

exports.updateProduct = async (req, res) => {
    try {
        const productId = req.params.id
        const product = await Product.findById(productId)

        const { name, description, price, category, inStock, imageUrl } = req.body

        if (name !== undefined) product.name = name
        if (description !== undefined) product.description = description
        if (price !== undefined && price >= 1) product.price = price
        if (category !== undefined) product.category = category
        if (inStock !== undefined) product.inStock = inStock
        if (imageUrl !== undefined) product.imageUrl = imageUrl

        await product.save()
        res.status(201).json(product)
    } catch (err) {
        res.status(400).json({ error: err.message })
    }
}

exports.deleteProduct = async (req, res) => {
    const productId = req.params.id
    const deletedProduct = await Product.findByIdAndDelete(productId)
    const remainingProduct = await Product.find()

    const response = {
        message: "Product deleted",
        deletedProduct: deletedProduct,
        remainingProduct, remainingProduct
    }
    res.json(response)
}