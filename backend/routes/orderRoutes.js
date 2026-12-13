
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Order = require("../models/Order");
const Product = require("../models/Product");

const DELIVERY_FEE = 150;

const OFFERS = {
  o1: { name: "The Big Crave Combo", price: 1650 },
  o2: { name: "Pizza Night", price: 1550 },
  o3: { name: "Bucket of Crunch", price: 999 }
};

router.post("/", async (req, res) => {
  try {
    const {
      customerName,
      phone,
      deliveryAddress,
      items,
      paymentMethod
    } = req.body;

    if (
      !customerName?.trim() ||
      !phone?.trim() ||
      !deliveryAddress?.trim() ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required order details."
      });
    }

    if (paymentMethod !== "COD") {
      return res.status(400).json({
        success: false,
        message: "Only Cash on Delivery is available."
      });
    }

    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const quantity = Number(item.quantity);

      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 50) {
        return res.status(400).json({
          success: false,
          message: "Invalid item quantity."
        });
      }

      if (item.itemType === "OFFER") {
        const offer = OFFERS[item.offerId];

        if (!offer) {
          return res.status(400).json({
            success: false,
            message: "Invalid or unavailable offer."
          });
        }

        subtotal += offer.price * quantity;

        orderItems.push({
          itemType: "OFFER",
          offerId: item.offerId,
          name: offer.name,
          quantity,
          price: offer.price
        });

        continue;
      }

      if (
        !item.productId ||
        !mongoose.isValidObjectId(item.productId)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid product ID."
        });
      }

      const product = await Product.findOne({
        _id: item.productId,
        available: true
      });

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "A product was not found or is unavailable."
        });
      }

      subtotal += product.price * quantity;

      orderItems.push({
        itemType: "PRODUCT",
        product: product._id,
        name: product.name,
        quantity,
        price: product.price
      });
    }

    const totalAmount = subtotal + DELIVERY_FEE;

    const order = await Order.create({
      customerName: customerName.trim(),
      phone: phone.trim(),
      deliveryAddress: deliveryAddress.trim(),
      items: orderItems,
      deliveryFee: DELIVERY_FEE,
      totalAmount,
      paymentMethod: "COD"
    });

    return res.status(201).json({
      success: true,
      message: "Order placed successfully!",
      order
    });

  } catch (error) {
    console.error("Order Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to place order."
    });
  }
});

module.exports = router;
