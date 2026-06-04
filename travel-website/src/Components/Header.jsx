
import { Link, NavLink } from 'react-router-dom';
import { useState } from 'react';
const navigationLinks =[
 { label:'Home',  path: '/'},
 { label:'About',  path: '/about'},
 { label:'Contact',  path: '/contact'},
 { label:'Blog',  path: '/blog'},
];
export default function Header(){
    return(
<>
<div className="top-bar">
    <div className="top-left">
        <span><i className="fa-solid fa-phone"></i> 78075 28705</span>
        <span><i className="fa-regular fa-envelope"></i> dhauladharhikers72@gmail.com</span>
    </div>

    <div className="top-right">
        <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
        <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
        <a href="#"><i className="fa-brands fa-instagram"></i></a>
        <a href="#"><i className="fa-brands fa-pinterest-p"></i></a>

        <a href="#" className="guide-btn">BECOME A LOCAL GUIDE</a>
    </div>
</div>

<header className="header shadow-md">

    <div className="logo">
        {/* <img src="logo.png" alt="Logo"> */}
        <h2>D Hikers</h2>
    </div>


 <ul className="nav-menu">
{ navigationLinks.map((link) => (
    <li key={link.path}> 
        <NavLink to={link.path} >{link.label}</NavLink>
     </li>
      )
    )
      }
     </ul>
    <div className="header-icons">
        <div className="icon-circle">
            <i className="fa-solid fa-magnifying-glass"></i>
        </div>

        <div className="icon-circle">
            <i className="fa-regular fa-user"></i>
        </div>
    </div>

</header>

</>
    );
}