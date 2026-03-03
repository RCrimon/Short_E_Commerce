import React from 'react'

const LogOut = () => {
  const logOut = ()=>{
    localStorage.removeItem('Users')
    localStorage.removeItem('UserData')
    window.location.reload()
    console.log('logOUt')
  }
  return (
    <div>
      <span onClick={logOut} >Log Out</span>
    </div>
  )
}

export default LogOut
