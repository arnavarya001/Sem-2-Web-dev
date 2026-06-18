let express = require("express");
// console.log(express);
let app = express();
// console.log(app);
app.get("/",(req,res)=>{
    console.log("bebo amir h yrr ");
    res.send("clint ko bhej diya")
    
})
app.get("/payment",(req,res)=>{
    console.log("serverside rendering");
    console.log("mirai");
    
    res.send("payment mirai");
    

})
app.get("/service",(req,res)=>{
    console.log("service on server side");

    
    res.send("client service page");

})
// app.get("*",(req,res)=>{
//     console.log("user not found");
//     res.send
// })
app.listen(port,()=>{
    console.log('server is starting at port ${port}');
    
});
   