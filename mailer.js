// mailer.js
require('dotenv').config();
const sgMail = require('@sendgrid/mail');

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

async function sendWelcomeEmail(toEmail) {
  const msg = {
    to: toEmail,
    from: process.env.FROM_EMAIL,
    subject: "Welcome to DEV@Deakin 🎉",
    html: `
      <div style="font-family: Arial; color: #333;">
        <h2>Welcome to DEV@Deakin 🎉</h2>
        <p>Thanks for joining the DevLink Marketplace — we're excited to have you on board.</p>
        <p>If you have any questions just reply to this email.</p>
        <p>— The DEV@Deakin Team</p>
      </div>
    `,
  };

  return sgMail.send(msg);
}

module.exports = { sendWelcomeEmail };
