import React from 'react'
import './Hero.css'
import backarrow from '../../assets/backarrow.png'

const Hero = () => {
  return (
    <div className='Hero container'>
      <div className='Hero-text'>
        <h1>We Ensure better education for a better world</h1>
        <p>
          Our cutting-edge curriculum is designed to empower students
          with the skills and knowledge they need to thrive in the modern world.
        </p>
        <button className='btn'>Learn More <img src={backarrow} alt='Learn More' /></button>

      </div>
    </div>
  )
}

export default Hero
