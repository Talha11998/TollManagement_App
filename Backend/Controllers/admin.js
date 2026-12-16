const path = require("path");
const User = require("../models/user");
const bcrypt = require("bcrypt");
const TariffRule = require("../models/tariffrule");
const { TollPlaza } = require("../models/tollplaza_lane");
const TollfeePayment = require("../models/tollfeepayment");
const { Op } = require("sequelize");
const sequelize = require("../util/database");
const Vehicle = require("../models/vehicle");
const { Parser } = require("json2csv"); // For CSV
const ExcelJS = require("exceljs"); // For Excel
const PDFDocument = require("pdfkit"); // For PDF
const fs = require("fs");

function isstringinvalid(string) {
  if (string == undefined || string.length === 0) {
    return true;
  } else {
    return false;
  }
}

exports.adminlogin = async (req, res) => {
  try {
    console.log(req.body, "req.body");
    const { username, password } = req.body;
    console.log(username, "username", password, "password");
    if (isstringinvalid(username) || isstringinvalid(password)) {
      return res
        .status(400)
        .json({ message: "EMail id or password is missing ", success: false });
    }
    const user = await User.findOne({ where: { email: username } });
    if (user) {
      bcrypt.compare(password, user.hash, (err, result) => {
        if (err) {
          throw new Error("Something went wrong");
        }
        if (result === true) {
          return res
            .status(200)
            .json({ success: true, message: "User logged in successfully" });
        } else {
          return res
            .status(400)
            .json({ success: false, message: "Password is incorrect" });
        }
      });
    } else {
      return res
        .status(404)
        .json({ success: false, message: "User Doesnot exist" });
    }
  } catch (err) {
    res.status(500).json({
      message: err.message || "Internal Server Error",
      success: false,
    });
  }
};

exports.tariffrules = async (req, res) => {
  try {
    const rules = await TariffRule.findAll({ order: [["id", "ASC"]] });
    res.json(rules);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

exports.tariffrulesupdate = async (req, res) => {
  try {
    const {
      vehicle_class,
      plaza_id,
      start_time,
      end_time,
      day_type,
      base_rate,
    } = req.body;
    const id = req.params.id;

    console.log("Updating tariff rule ID:", id);

    const rule = await TariffRule.findByPk(id);
    if (!rule) return res.status(404).json({ error: "Rule not found" });

    await rule.update({
      vehicle_class,
      plaza_id,
      start_time,
      end_time,
      day_type,
      base_rate,
    });

    res.json({ success: true, rule });
  } catch (err) {
    console.error("Error updating tariff rule:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// 1️⃣ Get all plazas
exports.plazas = async (req, res) => {
  try {
    const plazas = await TollPlaza.findAll();
    res.json(plazas);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

// 2️⃣ Get all transactions (optional: limit, pagination)
exports.transactions = async (req, res) => {
  try {
    const transactions = await TollfeePayment.findAll({
      attributes: [
        "plaza",
        "vehicleClass",
        "driverName",
        "paymentMethod",
        "amount",
        "createdAt",
      ],
      order: [["createdAt", "DESC"]],
    });
    res.json(transactions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

// 3️⃣ Get daily revenue
exports.dailyrevenue = async (req, res) => {
  try {
    const today = new Date();
    const start = new Date(today.setHours(0, 0, 0, 0));
    const end = new Date(today.setHours(23, 59, 59, 999));

    const revenue = await TollfeePayment.sum("amount", {
      where: { createdAt: { [Op.between]: [start, end] } },
    });

    res.json({
      date: start.toISOString().split("T")[0],
      revenue: revenue || 0,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

// EXPORT CSV
exports.exportCSV = async (req, res) => {
  try {
    const transactions = await TollfeePayment.findAll({ raw: true });

    const json2csvParser = new Parser();
    const csv = json2csvParser.parse(transactions);

    res.header("Content-Type", "text/csv");
    res.attachment("transactions.csv");
    return res.send(csv);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error generating CSV");
  }
};

// EXPORT EXCEL
exports.exportExcel = async (req, res) => {
  try {
    const transactions = await TollfeePayment.findAll({ raw: true });

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Transactions");

    worksheet.columns = Object.keys(transactions[0] || {}).map((key) => ({
      header: key,
      key: key,
      width: 20,
    }));

    transactions.forEach((txn) => worksheet.addRow(txn));

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    );
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=transactions.xlsx",
    );

    await workbook.xlsx.write(res);
    res.end();
  } catch (err) {
    console.error(err);
    res.status(500).send("Error generating Excel");
  }
};

// EXPORT PDF
exports.exportPDF = async (req, res) => {
  try {
    const transactions = await TollfeePayment.findAll({ raw: true });

    const doc = new PDFDocument();
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=transactions.pdf",
    );

    doc.pipe(res);

    doc.fontSize(18).text("Toll Transactions Report", { align: "center" });
    doc.moveDown();

    transactions.forEach((txn) => {
      doc
        .fontSize(10)
        .text(
          `Receipt: ${txn.receiptNumber} | Vehicle: ${txn.vehicleClass} | Amount: ₹${txn.amount} | Method: ${txn.paymentMethod} | Date: ${txn.createdAt}`,
        );
    });

    doc.end();
  } catch (err) {
    console.error(err);
    res.status(500).send("Error generating PDF");
  }
};
