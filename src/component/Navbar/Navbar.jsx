import React, { useEffect, useState } from 'react';
import './Navbar.css';
import logo from '../../assets/logo.png';
import menu from '../../assets/menu.png';
import { Link } from 'react-scroll';

const Navbar = () => {

const [sticky, setSticky] = React.useState(false);

useEffect(() => {
  window.addEventListener('scroll', () => {
    window.scrollY > 50 ? setSticky(true) : setSticky(false);
  });
}, []);

const [mobileMenu, setMobileMenu] = useState(false);
const toggleMenu = () => {
  mobileMenu ? setMobileMenu(false) : setMobileMenu(true);
};

  return (
    <nav className={`container ${sticky ? 'dark-nav' : ''} `}>
     <img src={logo} alt="Logo" className="logo" />
        <ul className={mobileMenu ? 'mobile-menu' : ''}>
          
            <li><Link to='Hero' smooth={true} offset={0} duration={500}>Home</Link></li>
            <li><Link to='programms' smooth={true} offset={-300} duration={500}>Program</Link></li>
            <li><Link to='about' smooth={true} offset={-150} duration={500}>About us</Link></li>
            <li><Link to='campus' smooth={true} offset={-300} duration={500}>Campus</Link></li>
            <li><Link to='testimonials' smooth={true} offset={-300} duration={500}>Testimonials</Link></li>
            <li><Link to='contact' smooth={true} offset={-300} duration={500} className='btn'>Contact us</Link></li>
        </ul>
        <img src={menu} alt="" className="menu-icon" onClick={toggleMenu}/>
    </nav>
  );
};

export default Navbar;