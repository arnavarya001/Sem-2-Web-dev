const  express = require("express");
const app = express();

let student ={
    "name" : "prince",
    "friend" : " saif",
    "age": 22,
    "gf": false
}
let college ="mirai";
app.set("view engine","ejs");


app.get("/",(req,res)=>{
    res.send("home page")
})

app.get("/aktu/result/:year/:roll",(req,res)=>{
    // console.log(req.query);
    // //db searching satrt
    // //result ayega
    // // if(req.params.college){
    // //     res.send("pass")
    // // }else{
    // //     res.send("fail")
    // // }
    // res.send("your data found .")
    
})
// http://192.168.0.133:3000/search?name=%22saif%22&age=23
app.get("/search",(req,res)=>{
    console.log(req.query);
    res.send("your data found")
})
app.get("/user",(req,res)=>{
    console.log("inside / user route..");
    res.render("user",{student,college});
    
})
app.listen(3000,()=>{
    console.log(`sever is ru nning 3000 port`);
    
})