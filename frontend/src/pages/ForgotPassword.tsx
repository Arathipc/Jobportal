// src/pages/ForgotPassword.tsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleGenerateOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/forgot-password`, { email });
      alert(response.data.message); 
      // For testing: Show OTP in alert (remove this in production)
      //alert(`OTP: ${response.data.otp}\n\n${response.data.message}`);
      
      // Store email and OTP for later use
      localStorage.setItem('resetEmail', email);
      // localStorage.setItem('resetOTP', response.data.otp);
      // just tell user OTP was sent

      navigate('/verify-otp');
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div className="flex h-screen">
      {/* Left Section */}
      <div className="w-1/2 bg-customblue flex justify-center items-center">
        <h1 className="text-white text-4xl font-bold">Forgot Password</h1>
    </div>
    <div className="w-1/2 flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleGenerateOTP}
        className="bg-white p-8 rounded-xl shadow-md space-y-4 w-[400px]"
      >
        <h2 className="text-2xl font-bold text-center mb-4">Forgot Password</h2>

        {error && <p className="text-red-500 text-center">{error}</p>}

        <label className="block font-medium">Enter your email:</label>
        <input
          type="email"
          placeholder="Email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 rounded-lg border shadow-sm outline-none"
        />

        <button
          type="submit"
          className="w-full bg-customblue hover:bg-blue-700 text-white py-2 rounded-lg font-semibold"
        >
          Generate OTP
        </button>
      </form>
    </div>
  </div>
  );
};

export default ForgotPassword;
