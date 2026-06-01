import React, { useRef } from 'react'
import './Testimonials.css'
import user1 from '../../assets/user1.png'
import user2 from '../../assets/user2.png'
import user3 from '../../assets/user3.jpg'
import user4 from '../../assets/user4.jpg'

import nextbtn from '../../assets/next-btn.png'
import backbtn from '../../assets/back-btn.png'

const Testimonials = () => {

  const slider = useRef();
  let tx = 0;

      const slideForward = () => {
        if (tx > -50) {
          tx -= 25;
          slider.current.style.transform = `translateX(${tx}%)`;
        }
      }


      const slideBackward = () => {
        if (tx < 0) {
          tx += 25;
          slider.current.style.transform = `translateX(${tx}%)`;
        }
        
      }

  return (
    <div className='testimonials'>
        <img src={nextbtn} alt='Next' className='next-btn' onClick={slideForward} />
        <img src={backbtn} alt='Back' className='back-btn' onClick={slideBackward} />
        
        <div className="slider">
          <ul ref={slider}>
            <li>
              <div className="slide">
                <div className="user-info">
                  <img src={user1} alt='' />
                  <div>
                    <h3>Abdullahi Gideon Ngbede</h3>
                    <span>Web Developer</span>
                  </div>
                </div>
                <p>
                  "Enrolling at Ahmadu Bello University was an excellent decision.
                   The supportive community, cutting-edge facilities, and 
                   unwavering commitment to academic excellence have thoroughly
                    exceeded my expectations.
                </p>
              </div>
            </li>

             <li>
              <div className="slide">
                <div className="user-info">
                  <img src={user2} alt='' />
                  <div>
                    <h3>Bonaventure Nzekah</h3>
                    <span>App Developer</span>
                  </div>
                </div>
                <p>
                  "Enrolling at Ahmadu Bello University was an excellent decision.
                   The supportive community, cutting-edge facilities, and 
                   unwavering commitment to academic excellence have thoroughly
                    exceeded my expectations.
                </p>
              </div>
            </li>

             <li>
              <div className="slide">
                <div className="user-info">
                  <img src={user3} alt='' />
                  <div>
                    <h3>Vincent Dominic</h3>
                    <span>Full Stack</span>
                  </div>
                </div>
                <p>
                  "Enrolling at Ahmadu Bello University was an excellent decision.
                   The supportive community, cutting-edge facilities, and 
                   unwavering commitment to academic excellence have thoroughly
                    exceeded my expectations.
                </p>
              </div>
            </li>

             <li>
              <div className="slide">
                <div className="user-info">
                  <img src={user4} alt='' />
                  <div>
                    <h3>Autine Dominic</h3>
                    <span>Front End Developer</span>
                  </div>
                </div>
                <p>
                  "Enrolling at Ahmadu Bello University was an excellent decision.
                   The supportive community, cutting-edge facilities, and 
                   unwavering commitment to academic excellence have thoroughly
                    exceeded my expectations.
                </p>
              </div>
            </li>


          </ul>
        </div>
    </div>
  )
}

export default Testimonials
