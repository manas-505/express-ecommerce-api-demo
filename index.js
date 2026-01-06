const express=require('express');
const app=express();

app.use(express.json());//handle the incoming json format data

//import the routes
const userRoutes=require('./routes/userRoutes');
const productRoutes=require('./routes/productRoutes');
const cartRoutes=require('./routes/cartRoutes');

//use Routes
app.use("/users",userRoutes);
app.use("/products",productRoutes);
app.use("/cart",cartRoutes);


const port=3000;
app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
})