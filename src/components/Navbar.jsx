import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom';
import Logo from '../assets/hd-logo.png'

function Header() {
    const [header, setHeader] = useState(false);
    const [mobileNavOpen, setMobileNavOpen] = useState(false);

    useEffect(() => {
        const scrollYPos = window.addEventListener('scroll', () => {
            window.scrollY > 50 ? setHeader(true) : setHeader(false);
        });
        //remove event
        return () => window.removeEventListener('scroll', scrollYPos)
    })

    return (
        <header className={`sticky top-0 z-30 bg-orange-100 border-2 border-orange-200 transition-all w-full ${header ? 'py-2 sm:py-3 md:py-4 shadow-lg' : 'py-3 sm:py-4 md:py-6'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Mobile/Tablet Nav */}
                <div className='flex md:hidden justify-between items-center'>
                    <Link to="/" className="text-primary flex gap-1 sm:gap-2 items-center">
                        <img src={Logo} className='w-10 h-10 sm:w-8 sm:h-8' alt='logo' />
                        <h1 className='text-red-500 font-bold text-lg sm:text-xl'>
                            Glow
                            <span className="text-gray-800 font-semibold">Lounge</span>
                        </h1>
                    </Link>
                    <button
                        className='p-2 hover:bg-orange-200 rounded-lg transition-colors'
                        onClick={() => setMobileNavOpen(prev => !prev)}
                        aria-label="Toggle menu"
                    >
                        {mobileNavOpen ? <X className='w-6 h-6' /> : <Menu className='w-6 h-6' />}
                    </button>
                </div>

                {/* Mobile Menu Dropdown */}
                {mobileNavOpen && (
                    <ul
                        onClick={() => setMobileNavOpen(false)}
                        className='md:hidden mt-4 p-4 bg-orange-50 rounded-lg font-semibold text-base sm:text-lg flex flex-col gap-3 text-center border border-orange-200 shadow-lg'>
                        <li className='hover:text-red-500 transition-all cursor-pointer py-2'>
                            <Link to="/">Home</Link>
                        </li>
                        <li className='hover:text-red-500 transition-all cursor-pointer py-2'>
                            <Link to="/menu">Menu</Link>
                        </li>
                        <li className='hover:text-red-500 transition-all cursor-pointer py-2'>
                            <Link to="/aboutus">About</Link>
                        </li>
                        <li className='hover:text-red-500 transition-all cursor-pointer py-2'>
                            <Link to="/contact">Contact</Link>
                        </li>
                        <Link to="/booknow">
                            <button className='bg-red-500 px-4 py-3 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors mt-2 w-full'>
                                Book Now
                            </button>
                        </Link>
                    </ul>
                )}

                {/* Desktop Nav */}
                <div className='hidden md:flex justify-between items-center'>
                    <Link to="/" className="text-primary font-semibold flex gap-2 items-center">
                        <img src={Logo} className='w-20 h-20 lg:w-30 lg:h-30' alt='logo' />
                        <div className='text-red-500 text-xl lg:text-2xl font-bold'>
                            Glow
                            <span className="text-gray-800 font-semibold">Lounge</span>
                        </div>
                    </Link>
                    <div className='flex items-center'>
                        <ul className="flex items-center cursor-pointer gap-4 lg:gap-8 text-black font-semibold text-sm lg:text-base">
                            <li className='hover:text-red-500 transition-all'>
                                <Link to="/">Home</Link>
                            </li>
                            <li className='hover:text-red-500 transition-all'>
                                <Link to="/menu">Menu</Link>
                            </li>
                            <li className='hover:text-red-500 transition-all'>
                                <Link to="/aboutus">About</Link>
                            </li>
                            <li className='hover:text-red-500 transition-all'>
                                <Link to="/contact">Contact</Link>
                            </li>
                            <Link to="/booknow">
                                <button className='bg-red-500 px-4 lg:px-6 py-2 lg:py-2.5 text-white rounded-lg hover:bg-red-600 transition-colors text-sm lg:text-base'>
                                    Book Now
                                </button>
                            </Link>
                        </ul>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header