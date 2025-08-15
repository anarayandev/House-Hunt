import React from 'react'
import { assets, testimonialsData } from './../assets/assets.js';
import { motion } from 'framer-motion'

const Testimonials = () => {
  return (
    <div className='container mx-auto py-10 md:px-15 w-full overflow-hidden' id='Testimonials'>
      <motion.div
      initial={{opacity: 0, x: 200}}
      transition={{duration: 1}}
      whileInView = {{opacity: 1, x: 0}}
      viewport={{once: true}}
      >
      <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>Customer <span className='underline underline-offset-4 decoration-1 under font-light'>Testimonials</span></h1>
      <p className='text-center text-gray-500 md:mb-12 mb-20 max-w-80 mx-auto'>Real Stories from Those Who Found their Homes With Us</p>

      <div className='flex flex-wrap justify-center gap-28 md:gap-12'>
        {testimonialsData.map((testimonial, index) => (
            <div key={index} className='md:max-w-[260px] max-w-[290px] border shadow-lg rounded md:p-6 py-14 px-6 text-center'>
                <img src={testimonial.image} alt={testimonial.alt} className='w-16 md:w-14 md:h-14 h-16 rounded-full mx-auto md:mb-4 mb-6' />
                <h2 className='text-xl text-gray-700 font-medium'>{testimonial.name}</h2>
                <p className='text-gray-500 md:mb-2 mb-4 text-sm'>{testimonial.title}</p>
                <div className='flex justify-center gap-1 text-red-500 mb-4'>
                    {Array.from({length: testimonial.rating}, (item, index) => (
                        <img key={index} src={assets.star_icon} alt="" />
                    ))}
                </div>
                <p className='text-gray-600 text-sm'>{testimonial.text}</p>
            </div>
        ))}
      </div>
      </motion.div>

    </div>
  )
}

export default Testimonials
