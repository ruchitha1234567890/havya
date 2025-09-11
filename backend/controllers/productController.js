import {v2 as cloudinary} from "cloudinary"
import productModel from "../models/productModel.js"
//function for adding products


const addProduct = async (req, res) => {  
    try {  
        console.log(req.body);
        console.log(req.files);  
        console.log("bestSeller received:", req.body.bestSeller);
        const { name, description, price, category, subCategory, sizes, bestSeller } = req.body;  
        
        const parsedBestSeller = bestSeller === 'true';

        if (!req.files) {  
            return res.status(400).json({ success: false, message: "No files uploaded" });  
        }  
        
        const image1 = req.files.image1 && req.files.image1[0];  
        const image2 = req.files.image2 && req.files.image2[0];  
        const image3 = req.files.image3 && req.files.image3[0];  
        const image4 = req.files.image4 && req.files.image4[0];  

        const images = [image1, image2, image3, image4].filter(item => item !== undefined);  

        let imagesUrl = await Promise.all(  
            images.map(async item => {  
                let result = await cloudinary.uploader.upload(item.path, { resource_type: 'image' });  
                return result.secure_url;  
            })  
        );  

        const productData = {  
            name,  
            description,  
            price: Number(price),  
            category,  
            subCategory,  
            sizes: JSON.parse(sizes),  
            bestSeller: parsedBestSeller,
            image: imagesUrl,  
            date: Date.now()  
        };  

        const product = new productModel(productData);  
        await product.save();  

        res.json({ success: true, message: "Product Added" });  
    } catch (error) {  
        console.error(error);  
        res.json({ success: false, message: error.message });  
    }  
};  

//function for list products
const listProducts=async(req,res)=>{
    try {
        const products =await productModel.find({});
        res.json({success:true,products})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
    }
}

//function for removing products
const removeProduct = async (req, res) => {  
    try {  
        const { id } = req.body;  
        if (!id) {  
            return res.status(400).json({ success: false, message: "Product ID is required" });  
        }  
        const removedProduct = await productModel.findByIdAndDelete(id);  
        if(!removedProduct) {  
            return res.status(404).json({ success: false, message: "Product not found" });  
        }  
        res.json({ success: true, message: "Product removed" });  
    } catch (error) {  
        console.error(error);  
        res.status(500).json({ success: false, message:error.message });  
    }  
};  
//function for single products info
const singleProduct = async (req, res) => {  
    try {  
        const { productId } = req.body;  
        if (!productId) {  
            return res.status(400).json({ success: false, message: "Product ID is required" });  
        }  
        
        const product = await productModel.findById(productId);  
        if (!product) {  
            return res.status(404).json({ success: false, message: "Product not found" });  
        }  
        
        res.json({ success: true, product });  
    } catch (error) {  
        console.error(error);  
        res.status(500).json({ success: false, message: error.message });  
    }  
}  

export {addProduct,listProducts,removeProduct,singleProduct}