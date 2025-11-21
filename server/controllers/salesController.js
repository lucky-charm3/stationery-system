const Sale=require('../models/saleModel');
const Product=require('../models/productModel');

const createSale=async (req,res)=>{
    try{
        const items=req.body.items;
        let totalPrice=0;
        let totalProfit=0;

        for(i of items)
        {
        const product=await Product.findById(i.id);
        if(product.stock<i.quantity)
        {
            return res.status(400).json({message:`The product ${product.name} is out of stock!`})
        }

        product.stock-=i.quantity;
        await product.save();
        console.log('Stock for a product updated')

        totalPrice+=i.priceSold*i.quantity;
        }
        const sale=await Sale.create({
            items,
            totalPrice,
        })
        res.status(201).json({message:'Sale created succesfully',sale:sale})
    }
    catch(error)
    {
        console.error('Create sale error ',error.message);
    res.status(500).json({message:`Internal server error`})
    }
}

const getSales = async (req, res) => {
  try {
    const { page = 1, search = "", limit = 10 } = req.query;

    const skip = (page - 1) * limit;

    const sales = await Sale.aggregate([
      {
        $lookup: {
          from: "products",
          localField: "items.id",
          foreignField: "_id",
          as: "products"
        }
      },
      {
        $match: search
          ? { "products.name": { $regex: search, $options: "i" } }
          : {}
      },
      { $skip: skip },
      { $limit: Number(limit) }
    ]);

    res.status(200).json({ message: "Sales fetched successfully", sales: sales ,totalPages:Math.ceil(sales.length/limit)});
  } catch (error) {
    console.error("Get sales error ", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};



const getSalesSummary = async (req, res) => {
    try {
        const today = new Date();
        const startOfDay = new Date(today.setHours(0, 0, 0, 0));

        const dayOfWeek = today.getDay(); 
        const startOfWeek = new Date(startOfDay);
        startOfWeek.setDate(today.getDate() - dayOfWeek); 
        const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

        const stats = await Sale.aggregate([
            { 
                $match: { 
                    createdAt: { $gte: startOfMonth } 
                } 
            },
            { 
                $group: {
                    _id: null,
                    monthlyRevenue: { $sum: "$totalPrice" },
                    monthlyProfit: { $sum: "$profit" },

                    weeklyRevenue: { $sum: { 
                        $cond: [ { $gte: ["$createdAt", startOfWeek] }, "$totalPrice", 0 ]
                    } },
                    weeklyProfit: { $sum: { 
                        $cond: [ { $gte: ["$createdAt", startOfWeek] }, "$profit", 0 ]
                    } },

                    todayRevenue: { $sum: { 
                        $cond: [ { $gte: ["$createdAt", startOfDay] }, "$totalPrice", 0 ]
                    } },
                    todayProfit: { $sum: { 
                        $cond: [ { $gte: ["$createdAt", startOfDay] }, "$profit", 0 ]
                    } },
                }
            }
        ]);

        const result = stats[0] || {};
        
        res.status(200).json({
            message: 'Sales summary fetched successfully',
            data: {
                today: { 
                    revenue: result.todayRevenue || 0, 
                    profit: result.todayProfit || 0 
                },
                week: { 
                    revenue: result.weeklyRevenue || 0, 
                    profit: result.weeklyProfit || 0 
                },
                month: { 
                    revenue: result.monthlyRevenue || 0, 
                    profit: result.monthlyProfit || 0 
                },
            }
        });

    } catch (error) {
        console.error('Get sales summary error:', error.message);
        res.status(500).json({ message: 'Internal server error while fetching statistics' });
    }
};

const getTodaySales=async (req,res)=>{
    try{
      const start=new Date();
      start.setHours(0,0,0,0);

      const end=new Date();
      end.setHours(23,59,59,999);

      const salesForToday=await Sales.find({createdAt:{$gte:start,$lte:end}});

      if(salesForToday.length===0)
      {
        res.status(404).json({message:'No sales found for today'})
      }
      res.status(200).json({message:'Sales fetched succesfully',sales:salesForToday})
    }
    catch(error)
    {
        console.error('Fetch today sales error ',error.message);
        res.status(500).json({message:'Internal server error'})
    }
}

const getSale=async (req,res)=>{
    try{
        const {id}=req.params;
        const sale=await Sale.findById(id).populate({path: 'items.id',select: 'name'});
        if(!sale)
        {
          return res.status(404).json({message:'Sale not found'})
        }
        res.status(200).json({message:'Sale fetched succesfully',sale:sale})
    }
    catch(error)
    {
        console.error('Get sale error ',error.message);
        res.status(500).json({message:`Internal server error`})
    }
}

const updateSale=async (req,res)=>{
    try{
        const {id}=req.params;
        const product=await Product.findById(id);
        if(!product)
        {
            res.status(404).json({message:'Product not found from the sale to be updated'})
        }
        const items=req.body.items;

        let totalPrice=0;

        for(i of items)
        {
         product.stock-=i.quantity;
         await product.save();
         console.log('Product updated succesfully');

         totalPrice+=i.priceSold*i.quantity;
         totalProfit+=(i.priceSold-product.price)*i.quantity;
        }
        const sale=await findByIdAndUpdate(id,{
            items:items,
            totalPrice,
            profit:totalProfit
        },{new:true})
        res.status(200).json({message:'Sale updated succesfully',sale:sale})
    }
    catch(error)
    {
        console.error('Update sale error ',error.message);
       res.status(500).json({message:`Internal server error`})
    }
}

const deleteSale=async (req,res)=>{
    try{
           const {id}=req.params;
           const sale=await Sale.findById(id);

           if(!sale)
           {
            res.status(404).json({message:'Sale not found'});
           }
           const deletedSale=await Sale.findByIdAndDelete(id);
           if(!deletedSale)
           {
            res.status(400).json({message:'An error occured during deleting sale'})
           }
           res.status(200).json({message:'Sale deleted succesfully'})
    }
    catch(error)
    {
        console.error('Delete sale error ',error.message);
        res.status(500).json({message:`Internal server error`})
    }
}

module.exports={createSale,getSale,getSales,getSalesSummary,
                                     getTodaySales,updateSale,deleteSale}