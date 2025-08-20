import React from 'react'
import TypeScroller from './TypeScroller'
import LeftMenu from './LeftMenu'
import { Link } from 'react-router-dom'
const Header = () => {
  return (
  
 
<div className="flex sticky z-10 top-0 bg-[#282828] flex-col ">
    <div className='flex  p-6 justify-between items-center '>

      <div className='flex gap-4'>
        
        
        <div className='flex gap-1'> 
        <img src="/youtube.svg" alt="" />
        <h1 className='text-2xl logo font-semibold text-white'>Youtube</h1>
        
        
        </div>
      </div>

      <div className=" hidden lg:flex gap-2 justify-center items-center">
        <input className='p-2  rounded-3xl border border-gray-600 bg-[#282828] text-white' type="search" placeholder='Search'/>
        <button className='hover:scale-110 transition-all'><img src="/search.svg" alt="" /></button>
      </div>


      <div className='flex gap-3'>
        <button><img className='hidden sm:block hover:scale-110 transition-all'  src="/bell-fill.svg" alt="" /></button>
        <button className='hover:scale-110 transition-all  lg:hidden'><img src="/search.svg" alt="" /></button>
        <img className='rounded-full h-10 w-10'  src="/download.jpg" alt="" />
      </div>

     
    </div> 
    <TypeScroller/>
    </div>
    

  )
}

export default Header