import React from 'react'
import './navbar.css'

const navbar = () => {
  return (
    <div className='navbar'>
        <h1 className='navbarName'>LuthfiFiryal</h1>
        <ul className='navbarList'>
            <li><a href="#home" className='link'>Home</a></li>
            <li><a href="#about" className='link'>About Me</a></li>
            <li>Gallery</li>
            <li>Achievement</li>
        </ul>
        <a href="#" className='navbarButton'>Connect With Me</a>
    </div>
  )
}

export default navbar