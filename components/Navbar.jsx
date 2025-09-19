'use client'
import Image from 'next/image'
import React, { useEffect, useRef, useState } from 'react'
import { assets } from '../assets/assets'

function Navbar() {

    const [isScroll, setIsScroll] = useState(false)

    const sideMenuRef = useRef();

    const openMenu = () => {
        sideMenuRef.current.style.transform = 'translateX(-16rem)'
    }
    const closeMenu = () => {
        sideMenuRef.current.style.transform = 'translateX(16rem)'
    }

    useEffect(() => {
        window.addEventListener('scroll', () => {
            if (scrollY > 50) {
                setIsScroll(true)
            }
            else {
                setIsScroll(false)
            }
        })
    }, [])

  return (
    <header className={`flex items-center justify-evenly  py-2 ${isScroll ? "w-full bg-gray-700 shadow-md fixed" : ""}`}>
      <div className='flex items-center'>
        <Image src={assets.logo} alt='logo' className='md:w-20 sm:w-15 w-15'/>
        <h1 className={`md:text-3xl sm:text-2xl text-xl font-serif font-bold ${isScroll ? "text-white" : ""}`}>dennis</h1>
      </div>
      <nav className=''>
        <ul className={`hidden sm:flex items-center  md:px-8 px-4 py-3 sm:gap-5 md:gap-8 font-serif  ${isScroll ? "text-white" : "border-2 border-gray-700 rounded-full shadow-md"}`}>
            <li className='md:text-xl text-lg hover:text-orange-500 hover:underline underline-offset-4 decoration-1 under font-light transition duration-500 ease-in-out'><a href="#">Home</a></li>
            <li className='md:text-xl text-lg hover:text-orange-500 hover:underline underline-offset-4 decoration-1 under font-light transition duration-500 ease-in-out'><a href="#">About</a></li>
            <li className='md:text-xl text-lg hover:text-orange-500 hover:underline underline-offset-4 decoration-1 under font-light transition duration-500 ease-in-out'><a href="#">Skills</a></li>
            <li className='md:text-xl text-lg hover:text-orange-500 hover:underline underline-offset-4 decoration-1 under font-light transition duration-500 ease-in-out'><a href="#">My Work</a></li>
            <li className='md:text-xl text-lg hover:text-orange-500 hover:underline underline-offset-4 decoration-1 under font-light transition duration-500 ease-in-out'><a href="#">Contact</a></li>
        </ul>
      </nav>

      <div className='flex items-center gap-6'>
        <button className='cursor-pointer'>
            <Image src={assets.moon} alt='moon'/>
        </button>

        <a href="" className={`border-2 rounded-full hidden xl:flex items-center gap-1 py-1 px-3 font-serif text-lg ${isScroll ? "text-white" : ""}`}>
            Contact 
            <Image src={assets.arrow} alt='arrow'/>
        </a>

        <button className='cursor-pointer sm:hidden ml-4' onClick={openMenu}>
            <Image src={assets.menu} alt='menu'/>
        </button>
      </div>

      {/*----mobile view---*/}
      <nav ref={sideMenuRef} className='fixed top-0 bottom-0 bg-gray-700 -right-64 w-48 h-screen z-0 transition duration-500 ease-in-out px-10 py-20 sm:hidden flex flex-col gap-4'>
        <div onClick={closeMenu} className='absolute top-6 right-6'>
            <Image src={assets.close} alt='close'/>
        </div>

        <ul className='flex flex-col gap-4'>
            <li><a href=""  onClick={closeMenu} className='text-xl font-serif font-semibold'>Home</a></li>
            <li><a href=""  onClick={closeMenu} className='text-xl font-serif font-semibold'>About</a></li>
            <li><a href=""  onClick={closeMenu} className='text-xl font-serif font-semibold'>Skills</a></li>
            <li><a href=""  onClick={closeMenu} className='text-xl font-serif font-semibold'>My Work</a></li>
            <li><a href=""  onClick={closeMenu} className='text-xl font-serif font-semibold'>Contact</a></li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
