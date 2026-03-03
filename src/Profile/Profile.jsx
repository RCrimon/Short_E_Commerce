import React from 'react'
import ProfileNav from './ProfileNav'
import MyProfile from './MyProfile'
import { Routes,Route, Form } from 'react-router-dom'
import Setting from './Setting'
import Login from '../components/Login'
import {useAuth} from '../context/AuthProvider'
import { Navigate } from 'react-router-dom'
import LogOut from './LogOut'

const Profile = () => {
const [authUser, setAuthUser] = useAuth()
  return (
    <div className=''>
      <Routes>
        <Route path='/' element={authUser ? <MyProfile/> : <Navigate to='/login' /> }/>
        <Route path='/login' element = {<Login/>}/>
        <Route path='/myprofile' element={<MyProfile/>}/>
        <Route path='/setting' element={<Setting/>}/>
        
      </Routes>
    </div>
  )
}

export default Profile
