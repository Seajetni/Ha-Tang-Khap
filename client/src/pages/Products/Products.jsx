import React, { useState } from 'react';
import "./Products.scss";
import { useParams } from 'react-router-dom';
import { List } from '../../components/Homepages/List/List';
import useFetch from '../../components/Homepages/hooks/useFetch';


export const Products = () => {

  const catId  = parseInt(useParams().id);
  const [maxPrics, setMaxPrics] = useState(1000000);
  const [sort, setSort] = useState('asc');
  const[selectedSubCats, setSelectedSubCats] = useState([])

  const {data, loading, error} = useFetch(`/sub-categories?[filters][categories][id][$eq]=${catId}`)

  const handleChange = (e) => {
    const value = e.target.value;
    const isChecked = e.target.checked;
  
    setSelectedSubCats(isChecked ? [...selectedSubCats, value] : selectedSubCats.filter(item => item !== value));
  };
  
  console.log(selectedSubCats)
  return (
    <div className='products'>
      <div className="left">
        <div className="filterItem">
          <h2>Product Categories</h2>
          {data?.map ((item) => (
          <div className="inputItem" key={item.id}>
            <input type="checkbox" id={item.id} value={item.id} onChange={handleChange}/>
            <label htmlFor={item.id}>{item.attributes.title}</label>
          </div>
          ))}
        </div>
        <div className="filterItem">
          <h2>Filter by price</h2>
          <div className="inputItem">
            <span>0</span>
            <input type="range" min={0} max={1000000} onChange={(e)=>setMaxPrics(e.target.value)} />
            <span>{maxPrics}</span>
          </div>
        </div>
        <div className="filterItem">
          <h2>Sort by</h2>
          <div className="inputItem">
            <input type="radio" id='asc' value='asc' name='price' onChange={e=>setSort("asc")}/>
            <label htmlFor="asc">min</label>
          </div>
          <div className="inputItem">
            <input type="radio" id='desc' value='desc' name='price' onChange={e=>setSort("desc")}/>
            <label htmlFor="desc">max</label>
          </div>
        </div>
      </div>

      <div className="right">
        <img
          className='catImg'
          src="https://images.unsplash.com/photo-1517213849290-bbbfffdc6da3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=880&q=80"
          alt=""
        />
        <List catId={catId} maxPrics={maxPrics} sort={sort} subCats={selectedSubCats}/>
      </div>

    </div>
  );
};
