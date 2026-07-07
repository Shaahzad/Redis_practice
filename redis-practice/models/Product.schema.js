import mongoose from "mongoose"

const ProductSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    }
},
{timestamps: true})

const product = mongoose.model("Product", ProductSchema)

export default product