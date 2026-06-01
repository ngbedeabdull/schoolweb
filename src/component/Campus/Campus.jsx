import React from 'react'
import './Campus.css'
import gallery1 from '../../assets/gallery1.jpeg'
import gallery2 from '../../assets/gallery2.jpeg'
import gallery3 from '../../assets/gallery3.jpeg'
import gallery4 from '../../assets/gallery4.jpg'
import backarrow from '../../assets/backarrow.png'


const Campus = () => {
  return (
    <div className='campus'>
        <div className="gallery">
            <img src={gallery1} alt="Gallery 1" />
            <img src={gallery2} alt="Gallery 2" />
            <img src={gallery3} alt="Gallery 3" />
            <img src={gallery4} alt="Gallery 4" />
        </div>
      <button className="btn dark-btn">View More <img src={backarrow} alt='' /></button>
    </div>
  )
}

export default Campus
