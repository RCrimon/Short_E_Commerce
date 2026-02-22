import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


import React from "react";
import Slider from "react-slick";

export default function SimpleSlider() {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  return (

     <Slider className="h-56 " {...settings}>
      <div className=" h-64">
        <img className=" w-full h-full object-cover" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUT2jLYoIC9Lg65AVA5KhEUdJdWFm0-vznZg&s" alt="" />
      </div>
      <div className=" h-64">
        <img  className=" w-full h-full object-cover"  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlRMcRebglhiT4G0_ofablJ4CNYXbzO_QsFQ&s" alt="" />
      </div>
      <div className=" h-64">
        <img  className=" w-full h-full object-cover"  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGa70BgePn1Rsf41oiG6ac0_TAzpKXj4d9qg&s" alt="" />
      </div>
    </Slider>

  );
}