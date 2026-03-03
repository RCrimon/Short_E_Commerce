import React, { useEffect, useState } from 'react';
import ProfileNav from './ProfileNav';
import axios from 'axios';

const MyProfile = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDirectData = async () => {
      try {
        const token = localStorage.getItem('Users'); 
        if (!token) {
          setLoading(false);
          return;
        }

        const res = await axios.get('http://localhost:4002/user/me', {
          headers: { Authorization: `Bearer ${token}` }
        });

        setUserData(res.data);
      } catch (error) {
        console.error("Data fetch error:", error.response?.data?.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDirectData();
  }, []);

  if (loading) return <p className="p-10 text-center">Loading Profile...</p>;

  return (
    <div className='flex justify-between'>
      <ProfileNav />
      <div className='w-3/4 p-10'>
        <h2 className='text-2xl font-bold'>My Profile </h2>
        {userData ? (
          <div className='mt-5 p-5 border rounded-lg'>
            <p className='text-lg'><strong>Name:</strong> {userData.fullname}</p>
            <p className='text-lg'><strong>Email:</strong> {userData.email}</p>
          </div>
        ) : (
          <p className='text-red-500 mt-5'>Please login to see details.</p>
        )}
      </div>
    </div>
  );
};

export default MyProfile;