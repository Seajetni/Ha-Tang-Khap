import React, { useState } from 'react'
import "./Product.scss"
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import FavoriteIcon from '@mui/icons-material/Favorite';
import BalanceOutlinedIcon from '@mui/icons-material/BalanceOutlined';
import useFetch from '../../components/Homepages/hooks/useFetch';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/cartReducer';


export const Product = () => {
  const id = useParams() .id;
  const [selectedImg,setSelectedImg] = useState("img");
  const [quantily,setQuantily] = useState(1);

  const dispatch = useDispatch()
  const {data, loading, error} = useFetch(
    `/products/${id}?populate=*`);
    
    return (
      <div className='product'>
        {loading ? (
          "loading"
        ) : (
          <>
            <div className="left">
              <div className="imgs">
                <br />
                <img
                  src={"http://localhost:1337" + data?.attributes?.img?.data?.attributes.url}
                  alt=""
                  onClick={(e) => setSelectedImg("img")}
                />
                <img
                  src={"http://localhost:1337" + data?.attributes?.img2?.data?.attributes.url}
                  alt=""
                  onClick={(e) => setSelectedImg("img2")}
                />
              </div>
              <div className="mainImg">
                <br />
                <img
                  src={"http://localhost:1337" + data?.attributes[selectedImg]?.data?.attributes?.url}
                  alt=""
                />
              </div>
            </div>
            <div className="right">
              <br />
              <h1>{data?.attributes?.title}</h1>
              <span className="price">{data?.attributes?.price} บาท</span>
              <p>{data?.attributes?.desc}</p>
              <div className="quantily">
                <button onClick={() => setQuantily((prev) => (prev > 1 ? prev - 1 : prev))}>-</button>
                {quantily}
                <button onClick={() => setQuantily((prev) => prev + 1)}>+</button>
              </div>
              {data && data.attributes && (
                <button
                  className="add"
                  onClick={() => {
                    console.log("id", data?.id);
                    dispatch(
                      addToCart({
                        id: data?.id,
                        title: data?.attributes?.title,
                        desc: data?.attributes?.desc,
                        price: data?.attributes?.price,
                        img: data?.attributes?.img?.data?.attributes?.url,
                        quantily,
                      })
                    );
                  }}
                >
                  <ShoppingBasketIcon /> ADD TO CART
                </button>
              )}
              <div className="links">
                <div className="item">
                  <FavoriteIcon /> ADD TO LIST
                </div>
                <div className="item">
                  <BalanceOutlinedIcon /> ADD TO COMPARE
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    );
                }    
