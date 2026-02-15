const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
    invoiceId: mongoose.Schema.Types.ObjectId,
    amount: Number,
    paymentDate: {type: Date, default: Date.now}
});

module.exports = mongoose.model("Payment", paymentSchema);