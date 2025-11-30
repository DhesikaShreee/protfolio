import React from 'react';
import './Form.css';


const Form = () => {
    return (
        <div className='form'>
            <form>
                <label>Your Name</label>
                <input type='text'></input>

                 <label>Email</label>
                <input type='text'></input>

                 <label>subject</label>
                <input type='text'></input>

                 <label>message</label>
                <textarea rows="6" placeholder="Type Your Message Here"/>
                <button className='btn'>Submit</button>

            </form>
            
        </div>
    );
};

export default Form;