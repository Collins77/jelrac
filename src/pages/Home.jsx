import React, { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Clock5, Mail, Package, Phone, Quote, Star, User } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import bgImage1 from '../assets/bgImage1.jpg'
import bgImage2 from '../assets/bgImage2.png'
import bgImage3 from '../assets/bgImage3.png'
import bgImage4 from '../assets/bgImage4.jpg'
import bgImage5 from '../assets/bgImage5.png'
import about from '../assets/about.png'
import gold from '../assets/gold.png'
import choose from '../assets/choose.png'
import choose1 from '../assets/choose2.png'
import contact1 from '../assets/contact1.png'
import contact2 from '../assets/contact2.png'
import contact3 from '../assets/contact3.png'
import contact4 from '../assets/contact4.png'

const slides = [
    {
        id: 1,
        bgImage: `url(${bgImage1})`,
        title: "Logistics Solutions Around The World",
        subtitle: "Connecting Markets, Moving Possibilities—Seamless Logistics & Trusted Mineral Trade with Jelrack Global Limited",
        cta: "FIND OUT MORE",
    },
    {
        id: 2,
        bgImage: `url(${bgImage3})`,
        title: "TRANSFORMING SCRAP INTO VALUE, ONE METAL AT A TIME",
        subtitle: "Our innovative recycling processes and global trading network ensure that every piece of scrap is repurposed into valuable resources.",
        cta: "FIND OUT MORE",
    },
    {
        id: 3,
        bgImage: `url(${bgImage5})`,
        title: "Your Trusted Partner in Global Precious Commodities & Logistics",
        subtitle: "From Precious Metals & Stones to Secure Logistics – We Deliver Excellence at Every Step.",
        cta: "FIND OUT MORE",
    },
    {
        id: 4,
        bgImage: `url(${bgImage2})`,
        title: "Where Precision Meets Prestige in Trade & Logistics",
        subtitle: "Expertly Handling Precious Metals, Refinery Services, and Secure Global Logistics.",
        cta: "FIND OUT MORE",
    },
    {
        id: 5,
        bgImage: `url(${bgImage4})`,
        title: "Global Leaders in Precious Metals, Stones & Secure Trade",
        subtitle: "Specializing in Processing, Logistics, and Security for High-Value Commodities.",
        cta: "FIND OUT MORE",
    },
]

const Home = () => {
    const [current, setCurrent] = useState(0)
    const navigate = useNavigate()

    // Auto-slide every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent(prev => (prev + 1) % slides.length)
        }, 5000)
        return () => clearInterval(interval)
    }, [])

    const nextSlide = () => setCurrent((current + 1) % slides.length)
    const prevSlide = () => setCurrent((current - 1 + slides.length) % slides.length)

    return (
        <div>
            <div className='relative h-[85vh] w-full overflow-hidden'>
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={`absolute top-0 left-0 h-full w-full bg-cover bg-center transition-opacity duration-1000 ${index === current ? 'opacity-100' : 'opacity-0'
                            }`}
                        style={{ backgroundImage: slide.bgImage }}
                    >
                        <div className='h-full w-full bg-linear-to-r from-[#005465] to-transparent flex flex-col justify-center px-[60px]'>
                            <h1 className='text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg uppercase w-[80%]'>
                                {slide.title}
                            </h1>
                            <p className='text-lg md:text-xl text-gray-200 max-w-[700px] mb-6'>
                                {slide.subtitle}
                            </p>
                            <button
                                onClick={() => navigate('/about')}
                                className='bg-[#FF4C00] cursor-pointer text-white px-6 py-3 shadow-md hover:bg-[#005465] transition-all duration-300 w-fit'
                            >
                                {slide.cta}
                            </button>
                        </div>
                    </div>
                ))}

                {/* Arrows */}
                <button
                    onClick={prevSlide}
                    className='absolute left-6 top-1/2 -translate-y-1/2 bg-white/40 hover:bg-white/70 p-2 rounded-full transition'
                >
                    <ChevronLeft size={28} className='text-white' />
                </button>
                <button
                    onClick={nextSlide}
                    className='absolute right-6 top-1/2 -translate-y-1/2 bg-white/40 hover:bg-white/70 p-2 rounded-full transition'
                >
                    <ChevronRight size={28} className='text-white' />
                </button>

                {/* Dots */}
                <div className='absolute bottom-6 w-full flex justify-center gap-2'>
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrent(index)}
                            className={`h-3 w-3 rounded-full transition-all duration-300 ${index === current ? 'bg-[#FF4C00]' : 'bg-white/60'
                                }`}
                        ></button>
                    ))}
                </div>
            </div>
            <div className='px-[60px] py-10 bg-white flex justify-between gap-2'>
                <div className='w-[50%] flex flex-col gap-6'>
                    <h1 className='text-3xl font-bold '>About Us</h1>
                    <p className='text-gray-500'>At Jelrack Global Limited, we are committed to providing world-class logistics solutions tailored to meet your shipping needs. With a strong network and years of expertise, we specialize in Precious Metals Trade, Precious Stones Trade, Refinery Services, Ferrous Processing, Non-Ferrous Processing, Global Logistics , Brokerage & Trading, Security & Storage. <br />
                        Our mission is to ensure your cargo moves efficiently, safely, and cost-effectively across borders and continents. Whether it’s express air shipments, secure sea freight, seamless road transport, or expert customs clearance, we have the experience and infrastructure to handle it all. <br />
                        Partner with us for reliable logistics solutions that drive your business forward.</p>
                    <button className='bg-[#FF4C00] px-4 py-3 w-fit text-white'>READ MORE</button>
                </div>
                <div className='w-[50%] relative'>
                    <img src={about} alt="about" className='w-full' />
                    <div className='absolute top-0 left-0 w-[80%] h-full bg-linear-to-r from-[#005465] to-transparent'></div>
                </div>
            </div>
            <div className='bg-[#005465] px-[60px] py-10'>
                <div className='bg-white w-full p-[60px] flex justify-between items-center gap-10'>
                    <div className='flex flex-col gap-6 w-[50%]'>
                        <h1 className='font-bold text-3xl'>Our Services</h1>
                        <p className='text-gray-500'>We specialize in providing comprehensive logistics solutions, including Precious Metals Trade, Precious Stones Trade, Refinery Services, Ferrous Processing, Non-Ferrous Processing, Global Logistics , Custom Clearance & Brokerage, Security & Storage, Brokerage & Trading ensuring seamless and efficient cargo movement across global supply chains."</p>
                        <button className='bg-[#FF4C00] px-4 py-3 w-fit text-white'>READ MORE</button>
                    </div>
                    <div className='w-[40%]'>
                        <img src={gold} alt="services" className='w-full h-[250px] object-fit' />
                    </div>
                </div>
            </div>
            <div className='px-[60px] py-10 bg-gray-50 flex'>
                <div className='w-[65%]'>
                    <div className='w-[60%] bg-[#005465] h-[400px] relative'>
                        <div className='absolute top-[16%] -right-[100px] left-[50px]'>
                            <img src={choose} alt="choose" className='' />
                        </div>
                        <div>
                            <img src={choose1} alt="choose2" className='absolute bottom-[14%] left-[140px] w-[200px] h-[70px] object-cover' />
                        </div>
                    </div>
                </div>
                <div className='w-[35%] flex flex-col gap-6'>
                    <h1 className='font-bold text-3xl'>Why Choose Us</h1>
                    <p className='text-gray-500'>Leverage agile frameworks to provide a robust synopsis for strategy foster collaborative thinking to further the overall value proposition. </p>
                    <div className='flex flex-col gap-4'>
                        <div className='flex gap-4'>
                            <div className='w-10 h-10 p-2 rounded-full bg-[#FF4C00] flex items-center justify-center'>
                                <Package color='white' />
                            </div>
                            <div className='flex flex-col gap-2'>
                                <h1 className='font-bold'>Reliable & Efficient Logistics Solutions</h1>
                                <p className='text-sm text-gray-500'>We ensure timely and secure cargo transportation through our specialized services in Air Freight, Sea Freight, Road Transport, Custom Brokerage & Clearance, and Warehousing.</p>
                            </div>
                        </div>
                        <div className='flex gap-4'>
                            <div className='w-10 h-10 p-2 rounded-full bg-[#FF4C00] flex items-center justify-center'>
                                <Package color='white' />
                            </div>
                            <div className='flex flex-col gap-2'>
                                <h1 className='font-bold'>Global Reach with Local Expertise</h1>
                                <p className='text-sm text-gray-500'>With a strong network of international partners and deep knowledge of local regulations, we provide seamless shipping solutions across borders.</p>
                            </div>
                        </div>
                        <div className='flex gap-4'>
                            <div className='w-10 h-10 p-2 rounded-full bg-[#FF4C00] flex items-center justify-center'>
                                <Package color='white' />
                            </div>
                            <div className='flex flex-col gap-2'>
                                <h1 className='font-bold'>Customer-Centric Approach</h1>
                                <p className='text-sm text-gray-500'>We prioritize your business needs, offering tailored logistics solutions, real-time tracking, and exceptional customer support to ensure a hassle-free experience. Would you like any modifications to align with your company's unique strengths?</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='p-[60px] bg-white flex flex-col gap-6'>
                <h1 className='font-bold text-3xl'>What Our Customers Say</h1>
                <div className='flex relative'>
                    <div className='w-[50%] p-14 flex flex-col gap-4 bg-gray-100'>
                        <div className='flex justify-between'>
                            <div className='flex items-center gap-3'>
                                <div className='w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center'>
                                    <User color='white' />
                                </div>
                                <div>
                                    <h1 className='font-bold text-sm'>John Martin</h1>
                                    <p className='text-gray-500 text-sm'>Baseline Inc</p>
                                </div>
                            </div>
                            <div className='w-10 h-10 flex items-center justify-center rounded-full bg-linear-to-r from-[#FFB629] to-[#FFB629]/50'>
                                <Quote color='#005465' />
                            </div>
                        </div>
                        <p className='text-gray-500 text-sm'>Jelrack Global Limited has been a game-changer for our business. Their air and sea freight services are fast, reliable, and cost-effective. We can always count on them for timely deliveries!</p>
                        <div className='flex items-center gap-1'>
                            <Star color='#FDAF3B' fill='#FDAF3B' />
                            <Star color='#FDAF3B' fill='#FDAF3B' />
                            <Star color='#FDAF3B' fill='#FDAF3B' />
                            <Star color='#FDAF3B' fill='#FDAF3B' />
                            <Star color='#FDAF3B' fill='#FDAF3B' />
                        </div>
                    </div>
                    <div className='w-[50%] absolute -top-4 bottom-4 left-[50%] p-14 flex flex-col gap-4 bg-[#FF4C00]'>
                        <div className='flex justify-between'>
                            <div className='flex items-center gap-3'>
                                <div className='w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center'>
                                    <User color='white' />
                                </div>
                                <div>
                                    <h1 className='font-bold text-sm text-white'>John Martin</h1>
                                    <p className='text-gray-200 text-sm'>Baseline Inc</p>
                                </div>
                            </div>
                            <div className='w-10 h-10 flex items-center justify-center rounded-full bg-white'>
                                <Quote color='#005465' />
                            </div>
                        </div>
                        <p className='text-gray-200 text-sm'>Jelrack Global Limited has been a game-changer for our business. Their air and sea freight services are fast, reliable, and cost-effective. We can always count on them for timely deliveries!</p>
                        <div className='flex items-center gap-1'>
                            <Star color='#FDAF3B' fill='#FDAF3B' />
                            <Star color='#FDAF3B' fill='#FDAF3B' />
                            <Star color='#FDAF3B' fill='#FDAF3B' />
                            <Star color='#FDAF3B' fill='#FDAF3B' />
                            <Star color='#FDAF3B' fill='#FDAF3B' />
                        </div>
                    </div>
                </div>
            </div>
            <div className='p-[60px] bg-[#005465]'>
                <div className='flex gap-6 mb-12'>
                    <div className='w-[35%] flex flex-col gap-3'>
                        <h1 className='text-white font-bold text-3xl'>Get in touch with us</h1>
                        <p className='text-white'>Ready to streamline your shipping operations? Contact us today to discuss your needs and discover how Jelrack Shipping Services can elevate your cargo transportation experience.</p>
                        <div className='flex flex-col gap-4'>
                            <div className='flex gap-2 items-center'> 
                                <div className='bg-[#0C6A7E] w-10 h-10 rounded-full flex items-center justify-center'>
                                    <Mail color='#FDAF3B' size={20} />
                                </div>
                                <div className='text-white text-sm'>
                                    <h1 className='font-semibold'>Email</h1>
                                    <p>info@jelrack.com</p>
                                </div>
                            </div>
                            <div className='flex gap-2 items-center'> 
                                <div className='bg-[#0C6A7E] w-10 h-10 rounded-full flex items-center justify-center'>
                                    <Phone color='#FDAF3B' size={20} />
                                </div>
                                <div className='text-white text-sm'>
                                    <h1 className='font-semibold'>Phone</h1>
                                    <p>(+254) 712345678</p>
                                </div>
                            </div>
                            <div className='flex gap-2 items-center'> 
                                <div className='bg-[#0C6A7E] w-10 h-10 rounded-full flex items-center justify-center'>
                                    <Clock5 color='#FDAF3B' size={20} />
                                </div>
                                <div className='text-white text-sm'>
                                    <h1 className='font-semibold'>Mon - Fri 9.00 - 17.00</h1>
                                    <p>Weekends Closed</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='w-[65%]'>
                        <form action="" className='grid grid-cols-2 gap-4'>
                            <input type="text" className='p-2 border border-gray-300 outline-none text-gray-200' placeholder='Your Name*' />
                            <input type="text" className='p-2 border border-gray-300 outline-none text-gray-200' placeholder='Email*' />
                            <input type="text" className='p-2 border border-gray-300 outline-none text-gray-200' placeholder='Phone Number*' />
                            <input type="text" className='p-2 border border-gray-300 outline-none text-gray-200' placeholder='City*' />
                            <textarea name="" id="" rows={5} className='col-span-2 p-2 border border-gray-300 outline-none text-gray-200' placeholder='Your Message'></textarea>
                            <button className='bg-[#FF4C00] px-3 py-2 text-white cursor-pointer w-fit'>Submit Message</button>
                        </form>
                    </div>
                </div>
                <div className='grid grid-cols-4'>
                    <img src={contact1} alt="contact" className='h-[180px] w-full object-cover'/>
                    <img src={contact2} alt="contact" className='h-[180px] w-full object-cover'/>
                    <img src={contact3} alt="contact" className='h-[180px] w-full object-cover'/>
                    <img src={contact4} alt="contact" className='h-[180px] w-full object-cover'/>
                </div>
            </div>
        </div>
    )
}

export default Home
