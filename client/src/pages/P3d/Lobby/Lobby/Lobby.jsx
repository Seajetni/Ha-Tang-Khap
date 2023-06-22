import React from 'react'
import { Link } from 'react-router-dom';
import './lobby.scss'
import Lobby3d from '../../../../components/3d/Lobby3D/Lobby3d';


const Lobby = () => {
  return (
    <div>
    <div className='show'>
        <Lobby3d/>
    </div>
    <div className='button-container'>
        
    <Link className="link" to="/3d/Home/1">
    <div ontouchstart="">
  <div class="button">
    <a href="">Hoodie</a>
  </div>
</div>
    </Link>
    <div ontouchstart="">
  <div class="button">
    <a href="/3d/Home/2">Shirt 3D AI Data</a>
  </div>
</div>
<div ontouchstart="">
  <div class="button">
    <a href="">Trousers</a>
  </div>
</div>
<div ontouchstart="">
  <div class="button">
    <a href="">Hat</a>
  </div>
</div>
    </div>
    </div>
    
  )
}

export default Lobby