const express = require("express")
const app = express();
const PORT = 3000;

app.set("view engine","ejs");

//file , uske data ko retrive kiya
let prince={
    name:"prince nmirai",
    age:22,
    dist:"munger"
}
app.get("/",(req,res)=>{
    res.send("home page..")
})
app.get("/user",(req,res)=>{
    res.render("user",{prince,flag});
})
app.listen(PORT,()=>{
    console.log(`server is running at port on ${PORT}`);
    
});