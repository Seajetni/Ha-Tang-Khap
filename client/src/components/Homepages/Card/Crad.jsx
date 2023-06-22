import React from 'react'
import './Crad.scss'
import { Link } from 'react-router-dom';


export const Crad = ({ item }) => {
  return (
    <Link className='link' to={`/product/${item.id}`}>
      <div className='crad'>
        <div className="image">
            {item?.attributes.isNew && <span>ไอ้เชี้ยทำได้ไงอ่ะ</span>}
            <img src={"http://localhost:1337" + item?.attributes?.img?.data?.attributes?.url} alt="" className='mi'/>
            <img src={"http://localhost:1337" + item?.attributes?.img2?.data?.attributes?.url} alt="" className='si'/>
        </div>
        <h2>{item.title}</h2>
        <div className="prices">
            <h3>{item.oldPrice || item?.attributes.price +  20 } บาท</h3>
            <h3>{item?.attributes.price} บาท</h3>
        </div>
      </div>
    </Link>
  )
}
