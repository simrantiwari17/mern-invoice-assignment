const mongoose = require("mongoose");

const invoiceLineSchema = new mongoose.Schema({
    invoiceId: mongoose.Schema.Types.ObjectId,
    description: String,
    quantity: Number,
    unitPrice: Number,
    lineTotal: Number
});

module.exports = mongoose.model("InvoiceLine", invoiceLineSchema);
