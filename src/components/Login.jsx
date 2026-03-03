import React from 'react'
import Singup from './Singup'
import { Link, useNavigate } from 'react-router-dom'
import { MdOutlineCancel } from "react-icons/md";
import { useForm } from 'react-hook-form';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthProvider';

const Login = () => {
  const navigate = useNavigate()
  const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm();

    const [authUser, setAuthUser] = useAuth();

    const onSubmit = async (data)=>{
      const userInfo = {
        email : data.email,
        password : data.password
      }
      try {
        const res = await axios.post('http://localhost:4002/user/login',userInfo)
        if(res.data){
          toast.success('User Login Successfully')
          setAuthUser(res.data.user);
          navigate('/')
        }
        localStorage.setItem('Users',res.data.token)
        localStorage.setItem('UserData',JSON.stringify(res.data.user))
      } catch (error) {
        toast.error('Sorry User Log in error')
      }
    }
  
  return (
      <div className='h-screen flex justify-center items-center'>
         <form onSubmit={handleSubmit(onSubmit)}  className='border-amber-50 border-2 p-5 flex flex-col gap-5 '>
            <div className='text-2xl flex flex-col'>
             <span>Email</span>
             <input type="email" className=' text-xl text-gray-500' placeholder='Enter Your Email...' 
             {...register('email',{required:true})}/>
            {errors.email && <span className='text-sm text-red-400'>Email Required</span>}
           </div>
            <div className='text-2xl flex flex-col'>
             <span>Password</span>
             <input type="password" className=' text-xl text-gray-500' placeholder='Enter Your Password...'
             {...register('password',{required:true})} />
             {errors.password && <span className='text-sm text-red-400'>Password Required</span>}
           </div>
           <div className='flex justify-between px-3 '>
             <button type='submit' className='bg-blue-700 text-xl px-2 py-1 rounded-sm cursor-pointer'>Log in</button>
             <Link to={'/singup'} className=' underline text-blue-700 text-xl px-2 py-1 rounded-sm cursor-pointer'>
            Sing up</Link>
           </div>
         </form>
         <Link to={'/'} className=' text-3xl absolute top-10 right-10'>
         <MdOutlineCancel/>
         </Link>
       </div>
  )
}

export default Login
