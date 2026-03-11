//basic Button with props for text and onClick handler

import react from 'react';

const Button = ({ text, onClick }) => {
    return (
        <button onClick={onClick} className='btn'>{text}</button>

    )
}
export default Button;
