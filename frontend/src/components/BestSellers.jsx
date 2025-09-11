import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

const BestSellers = () => {
    const { products } = useContext(ShopContext);
    const [bestSeller, setBestSeller] = useState([]);

    useEffect(() => {
        const bestProducts = products.filter((item) => item.bestSeller);
        setBestSeller(bestProducts.slice(0, 6));  // Display the first 4 best sellers
    }, [products]);

    return (
        <div className='my-4'>
            <div className='text-center text-3xl py-8'>
                <Title text1={'BEST '} text2={'SELLERS'} />
                <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>Elevate your wardrobe with our best-selling sustainable pieces—fashion-forward and environmentally friendly</p>
            </div>
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-col-3 lg:grid-col-3 gap-4 gap-y-6'>
                {bestSeller.map((item, index) => (
                    <ProductItem key={index} id={item._id} name={item.name} image={item.image} price={item.price} />
                ))}
            </div>
        </div>
    );
};

export default BestSellers;
