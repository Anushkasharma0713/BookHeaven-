import React from 'react';

function Cards({ item }) {    ///recieved prop
  return (
    <div className='mt-4 my-3 p-3'>
    <div className="card bg-base-100 w-full shadow-md p-2 hover:scale-110 duration-200 dark:bg-slate-900 dark:text-white dark:border">
      <figure>
        <img
          src={item.image}
          alt={item.title}
          className="h-60 w-full object-cover rounded"
        />
      </figure>
      <div className="card-body p-4">
        <h2 className="card-title text-base font-semibold">
          {item.name}
          <div className="badge badge-secondary ml-2 ">Top Rated</div>
        </h2>
        <p className="text-sm">{item.title}</p>
        <div className="card-actions justify-between mt-4 text-sm">
          <button className="badge badge-secondary ml-2 ">
            {item.price}
          </button>
          <button className="btn btn-outline btn-sm hover:bg-green-500 hover:text-white transition duration-200">
            Buy Now
          </button>
        </div>
      </div>
    </div>
    </div>
  );
}

export default Cards;
