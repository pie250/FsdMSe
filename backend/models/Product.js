const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  productName: {
    type: String,
    required: true
  },

  productCode: {
    type: String,
    required: true
  },

  category: String,

  supplierName: {
    type: String,
    required: true
  },

  quantity: Number,

  reorderLevel: Number,

  unitPrice: Number,

  manufactureDate: Date,

  productType: {
    type: String,
    enum: ["Raw", "Finished", "Device"]
  },

  status: String
});

module.exports = mongoose.model("Product", productSchema);