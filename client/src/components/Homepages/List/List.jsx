import React from 'react'
import "./List.scss"
import { Crad } from '../Card/Crad'
import useFetch from '../hooks/useFetch';


export const List = ({subCats, maxPrics, sort, catId }) => {

  const {data, loading, error} = useFetch(
    `/products?populate=*&[filters][categories][id]=${catId}${subCats.map(
      (item) =>`&[filters][sub_categories][id][$eq]=${item}`
    )}&[filters][price][$lte]=${maxPrics}&sort=price:${sort}`
  );
 
    return (
      <div className="list">
        {loading
        ? "loding"
        : data?.map((item) =><Crad item={item} key={item.id}/>)}
        </div>
      );
};
