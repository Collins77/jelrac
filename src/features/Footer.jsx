import React from 'react'
import logo from '../assets/logo.png'
import { Globe, Mail, MapPin, Phone } from 'lucide-react'

const Footer = () => {
  return (
    <div className=''>
        <div className='bg-[#171717] p-[60px] grid grid-cols-4 gap-4'> 
            <div>
                <img src={logo} alt="logo" className='w-[full] h-[100px] object-cover' />
            </div>
            <div className='flex flex-col gap-3 text-white'>
                <h1 className='font-bold text-2xl'>Contact Us</h1>
                <ul className='flex flex-col gap-3'>
                    <li className='flex gap-2 items-center text-sm'>
                        <Mail color='gray' />
                        info@jeltrackglobal.com
                    </li>
                    <li className='flex gap-2 items-center text-sm'>
                        <Phone color='gray' />
                        +254 712345678
                    </li>
                    <li className='flex gap-2 items-center text-sm'>
                        <MapPin color='gray' />
                        industrial Area, Nairobi, Kenya
                    </li>
                    <li className='flex gap-2 items-center text-sm'>
                        <Globe color='gray' />
                        www.jeltrackglobal.com
                    </li>
                </ul>
            </div>
            <div className='flex flex-col gap-3 text-white'>
                <h1 className='font-bold text-2xl'>Quick Links</h1>
                <ul className='flex flex-col gap-3'>
                    <li className=''>
                        <a href="/" className='hover:text-[#FF4C00] transition-all duration-300'>Home</a>
                    </li>
                    <li className=''>
                        <a href="/about" className='hover:text-[#FF4C00] transition-all duration-300'>About</a>
                    </li>
                    <li className=''>
                        <a href="/services" className='hover:text-[#FF4C00] transition-all duration-300'>Services</a>
                    </li>
                    <li className=''>
                        <a href="/gallery" className='hover:text-[#FF4C00] transition-all duration-300'>Gallery</a>
                    </li>
                    <li className=''>
                        <a href="/blog" className='hover:text-[#FF4C00] transition-all duration-300'>Blog</a>
                    </li>
                    <li className=''>
                        <a href="/contact" className='hover:text-[#FF4C00] transition-all duration-300'>Contact</a>
                    </li>
                </ul>
            </div>
            <div className='flex flex-col gap-3'>
                <h1 className='font-bold text-2xl text-white'>Newsletter</h1>
                <p className='text-white text-sm'>Subscribe to our Newsletter & Events right now to be updated.</p>
                <input type="email" className='p-2 bg-white text-gray-500 outline-none' placeholder='Email Address' />
            </div>
        </div>
        <div className='bg-[#111013] px-[60px] py-4 flex justify-between items-center'>
            <p className='text-[12px] text-white'>
                &copy;
                Copyright reserved by <span className='font-bold'>Jeltrack Global Limited</span>
            </p>
            <p className='text-[12px] text-white'>
                Terms of Services / Privacy policy
            </p>
        </div>
    </div>
  )
}

export default Footer