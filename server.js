require("dotenv").config();
const mongoose = require("mongoose");
const express = require("express");
const Product = require("./models/Product");
const app = express();

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("Connected to MongoDB Atlas!");

        app.listen(3000, () => {
            console.log("Server is running on http://localhost:3000");
        });
    })
    .catch((error) => {
        console.error("MongoDB connection error:", error);
    });
app.use(express.json());
app.use(express.static("public"));

app.get("/products/:id", async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json(product);

    } catch (error) {
        res.status(400).json({
            message: "Invalid product ID"
        });
    }
});



app.get("/products", async (req, res) => {
    try {
        const filter = {};

        if (req.query.maxPrice) {
            const maxPrice = Number(req.query.maxPrice);

            if (Number.isNaN(maxPrice) || maxPrice <= 0) {
                return res.status(400).json({
                    message: "maxPrice must be a valid number greater than 0"
                });
            }

            filter.price = { $lte: maxPrice };
        }

        if (req.query.inStock !== undefined) {
            if (req.query.inStock !== "true" && req.query.inStock !== "false") {
                return res.status(400).json({
                    message: "inStock must be true or false"
                });
            }

            filter.inStock = req.query.inStock === "true";
        }

        const products = await Product.find(filter);

        res.json(products);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching products"
        });
    }
});




app.post("/products", async (req, res) => {

    const { name, price, inStock } = req.body;

    if (typeof name !== "string" || name.trim() === "") {
        return res.status(400).json({
            message: "Invalid product name"
        });
    }

    if (typeof price !== "number" || price <= 0) {
        return res.status(400).json({
            message: "Invalid product price"
        });
    }

    if (typeof inStock !== "boolean") {
        return res.status(400).json({
            message: "Invalid product inStock status"
        });
    }

    try {
        const newProduct = await Product.create({ name, price, inStock });

        res.status(201).json(newProduct);

   } catch (error) {
    console.error("Error creating product:", error);

    res.status(500).json({
        message: "Error creating product"
    });
}
});



app.put("/products/:id", async (req, res) => {

    const id = req.params.id;
    const { name, price, inStock } = req.body;

    if (typeof name !== "string" || name.trim() === "") {
        return res.status(400).json({
            message: "Invalid product name"
        });
    }

    if (typeof price !== "number" || price <= 0) {
        return res.status(400).json({
            message: "Invalid product price"
        });
    }

    if (typeof inStock !== "boolean") {
        return res.status(400).json({
            message: "Invalid product inStock status"
        });
    }

    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            { name, price, inStock },
            { new: true, runValidators: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json(updatedProduct);

    } catch (error) {
        res.status(400).json({
            message: "Invalid product ID or update data"
        });
    }
});


app.patch("/products/:id", async (req, res) => {

    const id = req.params.id;

    const allowedFields = ["name", "price", "inStock"];

if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({
            message: "Request body cannot be empty"
        });
    }

    if (Object.keys(req.body).some(field => !allowedFields.includes(field))) {
        return res.status(400).json({
            message: "Invalid product field"
        });
    }

    if (req.body.price !== undefined && (typeof req.body.price !== "number" || req.body.price <= 0)) {
        return res.status(400).json({
            message: "Invalid product price"
        });
    }

    if (req.body.name !== undefined && (typeof req.body.name !== "string" || req.body.name.trim() === "")) {
        return res.status(400).json({
            message: "Invalid product name"
        });
    }

    if (req.body.inStock !== undefined && typeof req.body.inStock !== "boolean") {
        return res.status(400).json({
            message: "Invalid product inStock status"
        });
    }

    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json(updatedProduct);

    } catch (error) {
        res.status(400).json({
            message: "Invalid product ID or update data"
        });
    }
}); 


app.delete("/products/:id", async (req, res) => {

    const id = req.params.id;

    try {
        const deletedProduct = await Product.findByIdAndDelete(id);

        if (!deletedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json({
            message: "Product deleted successfully",
            product: deletedProduct
        });

    } catch (error) {
        res.status(400).json({
            message: "Invalid product ID"
        });
    }
});

