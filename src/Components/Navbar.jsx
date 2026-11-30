import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <nav className='bg-slate-600 shadow-lg flex items-center justify-around px-32 py-3 fixed top-0 left-0 w-full'>
        <Link to='/'>
        <span className='font-semibold flex items-center gap-3 text-blue-400'>
            <span className='text-2xl font-semibold'>React-Router

            </span>

        </span>
        </Link>

        <div className='flex items-center gap-4 text-blacko' >
            <Link to='/' className='flex items-center gap-4 text-black bg-white py-1 px-3 hover:text-sky-400 rounded-2xl hover:bg-slate-500 duration-200 transition-all' >

            Home
           
            </Link>
              <Link to='/About' className='flex items-center gap-4 text-black bg-white py-1 px-3 hover:text-sky-400 rounded-2xl hover:bg-slate-500 duration-200 transition-all' >

            About
           
            </Link>
              <Link to='/Contact' className='flex items-center gap-4 text-black bg-white py-1 px-3 hover:text-sky-400 rounded-2xl hover:bg-slate-500 duration-200 transition-all' >

            Contact
           
            </Link>



        </div>
      
    </nav>
  )
}

export default Navbar
