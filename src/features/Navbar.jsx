import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'
import logo from '../assets/logo.png'
import { useLocation } from 'react-router-dom'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const toggleMenu = () => setMenuOpen(!menuOpen)

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'ABOUT', path: '/about' },
    { name: 'SERVICES', path: '/services' },
    { name: 'GALLERY', path: '/gallery' },
    { name: 'BLOG', path: '/blog' },
    { name: 'CONTACT', path: '/contact' },
  ]

  return (
    <nav className='h-[70px] bg-white border-b border-gray-100 flex items-center justify-between px-[30px] sm:px-[50px] relative z-50'>
      {/* Logo */}
      <a href="/" className='flex items-center'>
        <img 
          src={logo} 
          alt="logo" 
          className='w-[130px] h-auto object-contain transition-all duration-300 hover:scale-105'
          loading='lazy'
        />
      </a>

      {/* Desktop Menu */}
      <ul className='hidden md:flex items-center gap-6'>
        {navLinks.map(link => (
          <li key={link.name}>
            <a 
              href={link.path}
              className={`text-[#005465] font-medium transition-colors duration-300 hover:text-[#FF4C00] ${
                location.pathname === link.path ? 'text-[#FF4C00]' : ''
              }`}
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>

      {/* Mobile Menu Toggle */}
      <button 
        onClick={toggleMenu}
        className='md:hidden focus:outline-none text-[#005465]'
      >
        {menuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className='absolute top-[70px] left-0 w-full bg-white shadow-lg border-t border-gray-100 flex flex-col items-center py-4 space-y-4 md:hidden animate-slideDown'>
          {navLinks.map(link => (
            <a 
              key={link.name}
              href={link.path}
              onClick={() => setMenuOpen(false)}
              className={`text-[#005465] text-lg font-medium transition-colors duration-300 hover:text-[#FF4C00] ${
                location.pathname === link.path ? 'text-[#FF4C00]' : ''
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}

export default Navbar
