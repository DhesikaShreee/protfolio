import React from 'react';
import './AboutContent.css'
import { Link } from 'react-router-dom';
import c1 from '../assets/c1.jpg';
import c2 from '../assets/c2.jpg';




const AboutContent = () => {



    return (
        <div className='about'>
            <div className='left'>
                <h1>Who Am I?</h1>
                <p>Im a react font-end Developer.I create responsive secure websites for my clients. </p>
                <Link to="/contact">
                <button className='btn'>Contact</button>
                
                </Link>

            </div>
            <div className='right'>
                <div className='img-container'>
                    <div className='img-stack top'>
                        <img src={c1} className='img' alt="true" />

                    </div>
 
                    <div className='img-stack bottom'>
                        <img src={c2} className='img' alt="true" />

                    </div>

                </div>
                

            </div>
            
        </div>
    );
};
export default AboutContent;