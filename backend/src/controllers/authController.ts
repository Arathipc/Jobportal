import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

interface CustomRequest extends Request {
  userId?: any;
}

const otpStore: { [email: string]: string } = {}; // In-memory OTP storage (not recommended for production)

export const signup = async (req: Request, res: Response) => {
  try {
    const { name, phonenumber, email, password } = req.body;

    if (!name || !email ||! phonenumber|| !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({ name, email, phonenumber , password: hashedPassword });
    await newUser.save();

    const token = jwt.sign({ userId: newUser._id }, process.env.JWT_SECRET!, {
      expiresIn: '1h',
    });

    res.status(201).json({ token });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) return res.status(400).json({ message: 'All fields required' });

    const user = await User.findOne({ email });
    if (!user?.password) return res.status(404).json({ message: 'User not found' });

    const isPasswordMatch = bcrypt.compare(password, user.password);
    if (!isPasswordMatch) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET!, {
      expiresIn: '1h',
    });

    res.status(200).json({ token });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const forgotPassword = async (req: Request, res: Response) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: 'Email is required' });

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    otpStore[email] = otp;
    // Send OTP via email using Nodemailer
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const mailOptions = {
  from: process.env.EMAIL_USER,
  to: email,
  subject: 'Your OTP for Password Reset',
  text: `Your OTP code is: ${otp}. It is valid for 5 minutes.`,
};

try {
  await transporter.sendMail(mailOptions);
  res.status(200).json({ message: 'OTP sent to email' });
} catch (mailError) {
  console.error('Email send error:', mailError);
  res.status(500).json({ message: 'Failed to send OTP email' });
}

    // For testing: Return OTP in response (remove this in production)
    // res.status(200).json({ 
    //   message: 'OTP generated successfully', 
    //   //otp: otp, // Remove this line in production
    //   email: email 
    // });
  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({ message: 'Failed to generate OTP' });
  }
};

export const verifyOtp = (req: Request, res: Response) => {
  const { email, otp } = req.body;

  if (!email || !otp) return res.status(400).json({ message: 'Email and OTP are required' });

  const storedOtp = otpStore[email];
  if (!storedOtp) return res.status(400).json({ message: 'OTP expired or not found' });

  if (storedOtp !== otp) return res.status(401).json({ message: 'Invalid OTP' });

  res.status(200).json({ message: 'OTP verified successfully' });
};

export const resetPassword = async (req: Request, res: Response) => {
  const { email, newPassword } = req.body;

  if (!email || !newPassword) return res.status(400).json({ message: 'Missing required fields' });

  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const hashed = await bcrypt.hash(newPassword, 10);
    user.password = hashed;
    await user.save();

    delete otpStore[email]; // Remove OTP from memory
    res.status(200).json({ message: 'Password reset successfully' });
  } catch (error) {
    console.error('Reset password error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getProfile = async (req: CustomRequest, res: Response) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });

    res.status(200).json({ user });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
