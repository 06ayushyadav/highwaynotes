import nodemailer from 'nodemailer';
import dotenv from "dotenv";

dotenv.config();



const transporter = nodemailer.createTransport({
host: process.env.EMAIL_HOST,
port: Number(process.env.EMAIL_PORT || 587),
secure: false,
auth: {
user: process.env.EMAIL_USER,
pass: process.env.EMAIL_PASS,
},
});

// console.log(transporter)

// console.log("EMAIL_USER:", process.env.EMAIL_USER);


export async function sendOtpEmail(to: string, otp: string) {
const info = await transporter.sendMail({
from: process.env.EMAIL_USER,
to,
subject: 'Your OTP',
text: `Your OTP is ${otp}. It expires in 5 minutes.`,
});
return info;
}