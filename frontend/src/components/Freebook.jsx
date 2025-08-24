import React from 'react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import list from "../../public/list.json";
import Cards from '../components/Cards';

function Freebook() {
  const filterData = list.filter((data) => data.price === "Free");

  const settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  };

  return (
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
      <div className="mt-10 mb-6">
        <h1 className="font-semibold text-2xl pb-2"> <span className="text-pink-500">Free </span>Offered Books</h1>
        <p className="text-black-600 text-gray-700 dark:text-gray-300">
          Discover a handpicked collection of popular books from various genres—completely free to explore.
          <br />
          From fantasy and fiction to non-fiction and thrillers, enjoy stories that spark curiosity and imagination.
        </p>
      </div>

      <Slider {...settings}>
        {filterData.map((item) => (              //map and recieve this prop(item) in cards.jsx
          <div key={item.id} className="px-3">
            <Cards item={item} />
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default Freebook;
