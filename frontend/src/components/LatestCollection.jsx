import React, {useContext,useState,useEffect} from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'
import ProductItem from './ProductItem';
const LatestCollection = () => {
    const { products } = useContext(ShopContext);
    const [latestProducts, setLatestProducts] = useState([]);
    useEffect(() => {
        setLatestProducts(products.slice(0,4));
    }, [products]);
  return (
    <div className='my-4'>
      <div className='text-center py-8 text-3xl'> 
        <Title text1={'LATEST '} text2={'COLLECTIONS'}/>
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600 '>Discover our latest collection, where every piece tells a story of sustainability and innovation, allowing you to express your style while caring for the Earth.</p>
      </div>
      {/*rendering products */}
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-col-3 lg:grid-col-3 gap-4 gap-y-6 '>
         {
          latestProducts.map((item,index)=>(
            <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price}/>
          ))
         }
      </div>
     </div> 
  )
}

export default LatestCollection
