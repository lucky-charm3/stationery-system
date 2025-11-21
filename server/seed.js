const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/users-model');
const Product = require('./models/products-model');
const Sale = require('./models/sales-model');
const dotenv=require('dotenv');
dotenv.config();

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('DB Connected'))
  .catch(err => console.error(err));

async function seed() {
  try {
    await User.deleteMany({});
    await Product.deleteMany({});
    await Sale.deleteMany({});

    const users = [
      { name: 'Helen', phoneNumber: '+255700000001', password: '123456', role: 'Admin' },
      { name: 'Ayman', phoneNumber: '+255700000002', password: '123456', role: 'Boss' },
      { name: 'Chibobo', phoneNumber: '+255700000003', password: '123456', role: 'Worker' },
    ];

    const hashedUsers = [];
    for (const u of users) {
      const hashedPassword = await bcrypt.hash(u.password, 10);
      hashedUsers.push({ ...u, password: hashedPassword });
    }

    const createdUsers = await User.insertMany(hashedUsers);
    console.log('Users seeded');

    const products = [];
    for (let i = 1; i <= 10; i++) {
      products.push({
        name: `Product${i}`,
        category: i % 2 === 0 ? 'service' : 'good',
        originalStock: 100 + i,
        remainingStock: 100 + i,
        originalPrice: 100 + i * 5,
        sellingPrice: 120 + i * 5,
        created_by: { id: createdUsers[0]._id }
      });
    }
    const createdProducts = await Product.insertMany(products);
    console.log('Products seeded');

    const sales = [];
    for (let i = 0; i < 10; i++) {
      const items = [];
      const numItems = Math.floor(Math.random() * 3) + 1; 
      for (let j = 0; j < numItems; j++) {
        const product = createdProducts[Math.floor(Math.random() * createdProducts.length)];
        const quantity = Math.floor(Math.random() * 5) + 1;
        items.push({
          id: product._id,
          priceSold: product.sellingPrice,
          quantity
        });
      }

      const totalPrice = items.reduce((sum, item) => sum + item.priceSold * item.quantity, 0);
      const profit = items.reduce((sum, item) => {
        const original = createdProducts.find(p => p._id.equals(item.id)).originalPrice;
        return sum + (item.priceSold - original) * item.quantity;
      }, 0);

      sales.push({
        items,
        totalPrice,
        profit,
        created_by: { id: createdUsers[1]._id } 
      });
    }

    await Sale.insertMany(sales);
    console.log('Sales seeded');

    mongoose.disconnect();
    console.log('Seeding complete!');
  } catch (err) {
    console.error(err);
  }
}

seed();
