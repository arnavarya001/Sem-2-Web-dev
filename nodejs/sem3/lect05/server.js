const { assert } = require("console");
const express = require("express");
const app = express();
const port =3000;
const fs =require("fs");
let i = 0;

// app.use("/public",express.static("public"));
// app.use("/assets",express.static("assets"));


// app.use((req,res,next)=>{
//     i++;
//     let data = `incoming request details => ${i},${req.ip},${req.url} timestamp =${new Date()} \n`
//     fs.appendFileSync("log.txt",data,"utf-8");
//     next();
// })

app.use(express.json());

app.get("/",(req,res)=>{
    res.send("home page...");

app.post("/",(req,res)=>{
        console.log(req.body);
        fs.appendFileSync("data.json",JSON.stringify(req.body)+"\n"+req.ip,"utf8")
        res.send("data saved successfully")
    })
    
})


app.listen(port,()=>{
    console.log(`server is running ar port on ${port}`);
    
})