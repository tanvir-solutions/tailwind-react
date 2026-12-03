import { CircleCheckBig } from 'lucide-react';
import React from 'react';

const Prisingfeature = ({feature}) => {
    return (
       <p className='flex gap-2 p-px'><CircleCheckBig></CircleCheckBig>{feature}</p>
    );
};

export default Prisingfeature;