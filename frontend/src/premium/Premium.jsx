import React, { useEffect, useState } from 'react';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Cards from "../components/Cards"; 
import {Link} from "react-router-dom";

function Premium() {
  const [list, setList] = useState([]);

  useEffect(() => {
    fetch("/list.json")
      .then((res) => res.json())
      .then((data) => setList(data));
  }, []);

  return (
    <>
      <Navbar />
      <div className="min-h-screen">
        <div className='max-w-screen-2xl container mx-auto md:px-20 px-4 '>
          <div className='mt-28 items-center justify-center text-center'>
            <h1 className='text-2xl md:text-4xl text-gray-700 dark:text-gray-300'>
              Welcome to the <span className='text-pink-500'>Premium</span> Collection 📚
            </h1>
            <p className="mt-12 text-gray-700 dark:text-gray-300" >
            Discover a world beyond the ordinary with our premium collection of carefully curated books. From timeless classics and exclusive editions to rare finds and limited releases, this section is made for passionate readers. Dive in and explore the finest our bookstore has to offer.
            </p>
            <Link to="/">
            <button className='mt-6 bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300'>
              Home
            </button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {list.map((item) => (
              <Cards key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Premium;
