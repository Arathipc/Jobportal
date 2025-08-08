import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: String,
  email: String, 
  phonenumber: String,
  password: String,
  otp: String,
  otpExpiry: Date,
});

export default mongoose.model('User', UserSchema);
