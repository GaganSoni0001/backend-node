require('dotenv').config();
const express = require("express");

const app = express();
 


app.get('/',(req,res)=>{
    res.send("JAY HOO ");
})

app.get('/twitter',(req,res)=>{
    res.send("gs tech");
})

app.get('/login',(req,res)=>{
    res.send("<h1>har har mahadev</h1>");
})

app.listen(process.env.PORT ,()=>{
    console.log(`example bknd linstning on port ${process.env.PORT}`);
})