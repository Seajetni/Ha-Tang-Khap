import React, { useState, useEffect } from 'react';
import './Slider.scss';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import useFetch from '../hooks/useFetch';
import { useParams } from 'react-router-dom';

export const Slider = () => {
  const [currentSlide, setCurrentSlide] = useState({});
  const [id, setId] = useState(1); // Set initial id to 1

  const { data, loading, error } = useFetch(`/sliders/${id}?populate=*`);

  const prevSlider = (e) => {
    e.preventDefault();
    setId((id) => (id === 1 ? 3 : id - 1)); 
    setCurrentSlide((currentSlide) => (currentSlide === 0 ? 2 : currentSlide - 1));
  };
  
  const nextSlider = (e) => {
    e.preventDefault();
    setId((id) => (id === 3 ? 1 : id + 1)); 
    setCurrentSlide((currentSlide) => (currentSlide === 2 ? 0 : currentSlide + 1));
  };



  if (error) {
    return <div>Error: {error.message}</div>;
  }

  const imageUrls = data?.attributes?.slider?.data.map((item) => item.attributes.url);

  return (
    <div className="slider ">
      <div className="container" >
        {imageUrls && imageUrls.map((imageUrl, index) => <img key={index} src={`http://localhost:1337${imageUrl}`} alt="" />)}
      </div>
      <div className="icons">
        <div className="icon" onClick={prevSlider}>
          <ArrowBackIosIcon />
        </div>
        <div className="icon" onClick={nextSlider}>
          <ArrowForwardIosIcon />
        </div>
      </div>
    </div>
  );
};
