const express = require("express");
const nodemailer = require("nodemailer");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

app.post("/submit", async (req, res) => {
  const { name, email, phone, course } = req.body;

  try {
    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,   // 👈 .env se aayega
        pass: process.env.EMAIL_PASS    // 👈 App Password
      }
    });

    let mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // 👈 tumhare mail par hi aayega
      subject: "New Admission Form Submission",
      html: `
        <h2>New Admission</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>Course:</b> ${course}</p>
      `
    };

    await transporter.sendMail(mailOptions);

    res.json({ success: true, message: "Form submitted successfully!" });

  } catch (error) {
    console.error(error);
    res.json({ success: false, message: "Error sending mail" });
  }
});
console.log("USER:", process.env.EMAIL_USER);
console.log("PASS:", process.env.EMAIL_PASS);
app.listen(5000, () => console.log("Server running on http://localhost:5000"));
