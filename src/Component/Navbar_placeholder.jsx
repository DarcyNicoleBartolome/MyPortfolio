import React, { useEffect, useRef } from 'react'
import './Navbar_placeholder.css'


const Navbar = () => {

  return (
    <div className='navbar'>
      <div className="navbar-left">
        {/* <img src="" alt="logo" /> */}
        <p>Darcy Nicole Bartolome</p>
      </div>
      <div className="navbar-right">
        <img src="" alt="" className='icons'/>
        <ul>
          <li>About Me</li>
          <li>Skills</li>
          <li>Selected Works</li>
          <li>Contact</li>
        </ul>
      </div>
    </div>
  )
}

export default Navbar