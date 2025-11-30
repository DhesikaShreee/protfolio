import React from 'react';
import './Footer.css';
import { FaHome, FaPhone,FaMailBulk, FaFacebook, FaTwitter, FaLinkedin } from 'react-icons/fa';


const Footer = () => {
    return (
        <div className='footer'>
            <div className='footer-container'>
                <div className='left'>

                    <div className='location'>
                        <FaHome size={20} style={{color:'white', marginRight: "2rem"}}/>
                        <div>
                            <p>234 Housing S</p>
                            <p>Bangladesh.</p>
                            </div>
                    </div>

                    
                    <div className='phone-no'>
                        <h4> <FaPhone size={20} style={{color:'white', marginRight: "2rem"}}/>
                        6374053719 </h4>
                     </div>


                     <div className='email'>
                        <h4> <FaMailBulk size={20} style={{color:'white', marginRight: "2rem"}}/>
                        dhesikamurugan01@gmail.com</h4>
                     </div>


                </div>
                <div className='right'>
                    <h4>About the Company</h4>
                    <p>This is me  Dhesika.I enjoy discussing new projects and design challenges. </p>
                    <div className='social'>
                        <div className='phone-no'>
                             <FaFacebook size={20} style={{color:'white', marginRight: "1rem"}}/>
                             <FaTwitter size={20} style={{color:'white', marginRight: "1rem"}}/>
                             <FaLinkedin size={20} style={{color:'white', marginRight: "1rem"}}/>


                     </div>
                     

                    </div>
                </div>

            </div>
        </div>
    );
};

export default Footer;