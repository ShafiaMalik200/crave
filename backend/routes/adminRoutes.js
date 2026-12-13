
const express = require("express");
const router = express.Router();

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const Admin = require("../models/admin");
const Order = require("../models/Order");
const Product = require("../models/Product");
const authMiddleware = require("../middleware/authMiddleware");

// ADMIN LOGIN
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: "Username and password are required."
      });
    }

    const admin = await Admin.findOne({
      $or: [
        { username },
        { email: username.toLowerCase() }
      ]
    });

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid username or password."
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      admin.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid username or password."
      });
    }

    const token = jwt.sign(
      {
        id: admin._id,
        role: admin.role
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      success: true,
      message: "Admin login successful!",
      token,
      admin: {
        id: admin._id,
        username: admin.username,
        email: admin.email,
        role: admin.role
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET ALL ORDERS (ADMIN ONLY)
router.get("/orders", authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// UPDATE ORDER STATUS (ADMIN ONLY)
router.patch(
  "/orders/:id/status",
  authMiddleware,
  async (req, res) => {
    try {
      const { orderStatus } = req.body;

      const allowedStatuses = [
        "PLACED",
        "CONFIRMED",
        "PREPARING",
        "OUT_FOR_DELIVERY",
        "DELIVERED",
        "CANCELLED"
      ];

      if (!allowedStatuses.includes(orderStatus)) {
        return res.status(400).json({
          success: false,
          message: "Invalid order status."
        });
      }

      const order = await Order.findByIdAndUpdate(
        req.params.id,
        { orderStatus },
        { returnDocument: "after", runValidators: true }
      );

      if (!order) {
        return res.status(404).json({
          success: false,
          message: "Order not found."
        });
      }

      res.status(200).json({
        success: true,
        message: "Order status updated successfully!",
        order
      });

    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
);

// SYNC PRODUCTS TO DATABASE (ADMIN ONLY)
router.post("/products/sync", authMiddleware, async (req, res) => {
  try {
    const { products } = req.body;

    if (!Array.isArray(products) || products.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Products array is required."
      });
    }

    if (products.length > 100) {
      return res.status(400).json({
        success: false,
        message: "Maximum 100 products allowed per request."
      });
    }

    const validProducts = products.every((product) =>
      product &&
      Number.isInteger(Number(product.id)) &&
      typeof product.slug === "string" &&
      product.slug.trim() &&
      typeof product.name === "string" &&
      product.name.trim() &&
      typeof product.desc === "string" &&
      typeof product.price === "number" &&
      product.price >= 0 &&
      typeof product.category === "string" &&
      typeof product.image === "string" &&
      product.image.trim()
    );

    if (!validProducts) {
      return res.status(400).json({
        success: false,
        message: "One or more products have invalid or missing fields."
      });
    }

    const operations = products.map((product) => ({
      updateOne: {
        filter: { slug: product.slug },
        update: {
          $set: {
            legacyId: Number(product.id),
            slug: product.slug,
            name: product.name,
            description: product.desc,
            price: product.price,
            category: product.category,
            image: product.image,
            available: true
          }
        },
        upsert: true
      }
    }));

    const result = await Product.bulkWrite(operations);

    res.status(200).json({
      success: true,
      message: "Products synced successfully!",
      inserted: result.upsertedCount,
      updated: result.modifiedCount
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
