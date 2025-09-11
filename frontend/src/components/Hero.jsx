import React from 'react';
import { assets } from '../assets/assets';  

const Hero = () => {  
  return (  
    <div className='flex flex-col sm:flex-row border py-0 border-gray-300 rounded-lg bg-[#D7D3BF]'>  
      {/* Hero left side */}
      <div className='w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0]'>  
        <div className='text-[#414141]'>  
          <div className='flex items-center gap-2'>  
            <p className='w-8 md-11 h-[2px] bg-[#414141]'></p>  
            <p className='font-medium text-sm md:text-base'>SHOP NOW</p>  
          </div>  
          <h1  
            className='prata-regular text-5xl sm:py-3 lg:text-8xl leading relaxed'  
          >  
            HAVYA  
          </h1>  
          <div className='flex items-center gap-2 mr-8 ml-8'>  
            <p className='font-semibold text-sm md:text-base'>  
              APPARELS BY NATURE  
            </p>  
            <p className='w-8 md-11 h-[1px] bg-[#414141]'></p>  
          </div>  
        </div>  
      </div>  
      {/* Hero right side */}  
      <img className='w-full sm:w-1/2' src={assets.hero_img} alt='HAVYA' />  
    </div>  
  );  
};  

export default Hero;  
