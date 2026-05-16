const nodemailer = require("nodemailer");
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
    user: "yourmail@gmail.com",
    pass: "email_key"}});
const mailOptions = {
    from: "yourmail@gmail.com",
    to: "receivermail@gmail.com",
    subject: "Test Email",
    text: "This is my first test with nodejs !"};
transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
    console.log(error); } else {
    console.log("Email sent: " + info.response);}});