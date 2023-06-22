import React, { useState } from 'react'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import SearchIcon from '@mui/icons-material/Search';
import Person4Icon from '@mui/icons-material/Person4';
import StarIcon from '@mui/icons-material/Star';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';

import { Link } from 'react-router-dom';
import "./Navber.scss"
import { Cart } from '../../Homepages/Cart/Cart';

import { useSelector } from 'react-redux';

export const Navber = () => {

  const [open,setOpen] = useState(false)
  const products = useSelector(state => state.cart.products);

  return (
    <div className='navber'>
        <div className="wrapper">
        <div className="left">
            <div className="item">

            </div>
            <div className="item">
              <span>THB</span>
              <ArrowDropDownIcon />
            </div>
            <div className="item">
              <Link className="link" to="/Products/1">Category</Link>
            </div>
            <div className="item">
              <Link className="link" to="/3d/Home">Models 3D</Link>
            </div>
        </div>
        <div className="center">
              <Link className="link" to="/">Ha Tang Khap</Link>
        </div>
        <div className="rigth">
        <div className="item">
              <Link className="link" to="/">Homepages</Link>
        </div>
        <div className="item">
              <Link className="link" to="/about">About</Link>
        </div>
        <div className="item">
              <Link className="link" to="/">Contect</Link>
        </div>
        <div className="item">
              <Link className="link" to="/">Stores</Link>
        </div>
        <div className="icons">
              <SearchIcon/>
              <Person4Icon/>
              <StarIcon/>
        <div className="cartIcon" onClick={()=>setOpen(!open)}>
          <AddShoppingCartIcon/>
          <span>{products.length}</span>
        </div>
        </div>
        </div>
        </div>
        {open && <Cart/>}
    </div>
  )
}

export default Navber;