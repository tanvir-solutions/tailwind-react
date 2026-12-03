import React from 'react';
import Prisingfeature from '../feature/prisingfeature';


const Prisingcard = ({prising}) => {
    const {name,price,description,features} =prising;
    return (
        <div className='flex flex-col border bg-white text-black rounded-2xl p-3'>
            {/* card header */}
            <div>
                <h1 className='text-7xl'>{name}</h1>
                <p className='text-xl'>  Price :{price}$/month</p>
            </div>
            {/* card Body */}
            <div className='bg-gray-200 p-2 rounded-2xl mt-3 mb-2 flex-1'>
                <p>{description}</p>{
                    features.map((feature,index) => <Prisingfeature key={index} feature={feature}></Prisingfeature>)
                }
            </div>
            <button className="btn btn-full ">Subscribe</button>
        </div>
    );
};

export default Prisingcard;