
// export default Dashboard;
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

interface User {
  name: string;
  email: string;
  phonenumber?: string;
}

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) {
      navigate('/');
      return;
    }

    const fetchProfile = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_URL}/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUser(response.data.user);
      } catch (error) {
        console.error('Error fetching profile:', error);
        navigate('/');
      }
    };

    fetchProfile();
  }, [navigate, token]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
    window.location.href = '/login';
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-gray-600 text-lg">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-customblue text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-8">
          <span className="text-xl font-bold">&lt;Icon&gt;</span>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-blue-200">Home</a>
            <a href="#" className="hover:text-blue-200">Jobs</a>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search Job..."
              className="px-4 py-2 rounded-lg text-gray-800 w-64 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            {/* <svg
              className="absolute right-3 top-2.5 h-5 w-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg> */}
          </div>
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <svg className="w-5 h-5 text-blue-800" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-80 bg-white p-6 shadow-lg">
          <div className="text-center mb-6">
            {/* <div className="w-24 h-24 bg-blue-200 rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg className="w-12 h-12 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </div> */}
            <img
              src="https://randomuser.me/api/portraits/men/1.jpg"
              alt="Profile"
              className="rounded-full w-24 h-24 mb-2 mx-auto"
            />
            <h3 className="text-xl font-semibold text-gray-800">{user.name}</h3>
          </div>
          <div className="space-y-2 mb-6 text-center">
            <p className="text-black underline cursor-pointer text-base">{user.email}</p>
            <p className="text-black underline cursor-pointer text-base">{user.phonenumber || '9999999999'}</p>
        
            <p className="text-black underline cursor-pointer text-base">Resume</p>
            <div className="flex justify-center space-x-4 mt-2">
    {/* Portfolio Icon */}
    <a href="https://yourportfolio.com" target="_blank" rel="noopener noreferrer" title="Portfolio">
      <svg className="w-6 h-6 text-black hover:text-blue-600 transition-colors" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V7m-9 4h6m-6 4h4M4 7h16M4 7V5a2 2 0 012-2h12a2 2 0 012 2v2" />
      </svg>
    </a>

    {/* GitHub Icon */}
    <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" title="GitHub">
      <svg className="w-6 h-6 text-black hover:text-blue-600 transition-colors" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0C5.37 0 0 5.373 0 12a12 12 0 008.205 11.385c.6.11.82-.258.82-.577v-2.23c-3.338.726-4.033-1.61-4.033-1.61a3.18 3.18 0 00-1.335-1.756c-1.09-.743.084-.728.084-.728a2.52 2.52 0 011.84 1.238 2.548 2.548 0 003.475.995 2.538 2.538 0 01.76-1.595c-2.665-.305-5.466-1.334-5.466-5.933a4.647 4.647 0 011.24-3.22 4.31 4.31 0 01.115-3.175s1.005-.322 3.3 1.23a11.436 11.436 0 016 0c2.28-1.553 3.28-1.23 3.28-1.23a4.31 4.31 0 01.12 3.175 4.636 4.636 0 011.23 3.22c0 4.61-2.805 5.625-5.475 5.92a2.849 2.849 0 01.815 2.215v3.285c0 .32.22.694.825.575A12.004 12.004 0 0024 12c0-6.627-5.373-12-12-12z"/>
      </svg>
    </a>

    {/* LinkedIn Icon */}
    <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noopener noreferrer" title="LinkedIn">
      <svg className="w-6 h-6 text-black hover:text-blue-600 transition-colors" fill="currentColor" viewBox="0 0 24 24">
        <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM0 8.998h5V24H0V8.998zM7.5 8.998H12v2.1h.07c.63-1.2 2.18-2.45 4.48-2.45 4.79 0 5.67 3.15 5.67 7.24V24h-5v-6.51c0-1.55-.03-3.54-2.16-3.54-2.17 0-2.5 1.69-2.5 3.43V24h-5V8.998z"/>
      </svg>
    </a>
  </div>
          </div>
          <div className="flex flex-col items-center justify-center space-y-3">
            <button className="w-full bg-blue-100 text-blue-700 py-2 px-4 rounded-lg hover:bg-blue-200 transition-colors">Application Status</button>
            <button className="w-full bg-blue-100 text-blue-700 py-2 px-4 rounded-lg hover:bg-blue-200 transition-colors">Saved Jobs</button>
            <button onClick={handleLogout} className="justify-center items-center w-1/2 bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition-colors">Logout</button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Edit Profile Details</h2>

          {/* Education */}
          {/* <div className="bg-[#D9D9D9] p-6 rounded-lg mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Education</h3>
            {[1, 2].map((_, i) => (
              <div key={i} className="grid grid-cols-4 gap-4 mb-4">
               <input type="text" placeholder="College Name" className="col-span-1 px-3 py-2 border border-gray-300 rounded-md" />
                <input type="text" placeholder="Subjects" className="col-span-1 px-3 py-2 border border-gray-300 rounded-md" />
                <input type="text" placeholder="Achievements" className="col-span-1 px-3 py-2 border border-gray-300 rounded-md" />
                <input type="text" placeholder="Year-Year" className="col-span-1 px-3 py-2 border border-gray-300 rounded-md" />
             </div> 
            ))}
          </div> */}
          {/* Education Section */}
<div className="bg-[#D9D9D9] p-6 rounded-lg mb-6">
  <h3 className="text-lg font-semibold text-gray-800 mb-4">Education</h3>

  {/* //{[1, 1].map((_, index) => ( */}
    <div
    
      className="flex flex-col md:flex-row justify-between gap-4 bg-[#D9D9D9] p-4 rounded-lg mb-6 font-semibold"
    >
      {/* Left side */}
      <div className="flex-1 space-y-3">
        <div>
          <label className="block text-gray-700 mb-1">College Name</label>
          <input
            type="text"
            placeholder="Enter college name"
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
        <div>
          <label className="block text-gray-700 mb-1">Subjects</label>
          <input
            type="text"
            placeholder="Enter subjects"
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
        <div>
          <label className="block text-gray-700 mb-1">Achievements</label>
          <input
            type="text"
            placeholder="Enter achievements"
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
      </div>

      {/* Right side */}
      <div className="w-full md:w-1/4">
        <label className="block text-gray-700 mb-1">Year - Year</label>
        <input
          type="text"
          placeholder="Eg: 2019-2023"
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
        />
      </div>
    </div>
  {/* //))} */}
</div>
          {/* Experience */}
          {/* <div className="bg-[#d9d9d9] p-6 rounded-lg mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Experience</h3>
            {[1, 2].map((_, i) => (
              <div key={i} className="grid grid-cols-4 gap-4 mb-4">
                <input type="text" placeholder="Company Name" className="col-span-1 px-3 py-2 border border-gray-300 rounded-md" />
                <input type="text" placeholder="Position" className="col-span-1 px-3 py-2 border border-gray-300 rounded-md" />
                <input type="text" placeholder="Achievements" className="col-span-1 px-3 py-2 border border-gray-300 rounded-md" />
                <input type="text" placeholder="Year-Year" className="col-span-1 px-3 py-2 border border-gray-300 rounded-md" />
              </div>
            ))}
          </div> */}
          
{/* Experience Section */}
<div className="bg-[#D9D9D9] p-6 rounded-lg mb-6">
  <h3 className="text-lg font-semibold text-gray-800 mb-4">Experience</h3>

  {/* {[1, 2].map((_, index) => ( */}
    <div
     // key={index}
      className="flex flex-col md:flex-row justify-between gap-4 bg-[#D9D9D9] p-4 rounded-lg mb-6 font-semibold"
    >
      {/* Left Side */}
      <div className="flex-1 space-y-3">
        <div>
          <label className="block text-gray-700 mb-1">Company Name</label>
          <input
            type="text"
            placeholder="Enter company name"
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
        <div>
          <label className="block text-gray-700 mb-1">Position</label>
          <input
            type="text"
            placeholder="Enter position"
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
        <div>
          <label className="block text-gray-700 mb-1">Achievements</label>
          <input
            type="text"
            placeholder="Enter achievements"
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
      </div>

      {/* Right Side */}
      <div className="w-full md:w-1/4">
        <label className="block text-gray-700 mb-1">Year - Year</label>
        <input
          type="text"
          placeholder="Eg: 2021-2023"
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
        />
      </div>
    </div>
  {/* ))} */}
</div>

          {/* Skills */}
          <div className="bg-[#d9d9d9] p-6 rounded-lg mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Skills</h3>
            {[1, 2].map((_, i) => (
              <div key={i} className="grid grid-cols-4 gap-4 mb-4">
                <input type="text" placeholder="Skill Name" className="col-span-1 px-3 py-2 border border-gray-300 rounded-md" />
                <input type="text" placeholder="Proficiency (e.g., Beginner, Intermediate, Expert)" className="col-span-3 px-3 py-2 border border-gray-300 rounded-md" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-customblue text-white py-8 mt-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h3 className="text-xl font-bold mb-2">Stay Updated</h3>
              <p className="text-gray-300">Subscribe to get the latest job opportunities and updates</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <input type="email" placeholder="Enter your email" className="px-4 py-2 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64" />
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors">Subscribe</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;

