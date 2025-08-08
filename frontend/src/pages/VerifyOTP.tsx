import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const VerifyOTP: React.FC = () => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const email = localStorage.getItem('resetEmail');
      if (!email) {
        setError('Email not found. Please try again.');
        return;
      }

      const response = await axios.post('http://localhost:5000/api/verify-otp', { 
        email, 
        otp 
      });
      
      alert(response.data.message);
      navigate('/reset-password');
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.message || 'Invalid OTP');
    }
  };

  return (
    <div className="h-screen flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleVerifyOTP}
        className="bg-white p-8 rounded-xl shadow-md space-y-4 w-[400px]"
      >
        <h2 className="text-2xl font-bold text-center mb-4">Verify OTP</h2>

        {error && <p className="text-red-500 text-center">{error}</p>}

        <label className="block font-medium">Enter the OTP sent to your email:</label>
        <input
          type="text"
          placeholder="Enter 6-digit OTP"
          required
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="w-full p-2 rounded-lg border shadow-sm outline-none"
          maxLength={6}
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold"
        >
          Verify OTP
        </button>

        <button
          type="button"
          onClick={() => navigate('/forgot-password')}
          className="w-full bg-gray-500 hover:bg-gray-600 text-white py-2 rounded-lg font-semibold"
        >
          Back to Forgot Password
        </button>
      </form>
    </div>
  );
};

export default VerifyOTP; 