import React from 'react'
import { FcLike } from "react-icons/fc";
import { FiShoppingCart } from "react-icons/fi";
import { MdOutlineAccountCircle } from "react-icons/md";
import { IoIosSearch } from "react-icons/io";


const Navbar = () => {
  return (
    <>
    
    <nav className='flex justify-between px-8 py-4 items-center max-w-7xl mx-auto '>
        <div className='flex gap-8 items-center'>
            <h1 className=' text-xl sm:text-2xl font-bold hover:animate-spin'><a href="#home">EcoM</a></h1>
            <ul className='sm:flex text-xs lg:text-lg gap-4 hidden'>
                <li><a href="">Men</a></li>
                <li><a href="">Women</a></li>
                <li><a href="">Kids</a></li>
                <li><a href="">Blog</a></li>
                <li><a href="">Contact</a></li>
                <li><a href="" className='text-red-500'>Special Sale</a></li>
            </ul>
        </div>
        <div className='flex gap-4 items-center'>
            <div className=' w-32 md:w-80 flex items-center gap-4 px-4  bg-gray-200 border-gray-400 border-2 rounded-full '><IoIosSearch /><input type="search" name="" id="" className='w-full '/></div>
        <ul className='flex gap-4 text-xl'>
            <li><a href=""><FcLike /></a></li>
            <li><a href=""><FiShoppingCart /></a></li>
            <li><a href=""><MdOutlineAccountCircle /></a></li>
        </ul>
        </div>
    </nav>
    
    </>
  )
}

export default Navbar