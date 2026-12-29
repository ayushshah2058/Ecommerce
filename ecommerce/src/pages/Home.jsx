import React from "react";
import Navbar from "../components/Navbar";
import {products} from "../data/products.js";

const Home = () => {
  return (
    <>
      <Navbar />
      {/* Hero section */}
      <div className=" hero-banner relative max-w-full  overflow-hidden ">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFYDEpWDGdJ8VoPp64sOGglSSt_35F7JOb4GcMpCnzMA&s=10"
          className="block h-auto w-full object-cover"
        />
        <div className="absolute inset-0 flex flex-col items-start justify-center mb-4 p-4 px-16">
          <p className="text-center text-6xl font-bold mb-2 text-black">
            Winter Stock
          </p>
          <p className="text-center text-3xl font-bold mb-2 text-black">
            Summer Collection
          </p>
          <button className="px-4 py-2 border bg-black/20">View More</button>
        </div>
      </div>
      {/* Shop by category */}
      <div className="m-12 max-w-6xl mx-auto ">
        <div>
          <h1 className="mb-2 text-2xl font-bold px-2">Shop by Category</h1>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-5 ">
            {products.slice(0,10).map((data) => (
              <div key={data.id} className="  p-2"><a href="">

                <img src={data.image} alt="" className=" size-50 object-cover"/>
                <p className="text-lg my-1  font-bold ">{data.type}</p>
              </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
