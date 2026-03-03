import React from 'react'
import { Link } from 'react-router-dom'
import ProfileNav from '../Profile/ProfileNav'
import MyProfile from '../Profile/MyProfile'

const Setting = () => {
  return (
    <div className='flex justify-between'>
      <ProfileNav/>
      <div className='w-3/4'>
        
        <h2>setting</h2>
      </div>
    </div>
  )
}

export default Setting
