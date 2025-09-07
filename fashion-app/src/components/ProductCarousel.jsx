import React from 'react';
import Slider from 'react-slick';
import './ProductCarousel.css';
import { Link } from 'react-router-dom';
import black_pd from './Assets/black_pd.jfif';
import saree from './Assets/saree.jfif';
import red_gown from './Assets/red_gown.jfif';

const bestSellers = [
  {
    id: 1,
    name: "Elegant Red Gown",
    image: red_gown,
    link: "/product/1",
  },
  {
    id: 2,
    name: "Traditional Saree",
    image: saree,
    link: "/product/2",
  },
  {
    id: 3,
    name: "Party Dress",
    image: black_pd,
    link: "/product/3",
  },
];

const ProductCarousel = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed:800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    pauseOnHover: true,
    arrows: false,
  };
  

  return (
    <div className="carousel-container">
      <Slider {...settings}>
        {bestSellers.map((item) => (
          <div key={item.id} className="carousel-slide">
            <Link to={item.link}>
              <img src={item.image} alt={item.name} />
              <div className="carousel-caption">{item.name}</div>
            </Link>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ProductCarousel;
