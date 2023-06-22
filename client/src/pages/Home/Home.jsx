import React, { useState, useEffect } from 'react';
import { Slider } from '../../components/Homepages/Slider/Slider';
import "./Home.scss";
import { FeaturedProducts } from '../../components/Homepages/FeaturedProducts/FeaturedProducts';
import { Categories } from '../../components/Homepages/Categories/Categories';
import { Content } from '../../components/Homepages/Content/Content';

export const Home = () => {
  const [showContent, setShowContent] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(false);
    }, 10000);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  const toggleContent = () => {
    setShowContent(!showContent);
  };

  return (
    <div className='homes'>
      {showContent && <Content />}
      <Slider />
      <button  className='btn' onClick={toggleContent}>{showContent ? 'Hide ' : 'Show'}
  <div id="container-stars">
    <div id="stars"></div>
  </div>

  <div id="glow">
    <div className="circle"></div>
    <div className="circle"></div>
  </div>
      </button>
      <FeaturedProducts type="featured" />
      <Categories />
      <FeaturedProducts type="trending" />
    </div>
  );
};

