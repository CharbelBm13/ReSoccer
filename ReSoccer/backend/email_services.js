import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.MAIL,
    pass: process.env.MAIL_PASSWORD,
  },
});

const sendEmail = async (to, subject, text) => {

  const mailOptions = {
    from: process.env.MAIL,
    to,
    subject,
    text,
  };
  await transporter.sendMail(mailOptions);
};

export default sendEmail;
  