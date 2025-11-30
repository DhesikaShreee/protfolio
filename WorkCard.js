import React from 'react';
import './workCard.css';
import p1  from '../assets/p1.jpeg';
import { NavLink } from 'react-router-dom';


const WorkCard = (props) => {
    return (
        <div className='work-container'>
            <h1 className='project-heading'>Projects</h1>
            <div className='project-container'>
                <div className='project-card'>
                   <img className='p1.jpeg' src={props.imgsrc} alt=" project1 img" />
                   <h2 className='project-title'>{props.title}</h2>
                  <div className='pro-details'>
                    <p>{props.text}</p>
                       <div className="pro-btns">
                          <NavLink to={props.view} className="btn">view</NavLink>
                          <NavLink to='url.com' className="btn">Source</NavLink>
                       </div>
                 </div>
             </div>

        </div>
            
 </div>
    );
};

export default WorkCard;