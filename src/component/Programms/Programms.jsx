import React from 'react'
import './Programms.css'
import gideon from '../../assets/gideon.png'
import bona from '../../assets/bona.png'
import vin from '../../assets/vin.png'
import icon from '../../assets/icon.png'
const Programms = () => {
  return (
    <div className='programms'>
        <div className="programm">
            <img src={gideon} alt='' />
            <div className="caption">
                <img src={icon} alt='' />
                <p>Graduation Degree</p>
            </div>
        </div>
        <div className="programm">
            <img src={bona} alt='' />
            <div className="caption">
                <img src={icon} alt='' />
                <p>Master's Degree</p>
            </div>
        </div>
        <div className="programm">
            <img src={vin} alt='' />
            <div className="caption">
                <img src={icon} alt='' />
                <p>Graduation Degree</p>
            </div>
        </div>
    </div>
  )
}

export default Programms
