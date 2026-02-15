const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Invoice = require("./models/Invoice");
const InvoiceLine = require("./models/InvoiceLine");
const Payment = require("./models/Payment");

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

const seedData = async () => {
  try {
    // Clear existing data
    await Invoice.deleteMany({});
    await InvoiceLine.deleteMany({});
    await Payment.deleteMany({});

    // Create invoice
    const invoice = await Invoice.create({
      invoiceNumber: "INV-001",
      customerName: "John Doe",
      issueDate: new Date(),
      dueDate: new Date(Date.now() + 7*24*60*60*1000),
      status: "DRAFT",
      total: 500,
      amountPaid: 0,
      balanceDue: 500,
      isArchived: false
    });

    // Create line items
    const line1 = await InvoiceLine.create({
      invoiceId: invoice._id,
      description: "Web Design",
      quantity: 1,
      unitPrice: 300,
      lineTotal: 300
    });

    const line2 = await InvoiceLine.create({
      invoiceId: invoice._id,
      description: "Hosting",
      quantity: 1,
      unitPrice: 200,
      lineTotal: 200
    });

    console.log("Seeding finished!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();
