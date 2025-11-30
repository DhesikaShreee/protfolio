import React from 'react';
import './PricingCard.css';
import { Link } from 'react-router-dom';

const PricingCard = () => {
    return (
        <div className='pricing'>
            <div className='card-container'>

                <div className='card'>
                    <h3>- BASIC -</h3>
                    <span className='bar'></span>
                    <p className='btc'>$ 100</p>
                    <p>- 3 Day -</p>
                    <p>- 3 pages -</p>
                    <p>- Featured -</p>
                    <p>- Responsive Design -</p>
                    <Link to="/contact" className='btn'>
                    PURCHASE NOW
                    </Link>
                </div>

                 <div className='card'>
                    <h3>- PRIEMIUM -</h3>
                    <span className='bar'></span>
                    <p className='btc'>$ 500</p>
                    <p>- 3 Day -</p>
                    <p>- 5 pages -</p>
                    <p>- Featured -</p>
                    <p>- Responsive Design -</p>
                    <Link to="/contact" className='btn'>
                    PURCHASE NOW
                    </Link>
                </div>


                 <div className='card'>
                    <h3>- BUSINESS -</h3>
                    <span className='bar'></span>
                    <p className='btc'>$ 600</p>
                    <p>- 5 Day -</p>
                    <p>- 8 pages -</p>
                    <p>- Featured -</p>
                    <p>- Responsive Design -</p>
                    <Link to="/contact" className='btn'>
                    PURCHASE NOW
                    </Link>
                </div>

            </div>
            
        </div>
    );
};

export default PricingCard;