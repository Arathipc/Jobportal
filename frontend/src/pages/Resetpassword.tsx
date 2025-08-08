// src/pages/ResetPassword.tsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const ResetPassword: React.FC = () => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    try {
      const email = localStorage.getItem('resetEmail');
      if (!email) {
        setError('Email not found. Please try again.');
        return;
      }

      const response = await axios.post(`${import.meta.env.VITE_API_URL}/reset-password`, { 
        email, 
        newPassword 
      });
      
      alert(response.data.message);
      
      // Clear stored data
      localStorage.removeItem('resetEmail');
      localStorage.removeItem('resetOTP');
      
      navigate('/');
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to reset password');
    }
  };

  return (
    <div className="flex h-screen">
      {/* Left Panel */}
      <div className="w-1/2 bg-customblue flex justify-center items-center">
        <h1 className="text-white text-4xl font-bold">Reset Password</h1>
      </div>
    <div className="w-1/2 flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleResetPassword}
        className="bg-white p-8 rounded-xl shadow-md space-y-4 w-[400px]"
      >
        <h2 className="text-2xl font-bold text-center mb-4">Reset Password</h2>

        {error && <p className="text-red-500 text-center">{error}</p>}

        <label className="block font-medium">New Password:</label>
        <input
          type="password"
          placeholder="Enter new password"
          required
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="w-full p-2 rounded-lg border shadow-sm outline-none"
          minLength={6}
        />

        <label className="block font-medium">Confirm Password:</label>
        <input
          type="password"
          placeholder="Confirm new password"
          required
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full p-2 rounded-lg border shadow-sm outline-none"
          minLength={6}
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold"
        >
          Reset Password
        </button>

        <button
          type="button"
          onClick={() => navigate('/')}
          className="w-full bg-gray-500 hover:bg-gray-600 text-white py-2 rounded-lg font-semibold"
        >
          Back to Login
        </button>
      </form>
    </div>
    </div>
  );
};

export default ResetPassword;
