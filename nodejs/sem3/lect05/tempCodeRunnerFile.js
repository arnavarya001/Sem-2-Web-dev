const express = require("express");
const app = express();
const port =3000;
const fs =require("fs");

app.use((req,res,next)=>{
    let data = `incoming request timestamp =${new Date()}`
    fs.appendFileSync("log.txt",data,"utf-8");
    next();
})


app.get("/",(req,res)=>{
    res.send("home page...");
    
})






app.listen(port,()=>{
    console.log(`server is running ar port on ${port}`);
    
})