const mongoose=require('mongoose');

const productSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    category:{
       type:String,
       enum:['good','service'],
       default:'good',
       required:true
    },
    stock:{
        type:Number,
        min:[0,"original stock must be positive"]
    },
    price:{
        type:Number,
        required:true,
        validate:{
            validator:(value)=>{
                return value>50;
            },
            message:'Price can never be less than 50tshs'
        }
    },
    created_by:{
        id:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'User',
            required:true
        }
    }
},{timestamps:true})

productSchema.pre('save',function(next){
    const timestamp=Date.now();
    const random=Math.random().toString(16).substring(2,6);
    this.barcode=`PRD-${timestamp}-${random}`;
    next();
});

const Product=mongoose.model('Product',productSchema);

module.exports=Product;

