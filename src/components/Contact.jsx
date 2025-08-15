import React from 'react'
import { toast } from 'react-toastify';
import { motion } from 'framer-motion'

const Contact = () => {

  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "cfa2e255-175c-4d22-8e5d-d0fde9b6b6bb");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("");
    //   alert('Form Submitted Successfully!')
    toast.success('Form Submitted Successfully')
      event.target.reset();
    } else {
      console.log("Error", data);
    //   alert(data.message)
    toast.error(data.message)
      setResult("");
    }
  }

  return (
    <motion.div
    initial={{opacity: 0, x: -200}}
    transition={{duration: 1}}
    whileInView = {{opacity: 1, x: 0}}
    viewport={{once: true}}
    className='text-center p-6 md:pt-8 pt-10 py-8 md:px-15 md:mt-2 mt-10 w-full overflow-hidden' id='Contact'>
        <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>Contact <span className='underline underline-offset-4 decoration-1 under font-light'>With Us</span></h1>
        <p className='text-center text-gray-500 md:mb-6 mb-10 max-w-80 mx-auto'>Ready to Make a Move? Let's Build Your Future Together</p>

        <form onSubmit={onSubmit} className='max-w-2xl mx-auto text-gray-600 pt-4'>
            <div className='flex flex-wrap'>
                <div className='w-full md:w-1/2 text-left'>
                    Your Name
                    <input className='w-full border border-gray-300 rounded py-3 px-4 mt-2 md:mb-0 mb-2' type="text" name='Name' placeholder='Your Name' required />
                </div>
                <div className='w-full md:w-1/2 text-left md:pl-4'>
                    Your Email 
                    <input className='w-full border border-gray-300 rounded py-3 px-4 mt-2' type="email" name='Email' placeholder='Your Email' required />
                </div>
            </div>

            <div className='md:my-3 my-6 text-left'>
                Message
                <textarea className='w-full border border-gray-300 rounded py-3 px-4 mt-2 resize-none h-48' name="Message" placeholder='Message' required></textarea>
            </div>

            <button className='border-2 border-transparent bg-blue-500 text-white py-2 px-12 mb-10 rounded hover:bg-white hover:text-blue-500 duration-500 transition-all hover:border-blue-500'>{result ? result : 'Send Message'}</button>
        </form>
    </motion.div>
  )
}

export default Contact