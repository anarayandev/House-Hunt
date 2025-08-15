import React, { useEffect, useState } from 'react'
import { assets } from './../assets/assets.js';
import { ImExit } from "react-icons/im";

const Navbar = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false)  // Menu visible in DOM
  const [animateMenu, setAnimateMenu] = useState(false)  // Open/Close Animation

  useEffect(() => {
    if (showMobileMenu) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }
    return () => {
      document.body.style.overflow = 'auto'
    }
  },[showMobileMenu])

  //  Functions for Open/Close Animation
  const openMenu = () => {
    setShowMobileMenu(true)
    setTimeout(() => setAnimateMenu(true), 10)
  }

  const closeMenu = () => {
    setAnimateMenu(false)  // start closing-animation
    setTimeout(() => setShowMobileMenu(false), 500)
  }

  return (
    <div className='absolute top-0 left-0 w-full z-10'>
        <div className='container mx-auto flex justify-between items-center py-6 px-6 md:px-15 bg-transparent'>

            {/* Logo */}
            <img src={assets.logo} alt="Logo" className='cursor-pointer' />

            {/* Menu Links */}
            <ul className='hidden md:flex gap-7 text-white'>
                <a href="#Header" className='cursor-pointer hover:text-gray-400 duration-500 transition-all'>Home</a>
                <a href="#About" className='cursor-pointer hover:text-gray-400 duration-500 transition-all'>About</a>
                <a href="#Projects" className='cursor-pointer hover:text-gray-400 duration-500 transition-all'>Projects</a>
                <a href="#Testimonials" className='cursor-pointer hover:text-gray-400 duration-500 transition-all'>Testimonials</a>
            </ul>

            {/* Sign Up Button */}
            <button className='hidden md:block bg-white px-8 py-2 rounded-full border-2 border-transparent hover:text-white hover:bg-transparent hover:border-white duration-500 transition-all'>Sign Up</button>

            {/* Menu Icon */}
            {!showMobileMenu && <img onClick={openMenu} src={assets.menu_icon} alt="Menu" className='w-7 md:hidden cursor-pointer' />}
        </div>    

        {/* ----------- Mobile Menu ----------- */}
        {showMobileMenu && (
        <div className={`fixed right-0 top-2 bottom-0 overflow-hidden bg-black bg-opacity-50 backdrop-blur-sm text-white transition-all transform duration-500 md:hidden ${animateMenu ? 'translate-x-0' : 'translate-x-full'} w-full`}>

          {/* Exit Icon */}
          <div className='flex justify-end p-6'>
            <ImExit onClick={closeMenu} className='text-2xl cursor-pointer hover:scale-110 duration-500 transition-all transform' alt='Exit' />
            {/* <img onClick={() => setShowMobileMenu(false)} src={assets.cross_icon} className='w-6 cursor-pointer' alt="Cross" /> */}
          </div>

          {/* Menu list items */}
          <ul className='flex flex-col items-center gap-10 mt-8 px-5 text-xl font-semibold'>
            <a onClick={() => setShowMobileMenu(false)} href="#Header" className='duration-500 transition-all px-6 py-3 rounded-full inline-block hover:bg-white hover:text-black hover:text-opacity-70'>Home</a>
            <a onClick={() => setShowMobileMenu(false)} href="#About" className='duration-500 transition-all px-6 py-3 rounded-full inline-block hover:bg-white hover:text-black hover:text-opacity-70'>About</a>
            <a onClick={() => setShowMobileMenu(false)} href="#Projects" className='duration-500 transition-all px-6 py-3 rounded-full inline-block hover:bg-white hover:text-black hover:text-opacity-70'>Projects</a>
            <a onClick={() => setShowMobileMenu(false)} href="#Testimonials" className='duration-500 transition-all px-6 py-3 rounded-full inline-block hover:bg-white hover:text-black hover:text-opacity-70'>Testimonials</a>
          </ul>
        </div>
        )}        
    </div>
  )
}

export default Navbar
