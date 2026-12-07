let products = [
	{ id: 101, name: "Wireless Mouse", price: 79.90, stock: 25 },
	{ id: 102, name: "Mechanical Keyboard", price: 199.00, stock: 10 },
	{ id: 103, name: "USB-C Hub", price: 59.50, stock: 0 }
]

exports.getAllProducts = (req, res) => {
    res.json(products)
}

exports.getProductById = (req, res) => {
    const productId = req.params.id
    const filteredProduct = products.find(p => p.id == productId)
    res.json(filteredProduct)
}

exports.addNewProduct = (req, res) => {
    const newProduct = req.body
    products.push(newProduct)
    res.status(201).json(newProduct)
}

exports.updateProduct = (req, res) => {
    const productId = req.params.id
    const product = products.find(p => p.id == productId)
    if (!product) {
        return res.status(404).json({ message: "Product not found" })
    }

    const { name, price, stock } = req.body

    if (name !== undefined) product.name = name
    if (price !== undefined) product.price = price
    if (stock !== undefined) product.stock = stock

    res.json(product)
}

exports.deleteProduct = (req, res) => {
    const productId = req.params.id
    const index = products.findIndex(p => p.id === productId)

    if (index === -1) { // -1 = no productn
        return res.status(404).json({ message: "Product not found" })
    }

    const deletedProduct = products.splice(index, 1)[0]
    res.json({ message: "Product deleted", deletedProduct: deletedProduct, newProduct: products })
}