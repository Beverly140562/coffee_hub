import React from 'react'
import { FaBell, FaSearch, FaUserCircle } from 'react-icons/fa';

function Header() {
  return (
    <header className="flex justify-between items-center py-4 px-8 bg-black text-white">
      {/* Logo */}
      <div className='flex items-center gap-2'>
        <h1 className="text-xl font-semibold">☕ Cafe Order Hub</h1>
      </div>
      {/* Search */}
      <div className='flex items-center gap-4 bg-[#1f1f1f] rounded-[15px] px-5 py-2 w-[500px]'>
        <FaSearch className="text-[#f5f5f5]" />
        <input
          type="text"
          placeholder="Search menu..."
          className="bg-[#1f1f1f] outline-none text-[#f5f5f5]  "
        />
      </div>
      {/* Logged User Profile */ }
      <div className='flex items-center gap-4'>
        <div className='bg-[#1f1f1f] p-3 rounded-[15px] cursor-pointer'>
          <FaBell className='text=[#f5f5f5] text-2xl' />
        </div>
        <div className='flex items-center gap-3 cursor-pointer'>
          <FaUserCircle className='text=[#f5f5f5] text-4xl' />
          <div className='flex items-center flex-col'>
            <h1 className='text-md text-[#f5f5f5] font-semibold'>Beverly</h1>
            <p className='text-sm text-[#ababab] font-medium'>Admin</p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
