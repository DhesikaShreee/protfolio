import React from 'react';
import './HeroImg.css';
import IntroImg from "../assets/heroimg.jpg"
import { Link } from 'react-router-dom';

const HeroImg = () => {
    return (
        <div className='hero'>
            <div className='mask'>
                <img className='intro-img' src={IntroImg} alt="IntroImg"/>
            </div>
            <div className='content'>
                <p>Hai, I'm Dhesika</p>
                <h1>React Developer</h1>
            <div>
                <Link to="project" className="btn">Projects</Link>
                <Link to="contact" className="btn btn-light">Contect</Link>

            </div>
            </div>
        </div>
    );
};

export default HeroImg;