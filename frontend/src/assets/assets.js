import p_img1 from './p_img1.png'
import p_img1_1 from './p_img1_1.png'
import p_img1_2 from './p_img1_2.png'
import p_img2_1 from './p_img2_1.png'
import p_img3 from './p_img3.png'
import p_img4 from './p_img4.png'



import logo from './logo.png'
import hero_img from './hero_img.png'
import hero_img_2 from './hero_img_2.png'
import hero_img_3 from './hero_img_3.png'
import cart_icon from './cart_icon.png'
import bin_icon from './bin_icon.png'
import dropdown_icon from './dropdown_icon.png'
import exchange_icon from './exchange_icon.png'
import profile_icon from './profile_icon.png'
import quality_icon from './quality_icon.png'
import search_icon from './search_icon.png'
import star_dull_icon from './star_dull_icon.png'
import star_icon from './star_icon.png'
import support_img from './support_img.png'
import menu_icon from './menu_icon.png'
import contact_img from './contact_img.png'
import razorpay_logo from './razorpay_logo.png'
import stripe_logo from './stripe_logo.png'
import cross_icon from './cross_icon.png'
import img_about from './img_about.png'


export const assets = {
    logo,
    hero_img,
    hero_img_2,
    hero_img_3,
    cart_icon,
    dropdown_icon,
    exchange_icon,
    profile_icon,
    quality_icon,
    search_icon,
    star_dull_icon,
    star_icon,
    bin_icon,
    support_img,
    menu_icon,
    contact_img,
    razorpay_logo,
    stripe_logo,
    cross_icon,
    img_about
}

export const products = [
    {
        _id: "p1",
        name: "Women marigold flower dyed Cotton Dress",
        description: "A lightweight, Knee length dress with a squre neckline and puffed short sleeves.",
        price: 2999,
        image: [p_img1,p_img1_1,p_img1_2],
        category: "Women",
        subCategory: "Dresses",
        sizes: ["XS","S","M", "L", "XL","XXL"],
        date: 1716634345448,
        bestSeller: true
    },
    {
        _id: "p2",
        name: "Women rose flower dyed Cotton Dress",
        description: "A lightweight, Knee length dress with a square neckline and puffed short sleeves.",
        price: 3500,
        image: [p_img2_1],
        category: "Women",
        subCategory: "Dresses",
        sizes: ["XS","S","M", "L", "XL","XXL"],
        date: 1716621345448,
        bestSeller: false
    },
    {
        _id: "p3",
        name: "Women flower dyed Cotton Dress",
        description: "A lightweight, Knee length dress with a squre neckline and puffed short sleeves.",
        price: 4000,
        image: [p_img3],
        category: "Women",
        subCategory: "Dresses",
        sizes: ["XS","S","M", "L", "XL","XXL"],
        date: 1716234545448,
        bestSeller: true
    },
    {
        _id: "p4",
        name: "Women coffee dyed Cotton Dress",
        description: "A lightweight, co set with pant and crop top",
        price: 3000,
        image: [p_img4],
        category: "Women",
        subCategory: "Co sets",
        sizes: ["XS","S","M", "L", "XL","XXL"],
        date: 1716621345448,
        bestSeller: true
    },
    
]