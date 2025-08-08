import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png'; // Make sure the path to logo is correct

interface LoginFormData {
  email: string;
  password: string;
}

const Login: React.FC = () => {
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
  });

  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/login', formData);
      //alert(res.data.message);

      // Optional: Store token if received
      if (res.data.token) {
        localStorage.setItem('token', res.data.token);
      }

      // Redirect to profile
      navigate('/profile');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="flex h-screen">
      {/* Left Section */}
      <div className="w-1/2 bg-customblue flex justify-center items-center">
        <h1 className="text-white text-4xl font-bold">Welcome</h1>
      </div>

      {/* Right Section - Login Form */}
      <div className="w-1/2 flex justify-center items-center bg-white">
        <form
          onSubmit={handleSubmit}
          className="bg-gray-100 p-10 rounded-2xl shadow-md w-[400px] space-y-4"
        >
          <h2 className="text-center text-2xl font-bold mb-4">Login</h2>

          {/* Email Field */}
          <div>
            <label className="block font-semibold mb-1">Email :</label>
            <input
              type="email"
              name="email"
              placeholder="Enter Your Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-2 rounded-xl shadow-md outline-none"
              required
            />
          </div>

          {/* Password Field */}
          <div>
            <label className="block font-semibold mb-1">Password :</label>
            <input
              type="password"
              name="password"
              placeholder="Enter Your Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-2 rounded-xl shadow-md outline-none"
              required
            />
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <Link
              to="/forgot-password"
              className="text-sm text-blue-600 hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="flex items-center justify-center w-[150px] bg-customblue hover:bg-blue-800 mx-auto text-white py-2 rounded-lg font-semibold shadow-md"
          >
            Login
          </button>

          {/* Google Login Button */}
          <button
            type="button"
            className="flex items-center justify-center border rounded-lg w-[250px] py-2 shadow-md mx-auto bg-white hover:bg-gray-100 transition font-semibold"
          >
            <img src={logo} alt="Google" className="h-5 mr-2" />
            Continue with Google
          </button>

          {/* Sign Up Prompt */}
          <p className="text-center text-sm text-gray-700">
            Don't have an account?{' '}
            <Link to="/signup" className="underline font-medium text-blue-600">
              Create an account
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
