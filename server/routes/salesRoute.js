const  express=require('express');
const salesRouter=express.Router();
const auth=require('../middleware/authMiddleware');
const {createSale,getSale,getSales,getSalesSummary,
             getTodaySales,updateSale,deleteSale}=require('../controllers/salesController');

salesRouter.get('/',auth.authentication,auth.roleMiddleware('Boss','Admin'),getSales);

salesRouter.get('/summary',getSalesSummary)

salesRouter.get('/:id',auth.authentication,getSale);

salesRouter.get('/today',auth.authentication,auth.roleMiddleware('Worker'),getTodaySales);

salesRouter.post('/',auth.authentication,createSale);

salesRouter.patch('/:id',auth.authentication,updateSale);

salesRouter.delete('/:id',auth.authentication,auth.roleMiddleware('Admin'),deleteSale);

module.exports=salesRouter;

