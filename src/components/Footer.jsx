import React from 'react'
import { assets } from './../assets/assets.js';

const Footer = () => {
  return (
    <div className='pt-10 px-4 md:px-20 bg-gray-900 w-full overflow-hidden' id='Footer'>

      {/* Part - I */}
      <div className='container mx-auto flex flex-col md:flex-row justify-between items-start'>
        <div className='w-full md:w-1/3 mb-10 md:mb-0'>
            <img src={assets.logo_dark} alt="Logo Dark" />
            <p className='text-gray-400 mt-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum vitae consequuntur cumque saepe enim officiis voluptate, nemo rerum, officia voluptatibus, et eveniet. Nemo, impedit velit.</p>
        </div>
        <div className='w-full md:w-1/5 mb-10 md:mb-0'>
            <h3 className='text-white text-lg font-bold mb-4'>Company</h3>
            <ul className='flex flex-col gap-2 text-gray-400'>
                <a href="#Header" className='hover:text-white'>Home</a>
                <a href="#About" className='hover:text-white'>About Us</a>
                <a href="#Contact" className='hover:text-white'>Contact Us</a>
                <a href="#" className='hover:text-white'>Privacy Policy</a>
            </ul>
        </div>
        <div className='w-full md:w-1/3'>
            <h3 className='text-white text-lg font-bold mb-4'>Subscribe to Our NewsLetter</h3>
            <p className='text-gray-400 mb-4 max-w-80'>The latest news, articles, and resources, sent to your inbox weekly.</p>
            <div className='flex gap-2'>
                <input className='p-2 rounded bg-gray-800 text-gray-400 border border-gray-700 focus:outline-none w-full md:w-auto' type="email" placeholder='Enter your Email' />
                <button className='py-2 px-4 rounded bg-blue-500 text-white'>Subscribe</button>
            </div>
        </div>
      </div>

      {/* Part - II */}
      <div className='border-t border-gray-700 py-4 mt-10 text-center text-gray-500'>
        Copyright 2024 © HouseHunt. All Rights Reserved.
      </div>

    </div>
  )
}

export default Footer
