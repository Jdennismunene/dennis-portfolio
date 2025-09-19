import React from 'react'

function Contact() {
  return (
    <section className='pt-24 overflow-hidden'>
      <h2 className='text-center text-lg'>Connect with me..</h2>
      <h1 className='text-center text-3xl font-bold'>Get <span className='text-gray-500 underline underline-offset-4 decoration-1 '>in touch</span></h1>
      <p className='text-center pt-3'>I would love to here from you. If you have any comments, questions or feedback use the form below</p>
      <div className='pt-3'>
        <form action="" className='max-w-2xl mx-auto'>
            <div className='grid grid-cols-auto gap-6 mt-10 mb-8'>
                <input type="text" placeholder='Enter your name'   className='flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white'/>
                <input type="email" placeholder='Enter your email' className='flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white'/>
            </div>
            <textarea name="message" id="" rows={5}  placeholder='Enter your message' className='w-full p-4 border-[0.5px] border-gray-400 bg-white rounded-md'></textarea>

            <button className='bg-black/80 text-white py-3 px-8 mx-auto w-max hover: bg-black duration-500 cursor-pointer flex items-center rounded-full my-3'>Submit now</button>

            <p className='mt-4'>Sending</p>
        </form>
      </div>
    </section>
  )
}

export default Contact
