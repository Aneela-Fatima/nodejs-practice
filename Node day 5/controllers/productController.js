// Mock Database (Usually this would be a Model file talking to a DB!)
const productsDb = [
    { id: 1, name: "Mechanical Keyboard", price: 89.99 },
    { id: 2, name: "Wireless Gaming Mouse", price: 49.99 },
    { id: 3, name: "4K Ultra-Wide Monitor", price: 349.99 }
];

// Controller Function 1: Get single product
export const getProductById = (req, res) => {
    const { productId } = req.params;
    console.log(`🧠 Controller: Fetching product ${productId}`);

    const product = productsDb.find(p => p.id === Number(productId));

    if (product) {
        res.json({ success: true, data: product });
    } else {
        res.status(404).json({ success: false, error: "Product not found" });
    }
};

// Controller Function 2: Get all products
export const getAllProducts = (req, res) => {
    console.log("🧠 Controller: Fetching all products");
    res.json({ success: true, data: productsDb });
};