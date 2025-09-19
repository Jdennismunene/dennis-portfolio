'use client'
import Image from 'next/image'
import React from 'react'
import { assets } from '../assets/assets'
import { Typewriter } from 'react-simple-typewriter'

function Header() {
  return (
    <section className='pt-10 overlow-hidden'>
      <div className='flex flex-col items-center justify-center mt-4 gap-2'>
        <Image  src={assets.dennis} alt='dennis' className='w-60 rounded-full'/>
        <h2 className='text-2xl font-serif font-semibold'>Hi! I am Dennis <span className='text-orange-300 underline underline-offset-4 decoration-2 w-2'>Munene.</span></h2>
      </div>
      <div className='flex flex-col items-center justify-center pt-4'>
        <h1 className='xl:text-5xl text-2xl font-serif font-bold'>
          I am a {''}
          <span className='text-orange-300'>
            <Typewriter words={['Frontend Developer', 'Mobile Developer', 'UI/UX Developer', 'Backend Developer']} loop={0} cursor cursorStyle="|" typeSpeed={80} deleteSpeed={50} delaySpeed={1500} />
          </span> 
        </h1>
        <h2 className='max-w-2xl ml-6 pt-6 text-lg font-sans'>Hello everyone, welcome to my personal portfolio and below are my social media handles. Will be gratefull to link up, connect, socialize, grow and aid each other..</h2>

        <div className='flex sm:gap-6 gap-3 pt-8 cursor-pointer'>
          <Image src={assets.whatsapp} alt='whatsapp' className='sm:w-20 w-15 h-15 sm:h-20 p-2 rounded-full bg-gray-700 transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-orange-300'/>
          <Image src={assets.instagram} alt='instagram' className='sm:w-20 w-15 h-15 sm:h-20 p-2 rounded-full bg-gray-700 transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-orange-300'/>
          <Image src={assets.linkedin} alt='linkedin' className='sm:w-20 w-15 h-15 sm:h-20 p-3 rounded-full bg-gray-700 transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-orange-300'/>
          <Image src={assets.twitter} alt='twitter' className='sm:w-20 w-15 h-15 sm:h-20 p-2 rounded-full bg-gray-700 transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-orange-300'/>
          <Image src={assets.github} alt='github' className='sm:w-20 w-15 h-15 sm:h-20 p-2 rounded-full bg-gray-700 transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-orange-300'/>
        </div>
      </div>
    </section>
  )
}

export default Header
