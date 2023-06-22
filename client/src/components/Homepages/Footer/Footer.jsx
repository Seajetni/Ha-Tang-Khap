import React from 'react'
import "./Footer.scss"


export const Footer = () => {
  return (
    <div className='Footer'>
      <div className="top">

        <div className="item">
          <h1>Link</h1>
          <span>FAQ</span>
          <span>Pages</span>
          <span>Stores</span>
          <span>Compare</span>
          <span>Cookies</span>
        </div>
        <div className="item">
          <h1>About</h1>
          <span>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Totam, deleniti mollitia nostrum, similique natus exercitationem placeat repellat deserunt expedita voluptates est nobis, aperiam vero quisquam. Vel vero ipsa quidem ipsam!</span>
        </div>
        <div className="item">
          <h1>Contact</h1>
          <span>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Necessitatibus totam quaerat itaque at similique! Natus culpa ullam accusantium molestiae reiciendis, similique ad, soluta sapiente error maxime cumque esse, non fuga?1</span>
        </div>
      </div>
      <div className="bottom">
        <div className="left">
          <span className="logo">หาตังคับ</span>
          <span className="copyright">
            &copy; 2023 หาตังคับ Shop
          </span>
          
        </div>
        <div className="right">
          <img src="/img/payment-options_sm.png" alt="" />
        </div>
      </div>
    </div>
  )
}
