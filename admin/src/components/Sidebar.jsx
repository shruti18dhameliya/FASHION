import React from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'

const Sidebar = () => {
  return (
    <div className='w-[18%] min-h-screen border-r-2  bg-gradient-to-b from-[#FFF9F2] via-[#F3E2D0] to-[#D9B38C]'>
        <div className='flex flex-col gap-4 pt-6 pl-[20%] text-[15px]'>

            <NavLink className='flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l'to="/">
                <img className='w-5 h-5' src={assets.dashboard_icon} alt="" />
                <p className='hidden md:block '>Dashboard</p>
            </NavLink>

            <NavLink className='flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l' to="/add">
                <img className='w-5 h-5' src={assets.add_icon} alt="" />
                <p className='hidden md:block'>Add Items</p>
            </NavLink>

            <NavLink className='flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l' to="/list">
                <img className='w-5 h-5' src={assets.order_icon} alt="" />
                <p className='hidden md:block'>List Items</p>
            </NavLink>

            <NavLink className='flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l' to="/orders">
                <img className='w-5 h-5' src={assets.cart_icon} alt="" />
                <p className='hidden md:block'>Orders</p>
            </NavLink>

            <NavLink className='flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l' to="/contacts">
              <img className='w-5 h-5' src={assets.notification_icon} alt="" />
              <p className='hidden md:block'>Contact</p>
            </NavLink>

            <NavLink
                className='flex items-center gap-3 border border-gray-300 border-r-0 px-3 py-2 rounded-l'
                to="/users">
                <img className='w-5 h-5' src={assets.profile_icon} alt="" />
                <p className='hidden md:block'>Users</p>
            </NavLink>



        </div>
    </div>
  )
}

export default Sidebar
  
