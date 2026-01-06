const express=require('express');
const router=express.Router();

router.get('/userId',(req,res)=>{
    res.send(`Fetching cart fpr user with ID:${req.params.userId}`);
});

router.post('/userId',(req,res)=>{
    res.send(`Adding product to cart fo user with ID:${req.params.userId}`);
});

module.exports=router;