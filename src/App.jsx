import React from 'react'
import Home from './Home/Home'
import Login from './components/Login'
import {Routes,Route} from 'react-router-dom'
import Singup from './components/Singup'
import Profile from '../src/Profile/Profile'
import { Toaster } from 'react-hot-toast';


const App = () => {
  return (
    <div className='px-3 md:px-10'>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/home' element={<Home/>} />
      <Route path='/login' element={<Login/>} />
      <Route path='/singup' element={<Singup/>}/>
      <Route path='/profile/*' element={<Profile/>} />
     </Routes>
     <Toaster/>
    </div>
  )
}

export default App
