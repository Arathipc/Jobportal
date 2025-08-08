import React, { useState } from 'react';
import axios from 'axios';
import {Link, useNavigate} from 'react-router-dom';
import logo from '../assets/logo.png'; // Adjust the path as necessary
const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phonenumber: '',
    password: '',
  });
  const navigate = useNavigate();
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/signup`, formData);
      //alert(res.data.message);
      navigate('/login'); // Redirect to login after successful signup
    } catch (err: any) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="flex h-screen">
      {/* Left Side - Welcome */}
      <div className="w-1/2 bg-customblue flex justify-center items-center">
        <h1 className="text-white text-4xl font-bold">Welcome</h1>
      </div>

      {/* Right Side - Sign Up Form */}
      <div className="w-1/2 flex justify-center items-center bg-white">
        <form
          onSubmit={handleSubmit}
          className="bg-gray-100 p-10 rounded-2xl shadow-md w-[400px] space-y-4"
        >
          <h2 className="text-center text-xl font-bold mb-2">Sign Up</h2>

          <div>
            <label className="block font-semibold mb-1">Username :</label>
            <input
              type="text"
              name="name"
              placeholder="Enter Your Username"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-2 rounded-xl shadow-md outline-none"
              required
            />
          </div>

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

          <div>
            <label className="block font-semibold mb-1">Phone :</label>
            <input
              type="text"
              name="phonenumber"
              placeholder="Enter Your Phone Number"
              value={formData.phonenumber}
              onChange={handleChange}
              className="w-full p-2 rounded-xl shadow-md outline-none"
              required
            />
          </div>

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

          <button
            type="submit"
            className="w-[150px] bg-customblue text-white py-2 rounded-xl shadow-md hover:bg-blue-700 transition font-semibold mx-auto block"
>
            Sign Up
          </button>
          <div className='my-3'/>
          <button
            type="button"
            className=" flex items-center justify-center w-[250px] border rounded-lg py-2 shadow-md mx-auto bg-white hover:bg-gray-100 transition font-semibold"
          >
            <img
              src= {logo}
              alt="Google"
              className="h-5 mr-2"
            />
            Sign Up With Google
          </button>

          <p className="text-center text-sm">
            Already have an account?{' '}
            <Link to="/" className="underline font-medium">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
