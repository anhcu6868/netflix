import React, { useEffect, useRef } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import search_icon from '../../assets/search_icon.svg'
import bell_icon from '../../assets/bell_icon.svg'
import caret_icon from '../../assets/caret_icon.svg'
import profile_img from '../../assets/profile_img.png'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate()
  const navRef = useRef()
  useEffect(()=> {
    window.addEventListener('scroll', ()=> {
      if(window.scrollY >= 80) {
        navRef.current.classList.add('nav-dark')
      } else {
        navRef.current.classList.remove('nav-dark')
      }

    })
  },[])

  return (
    <div className='navbar' ref={navRef}>
      <div className="navbar-left">
        <img src={logo} alt="logo" />
        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>Browse by Languages</li>
        </ul>
      </div>
      <div className="navbar-right">
        <img src={search_icon} alt="icon" className='icons'/>
        <p>Children</p>
        <img src={bell_icon} alt="icon" className='icons'/>
        <div className="navbar-profile">
          <img src={profile_img} alt="icons" className='profile'/>
          <img src={caret_icon} alt="icons"/>
          <div className="dropdown">
            <p onClick={() => navigate('/login')}>Sign Out of Netflix</p>
            
          </div>
        </div>
      </div>

    </div>
  )
}

export default Navbar