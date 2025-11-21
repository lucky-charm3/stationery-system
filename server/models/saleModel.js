const mongoose=require('mongoose');
const Product=require('./productModel')

const saleSchema=new mongoose.Schema({
    items:[
        {
            id:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'Product',
            required:true
            },
            priceSold:{
                type:Number,
                required:true
            },
            quantity:{
                type:Number,
                required:true,
                default:1
            },    
            }
    ],
    totalPrice:{
        type:Number,
        required:true
    },
    created_by:{
        id:{
            type:mongoose.Schema.Types.ObjectId,
            required:true,
            ref:'User'
        }
    }
},
{timestamps:true})

saleSchema.pre('save',async function(next){
    for(let i of this.items)
    {
        if(!i.priceSold)
        {
            const product=await Product.find({price:i.priceSold})
            if(!product)
            {
                throw new Error('Product not found')
            }
            i.priceSold=product.price;
        }
    }
    const total=this.items.reduce((acc,curr)=>(
                                                    curr.quantity*curr.priceSold)+acc,0)
    this.totalPrice=total;
    next();
})

const Sale=mongoose.model('Sales',saleSchema)

module.exports=Sale