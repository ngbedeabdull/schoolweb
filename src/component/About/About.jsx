import React from 'react'
import './About.css'
import about from '../../assets/about.png'
import grad from '../../assets/grad.png'

// FIXED: Added { setPlayState } inside the parenthesis below
const About = ({ setPlayState }) => {
    return (
        <div className='about'>
            <div className="about-left">
                <img src={about} alt="" className='about-img' />
                {/* FIXED: The click function can now find and run setPlayState */}
                <img src={grad} alt="" className='grad' onClick={() => setPlayState(true)} />
            </div>
            <div className="about-right">
                <h3>ABOUT UNIVERSITY</h3>
                <h2>Building Next-Generation Leaders Now</h2>

                <p>Transform your passion into a career with our university’s
                    comprehensive education degrees. We combine advanced curriculum
                    design with practical training to prepare you for success in today’s
                    evolving educational landscape.
                </p>

                <p>
                    Driven by innovative teaching, practical experience,
                    and dedicated mentorship, our degrees empower future
                    educators to drive meaningful change across classrooms
                    and communities.
                </p>

                <p>Whether you want to teach, manage, counsel,
                    or lead, our diverse academic paths provide
                    the exact foundation you need to reach your
                    career milestones and shape the future of learning.
                </p>
            </div>

        </div>
    )
}

export default About
