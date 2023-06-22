import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Crad } from '../Card/Crad';
import './FeaturedProducts.scss';
import { useFetcher } from 'react-router-dom';
import { makeRequest } from '../../../makeRequest';
import useFetch from '../hooks/useFetch';


export const FeaturedProducts = ({ type }) => {


  const {data, loading, error} = useFetch(`/products?populate=*&[filters][type][$eq]=${type}`)
  return (
    <div className='featuredProducts'>
      <div className="top">
        <h1>{type} products</h1>
        <p>sea Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident quod vel cum, autem accusamus pariatur neque voluptas, consequuntur laudantium mollitia iste inventore temporibus ab! Quos vero ipsa et eveniet rem.</p>
      </div>
      <div className="bottom">
        {error 
        ? "somting went wrong!" 
        :loading 
        ? "loading"
        : data?.map(item => (
          <Crad item={item} key={item.id} />
        ))}
      </div>
    </div>
  );
};
