import React from 'react'
import { Link } from 'react-router-dom'
import LogOut from './LogOut'


const ProfileNav = () => {
  return (
    <div className='w-1/4 flex flex-col'>
      <Link to={'/profile/myprofile'}>My Profile</Link>
      <Link to={'/profile/setting'}>setting</Link>
      <Link to={'/home'}><LogOut/></Link>
    </div>
  )
}

export default ProfileNav
