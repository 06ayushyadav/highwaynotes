import { Request, Response } from "express";
import User from "../models/user"; 
import { sendOtpEmail } from "../utils/mailer";
import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";
import { AuthRequest } from "../middleware/authmiddleware";

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

function generateJwt(userId: string) {
  return jwt.sign(
    { _id: userId },
    process.env.ACCESS_TOKEN_SECRET || "secret",
    { expiresIn: "7d" }
  );
}

export async function signupEmail(req: Request, res: Response) {
  const { email, name, dob } = req.body;
  if (!email || !/^\S+@\S+\.\S+$/.test(email))
    return res.status(400).json({ message: "Invalid email" });

  const otp = String(Math.floor(100000 + Math.random() * 900000));
  const otpExpires = new Date(Date.now() + 5 * 60 * 1000);

  let user = await User.findOne({ email });
  if (!user) user = new User({ email});

  user.otp = otp;
  user.otpExpires = otpExpires;
  await user.save();

  try {
    await sendOtpEmail(email, otp);
    return res.json({ message: "OTP sent" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Failed to send OTP" });
  }
}

export async function verifyOtp(req: Request, res: Response) {
  const { email, otp } = req.body;
  if (!email || !otp)
    return res.status(400).json({ message: "Email and OTP required" });

  const user = await User.findOne({ email });
  if (!user || !user.otp || !user.otpExpires)
    return res.status(400).json({ message: "OTP not requested" });
  if (user.otp !== otp) return res.status(400).json({ message: "Invalid OTP" });
  if (user.otpExpires < new Date())
    return res.status(400).json({ message: "OTP expired" });

  user.otp = null;
  user.otpExpires = null;
  await user.save();

  const token = generateJwt(user._id as string);
  return res.json({ token, user: { email: user.email, name: user.name } });
}

export async function getUser(req: AuthRequest, res: Response) {
  try {
    const user = await User.findById(req.user._id).select("email name");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
}



// sign in
export async function signinEmail(req: Request, res: Response) {
  const { email } = req.body;
  if (!email || !/^\S+@\S+\.\S+$/.test(email))
    return res.status(400).json({ message: "Invalid email" });

  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: "User not found. Please signup first" });

  const otp = String(Math.floor(100000 + Math.random() * 900000));
  const otpExpires = new Date(Date.now() + 5 * 60 * 1000);

  user.otp = otp;
  user.otpExpires = otpExpires;
  await user.save();

  try {
    await sendOtpEmail(email, otp);
    return res.json({ message: "OTP sent for signin" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Failed to send OTP" });
  }
}

// sing otp
export async function verifySigninOtp(req: Request, res: Response) {
  const { email, otp } = req.body;
  if (!email || !otp)
    return res.status(400).json({ message: "Email and OTP required" });

  const user = await User.findOne({ email });
  if (!user || !user.otp || !user.otpExpires)
    return res.status(400).json({ message: "OTP not requested" });
  if (user.otp !== otp) return res.status(400).json({ message: "Invalid OTP" });
  if (user.otpExpires < new Date())
    return res.status(400).json({ message: "OTP expired" });

  user.otp = null;
  user.otpExpires = null;
  await user.save();

  const token = generateJwt(user._id as string);
  return res.json({ token, user: { email: user.email, name: user.name } });
}




export async function googleLogin(req: Request, res: Response) {
  const { idToken } = req.body;
  if (!idToken) return res.status(400).json({ message: "idToken required" });

  try {
    const ticket = await googleClient.verifyIdToken({
      idToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    if (!payload) return res.status(400).json({ message: "Invalid Google token" });

    const email = payload.email;
    const name = payload.name;

    if (!email) return res.status(400).json({ message: "Google token has no email" });

    let user = await User.findOne({ email });
    if (!user) {
      user = new User({ email, name, isGoogle: true });
      await user.save();
    }

    const token = generateJwt(user._id as string);
    return res.json({ token, user: { email: user.email, name: user.name } });
  } catch (err) {
    console.error(err);
    return res.status(400).json({ message: "Google login failed" });
  }
}
