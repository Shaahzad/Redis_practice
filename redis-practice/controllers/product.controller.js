import product from "../models/Product.schema";



const createProduct = async () => {
    try {
        const newProduct = new product({
            name: "Gaming Laptop",
            price: 60000
        })
        await newProduct.save()
    } catch (error) {
        console.error("Error saving product:", error.message);
    }
}