import React from 'react'
import Navbar from './Navbar'
import { motion } from 'framer-motion'

const Header = () => {
  return (
    <div className='relative min-h-screen mb-6 bg-cover bg-center flex items-center w-full overflow-hidden' style={{backgroundImage: "url('/header_img.png')"}} id='Header'>
        <Navbar />
        <motion.div
        initial={{opacity: 0, y: 100}}
        transition={{duration: 1.5}}
        whileInView = {{opacity: 1, y: 0}}
        viewport={{once: true}}
        className='container text-left md:text-center text-white mx-auto py-4 px-6 md:px-20'>
          <h2 className='text-5xl sm:text-6xl md:text-[70px] leading-[56px] inline-block max-w-3xl font-semibold md:pt-20'>Explore homes that fit your dreams</h2>
          <div className='space-x-6 mt-12 md:mt-10 mb-14 md:mb-0'>
            <a href="#Projects" className='border border-white px-8 py-3 rounded transform hover:scale-105 duration-500 transition-all inline-block'>Projects</a>
            <a href="#Contact" className='bg-blue-500 px-8 py-3 rounded transform hover:scale-105 hover:bg-white hover:text-blue-500 duration-500 transition-all inline-block'>Contact Us</a>
          </div>
        </motion.div>
    </div>
  )
}

export default Header