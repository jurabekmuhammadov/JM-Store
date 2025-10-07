import { FaArrowRight, FaX } from 'react-icons/fa6'
import { Link } from 'react-router-dom'

import './header.scss';
import { useState } from 'react';

const Header = () => {
  const [isBlackFridayOpen, setIsBlackFridayOpen] = useState(true)
  return (
    <header>
      <div className={`black-friday ${isBlackFridayOpen ? '' : 'black-friday-closed'}`}>
        <div className='black-friday-content'>
          <div className="container">
            <Link to="/" className='logo'>
              <img src="/icons/black-friday.png" alt="" />
            </Link>
            <div className='content'>
              <span className='up-to'>Up to</span>
              <span className='perc'>59%</span>
              <span className='off'>OFF</span>
            </div>
            <Link to="/shop" className='shop-now-btn'>
              shop now
              <FaArrowRight className='arrow-right' />
            </Link>
          </div>

          <button className='close-btn' onClick={() => setIsBlackFridayOpen(!isBlackFridayOpen)}>
            <FaX className='x-arrow'/>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header