import React from 'react'
import { assets } from './../assets/assets.js';
import { motion } from 'framer-motion'

const About = () => {
  return (
    <div className='flex flex-col items-center justify-center container mx-auto md:mt-16 mt-10 pt-8 p-10 md:px-15 w-full overflow-hidden' id='About'>
        <motion.div
        initial={{opacity: 0, x: 200}}
        transition={{duration: 1}}
        whileInView = {{opacity: 1, x: 0}}
        viewport={{once: true}}
        >
        <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>About <span className='underline underline-offset-4 decoration-1 under font-light'>Our Brand</span></h1>  
        <p className='text-gray-500 mx-auto max-w-80 text-center mb-6'>Passionate About Properties, Dedicated to Your Vision</p>
        <div className='flex flex-col md:flex-row items-center md:items-start md:gap-20'>
            {/* Left Part */}
            <img src={assets.brand_img} alt="Brand" className='w-full sm:w-[39%] max-w-lg rounded' />
            {/* Right Part */}
            <div className='flex flex-col items-center md:items-start mt-6 text-gray-600'>
                <div className='grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28'>
                    <div>
                        <p className='text-4xl font-medium text-gray-800'>10+</p>
                        <p>Years of Excellence</p>
                    </div>
                    <div>
                        <p className='text-4xl font-medium text-gray-800'>12+</p>
                        <p>Projects Completed</p>
                    </div>
                    <div>
                        <p className='text-4xl font-medium text-gray-800'>20+</p>
                        <p>Mn. Sq. Ft. Delivered</p>
                    </div>
                    <div>
                        <p className='text-4xl font-medium text-gray-800'>25+</p>
                        <p>Ongoing Projects</p>
                    </div>
                </div>
                <p className='mt-8 my-4 max-w-lg'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem ducimus sint voluptas soluta unde sequi inventore cumque eveniet. Reprehenderit impedit vitae quisquam non ex nostrum voluptas numquam minus repellat cum?</p>
                <button className='bg-blue-500 text-white px-8 py-2 rounded border-2  border-transparent hover:bg-white hover:border-blue-500 hover:text-blue-500 duration-500 transition-all'>Learn more</button>
            </div>
        </div>
        </motion.div>
    </div>
  )
}

export default About
