const express = require("express");
const router = express.Router();
const Invoice = require("../models/Invoice");
const InvoiceLine = require("../models/InvoiceLine");
const Payment = require("../models/Payment");

// GET all invoices (non-archived by default, ?archived=true for archived)
router.get("/", async (req, res) => {
  try {
    const showArchived = req.query.archived === "true";
    const invoices = await Invoice.find({ isArchived: showArchived })
      .sort({ issueDate: -1 })
      .lean();
    res.json(invoices);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id);
    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }
    const lines = await InvoiceLine.find({ invoiceId: req.params.id });
    const payments = await Payment.find({ invoiceId: req.params.id });

    let total = 0;
    lines.forEach((line) => {
      total += Number(line.lineTotal) || 0;
    });

    let amountPaid = 0;
    payments.forEach((p) => {
      amountPaid += Number(p.amount) || 0;
    });

    const balanceDue = Math.round((total - amountPaid) * 100) / 100;

    invoice.total = total;
    invoice.amountPaid = amountPaid;
    invoice.balanceDue = balanceDue;
    invoice.status = balanceDue === 0 && total > 0 ? "PAID" : invoice.status;
    await invoice.save();

    res.json({
      invoice,
      lineItems: lines,
      payments,
      total,
      amountPaid,
      balanceDue,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/:id/payments", async (req, res) => {
  try {
    const { amount } = req.body;
    const numAmount = Number(amount);

    if (!numAmount || numAmount <= 0) {
      return res.status(400).json({ message: "Amount must be greater than 0" });
    }

    const invoice = await Invoice.findById(req.params.id);
    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    // Recalculate totals from source of truth (lines + payments)
    const lines = await InvoiceLine.find({ invoiceId: req.params.id });
    const payments = await Payment.find({ invoiceId: req.params.id });

    let total = 0;
    lines.forEach((line) => {
      total += Number(line.lineTotal) || 0;
    });

    let amountPaid = 0;
    payments.forEach((p) => {
      amountPaid += Number(p.amount) || 0;
    });

    const balanceDue = Math.round((total - amountPaid) * 100) / 100;

    if (numAmount > balanceDue) {
      return res
        .status(400)
        .json({ message: "Overpayment not allowed. Balance due: " + balanceDue });
    }

    if (invoice.status === "PAID") {
      return res.status(400).json({ message: "Invoice is already paid" });
    }

    await Payment.create({
      invoiceId: req.params.id,
      amount: numAmount,
    });

    const newAmountPaid = amountPaid + numAmount;
    const newBalanceDue = Math.round((total - newAmountPaid) * 100) / 100;

    invoice.amountPaid = newAmountPaid;
    invoice.balanceDue = newBalanceDue;
    invoice.status = newBalanceDue === 0 ? "PAID" : invoice.status;
    await invoice.save();

    res.json({ message: "Payment added successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Archive invoice
router.patch("/:id/archive", async (req, res) => {
  try {
    const invoice = await Invoice.findByIdAndUpdate(
      req.params.id,
      { isArchived: true },
      { new: true }
    );
    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }
    res.json({ message: "Invoice archived", invoice });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Restore invoice
router.patch("/:id/restore", async (req, res) => {
  try {
    const invoice = await Invoice.findByIdAndUpdate(
      req.params.id,
      { isArchived: false },
      { new: true }
    );
    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }
    res.json({ message: "Invoice restored", invoice });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;