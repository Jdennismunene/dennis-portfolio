import Image from 'next/image'
import React from 'react'
import { assets, tools } from '../assets/assets'

function About() {
  return (
    <section className='pt-24 overflow-hidden mb-4'>
        <h1 className='text-3xl font-semibold text-center'>About <span className='underline underline-offset-4 decoration-1 text-gray-500'>me</span></h1>

      <div className='flex flex-col md:flex-row gap-4 xl:gap-20 justify-center w-full mt-4'>
            <Image src={assets.denno} alt='denno' className='rounded-3xl w-80 ml-10 h max-w-none'/>
            <div className='flex flex-col gap-6'>
                <p className='sm:max-w-2xl mx-3 sm:mx-6 text-lg'>I am an upcoming degree holder currently in Kirinyaga Univesity pursuing Bsc in Information Technology.I joined the University in the year 2023 Sept. and since then, coding and development has been my desire and mostly my hobby. Am also a born again Christian 😌. Am born and raised in Taita Taveta County, Voi in precise. Below is a download of my CV. Glad to know me more..</p>
                <a href="" className='border border-2 border-gray-500 rounded-full flex items-center gap-2 px-6 text-lg font-bold font-serif py-3 w-55 ml-4'>Download CV.
                    <Image src={assets.download_icon} alt='download' className='w-6'/>
                </a>
                <h2 className='text-2xl font-semibold ml-4'>Tools I use!</h2>
                <div className='flex items-center xl:gap-6 gap-4 ml-4'>
                    {tools.map((tool, index) => (
                        <div key={tool.id} className='flex items-center justify-center aspect-square w-16 border border-2 border-gray-500 rounded-2xl hover:-translate-y-2 duration-500 ease-in-out cursor-pointer'>
                            <Image src={tool.image} alt='tool_image' className='w-7 sm:w-10'/>
                        </div>
                    ))}
                </div>
            </div>
      </div>
    </section>
  )
}

export default About
