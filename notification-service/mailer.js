const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

async function sendMail(to, subject, message) {
  await transporter.sendMail({
    from: `"Notification Service" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html: message,
  });
}

module.exports = sendMail;
