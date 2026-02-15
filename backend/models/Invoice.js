const mongoose =  require("mongoose");

const invoiceSchema = new mongoose.Schema({
    invoiceNumber: String,
    customerName: String,
    issueDate: Date,
    dueDate: Date,
    status: {type: String, default: "DRAFT"},
    total: { type: Number, default: 0},
    amountPaid: {type: Number, default: 0},
    balanceDue: {type: Number, default: 0},
    isArchived: {type: Boolean, default:false}

});

module.exports = mongoose.model("Invoice", invoiceSchema);