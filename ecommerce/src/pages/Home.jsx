import React from 'react'
import Navbar from '../components/Navbar'

const Home = () => {
  return (
    <>
    <Navbar />
    <div className=" hero-banner relative max-w-full  overflow-hidden ">
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFYDEpWDGdJ8VoPp64sOGglSSt_35F7JOb4GcMpCnzMA&s=10" className="block h-auto w-full object-cover" />
      <div className="absolute inset-0 flex flex-col items-start justify-center mb-4 p-4 px-16">
        <p className="text-center text-6xl font-bold mb-2 text-black">Winter Stock</p>
        <p className="text-center text-3xl font-bold mb-2 text-black">Summer Collection</p>
        <button className='px-4 py-2 border bg-black/20'>View More</button>
      </div>
    </div>
    </>
  )
}

export default Home