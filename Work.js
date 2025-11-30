import React from 'react';
import './workCard.css';
import WorkCard from './WorkCard';
import WorCardData from "./WorkCardData";


const Work = () => {
    return (
        <div className='work-container'>
            <h1 className='project-heading'>Projects</h1>
            <div className='project-container'>
               {WorCardData.map((val, ind) => {
                return(
                    <WorkCard
                    key={ind}
                    imgsrc={val.imgsrc}
                    title={val.title}
                    text={val.text}
                    view={val.view}
                    />

                )

               })} 
                  

        </div>
            
      </div>
    );
};

export default Work;