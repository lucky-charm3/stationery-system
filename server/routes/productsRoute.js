const express=require('express');
const productRouter=express.Router();
const auth=require('../middleware/authMiddleware');

const {createProduct,getProducts
                 ,getProduct,updateProduct,
                 deleteProduct}=require('../controllers/productsController')

productRouter.get('/',auth.authentication,getProducts);

productRouter.get('/:id',auth.authentication,getProduct);

productRouter.post('/',auth.authentication,auth.roleMiddleware('Boss','Admin'),createProduct);

productRouter.patch('/:id',auth.authentication,auth.roleMiddleware('Boss','Admin'),updateProduct);

productRouter.delete('/:id',auth.authentication,auth.roleMiddleware('Admin'),deleteProduct);

module.exports=productRouter;