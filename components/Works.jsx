import Image from 'next/image'
import React from 'react'
import { assets, works } from '../assets/assets'

function Works() {
  return (
    <section className='pt-20'>
      <h3 className='text-center text-lg'>What i have done..</h3>
      <h1 className='text-center text-3xl font-semibold my-2'>My <span className='text-gray-500 underline underline-offset-4 decoration-1'>Works</span></h1>
      <p className='text-center text-lg'>What i have recently done in terms of mobile development, frontend design, backend design..</p>

      <div className='grid xl:grid-cols-3 gap-2 mb-2 mt-3'>
        {works.map((work, index) => (
            <div key={index} className='border border-2 border-gray-800 rounded-xl hover:-translate-y-2 hover:bg-orange-300 flex flex-col items-center justify-center xl:w-[80%] xl:ml-8'>
                <Image src={work.image} alt='image'/>
                <h2 className='text-xl font-semibold'>{work.title}</h2>
                <p className='mx-3'>{work.text}</p>
                <button className='border border-2 px-5 py-2 rounded-full my-3 hover:-translate-y-1'>
                    <a href="" className='text-lg font-semibold'>{work.button}</a>
                </button>
            </div>
        ))}
      </div>
    </section>
  )
}

export default Works
