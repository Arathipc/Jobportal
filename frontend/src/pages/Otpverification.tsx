// src/pages/EnterOtp.tsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const EnterOtp: React.FC = () => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Get stored email from localStorage
  const email = localStorage.getItem('resetEmail');

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/verify-otp`, {
        email,
        otp,
      });

      alert(response.data.message);
      navigate('/reset-password');
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.message || 'OTP verification failed');
    }
  };

  return (
     <div className="flex h-screen">
      {/* Left Section */}
      <div className="w-1/2 bg-customblue flex justify-center items-center">
        <h1 className="text-white text-4xl font-bold">Verify OTP</h1>
      </div>
    <div className="w-1/2 flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleVerify}
        className="bg-white p-8 rounded-xl shadow-md space-y-4 w-[400px]"
      >
        <h2 className="text-2xl font-bold text-center mb-4">Enter OTP</h2>

        {error && <p className="text-red-500 text-center">{error}</p>}

        <label className="block font-medium">Enter the OTP sent to your email:</label>
        <input
          type="text"
          placeholder="Enter OTP"
          required
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="w-full p-2 rounded-lg border shadow-sm outline-none"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold"
        >
          Verify OTP
        </button>
      </form>
    </div>
    </div>
  );
};

export default EnterOtp;
