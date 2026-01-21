import React, { useState } from 'react'
import assets from '../assets/assets'
import ThemeTogglebtn from './themeTogglebtn'
import { motion } from "motion/react"

const Navbar = ({ theme, setTheme }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <motion.div 
    initial ={{opacity:0, y: -50}}
    animate={{opacity:1,y: 0}}
    transition={{duration: 0.6, ease:'easeOut'}}
    
    className=" flex items-center justify-between
px-4 sm:px-12 lg:px-24 xl:px-40 py-4
sticky top-0 z-20 font-medium
bg-white/50 dark:bg-gray-900/70 backdrop-blur-xl"
    >
      {/* Logo */}
      <img
        src={theme === 'dark' ? assets.logo_dark : assets.logo}
        className="w-32 sm:w-40"
        alt="logo"
      />

      {/* CENTER MENU */}
      <div className={`text-gray-700 dark:text-white sm:text-sm ${!sidebarOpen ? 'max-sm:w-0 overflow-hidden' : 'max-sm:w-60 max-sm:pl-10'} 
           max-sm:fixed top-0 bottom-0 right-0 max-sm:min-h-screen
          max-sm:h-full max-sm:flex-col max-sm:bg-primary max-sm:text-white
          max-sm:pt-20 flex sm:items-center gap-5 transition-all`}>
            
        <img src={assets.close_icon} alt="" className='w-5 absolute right-4 top-4 sm:hidden' onClick={() => setSidebarOpen(false)} />

        <a onClick={() => setSidebarOpen(false)} href="#" className="hover:border-b">Home</a>
        <a onClick={() => setSidebarOpen(false)} href="#services" className="hover:border-b">Services</a>
        <a onClick={() => setSidebarOpen(false)} href="#our-work" className="hover:border-b">Our-work</a>
        <a onClick={() => setSidebarOpen(false)} href="#contact-us" className="hover:border-b">Contact Us</a>
      </div>


      <div className='flex items-center gap-2 sm:gap-4'>

        <ThemeTogglebtn theme={theme} setTheme={setTheme} />

        <img src={theme === 'dark' ? assets.menu_icon_dark : assets.menu_icon} alt="" onClick={() => setSidebarOpen(true)} className='w-8 sm:hidden' />

        <a href="#contact-us"
          className="text-sm hidden sm:flex items-center gap-2
    bg-primary text-white px-6 py-2 rounded-full
    cursor-pointer hover:scale-105 transition-all">
          connect <img src={assets.arrow_icon} width={14} alt="" />
        </a>
      </div>
    </motion.div>

  )
}

export default Navbar
