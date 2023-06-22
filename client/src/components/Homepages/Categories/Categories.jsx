import React from 'react';
import './Categories.scss';
import { Link } from 'react-router-dom';




export const Categories = () => {
  return (
    <div className='categories'>
      <div className="col">
        <div className="row">
            <img src="https://images.unsplash.com/photo-1615731410721-548b3616e4d4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80" alt="" />
            <button>
                <Link className='link' to="http://localhost:5175/">ไม่รุ 1</Link>
            </button>
        </div>
        <div className="row">
        <img src="https://images.unsplash.com/photo-1601102396652-79e10c02fc87?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1976&q=80" alt="" />
            <button>
                <Link className='link' to="/product/1"> ไม่รุ 2</Link>
            </button>
        </div>
      </div>
      <div className="col">
        <div className="row">
        <img src="https://images.unsplash.com/photo-1600440090763-b942f3c562b6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1399&q=80" alt="" />
            <button>
                <Link className='link' to="/product/1">ไม่รุ 3</Link>
            </button>
        </div>
      </div>
      <div className="col col-l">
        <div className="row">
        <img src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2043&q=80" alt="" />
            <button>
                <Link className='link' to="/product/1">ไม่รุ 4</Link>
            </button>
        </div>
        <div className="col">
          <div className="row">
          <img src="https://images.unsplash.com/photo-1605521341318-686f9b32d1d0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" alt="" />
            <button>
                <Link className='link' to="/product/1">ไม่รุ 5</Link>
            </button>
          </div>
        </div>
        <div className="row">
        <img src="https://images.unsplash.com/photo-1523859597145-32eff6e463ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" alt="" />
            <button>
                <Link className='link' to="/product/1">ไม่รุ 6</Link>
            </button>
        </div>
      </div>
    </div>
  );
};
