const express=require("express");
const mongoose = require("mongoose");
const app=express();

app.set("view engine","ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}))



mongoose.connect("mongodb://127.0.0.1:27017/collegeDB")
.then(()=>{
    console.log("mongoDB local wala connected..");
    
})
.catch(()=>{
    console.log("error a gya bhai thik connect kar le");
    
})


//schema of students
const studentSchema=new mongoose.Schema({
    name:String,
    age:Number,
    course:String
})


//model 
const Student=mongoose.model("Student",studentSchema);

app.get("/",(req,res)=>{
    res.render("")
})

app.get("/test",async(req,res)=>{
    // let data = await Student.find()
    // let data = await Student.find({name:"zyntra-db"})
    // let data = await Student.findOne({name:"zyntra-db"})
    // let data = await Student.updateMany({name:"zyntra-db"},{name:"jhon"});
    // let data = await Student.updateOne({name:"jhon"},{name:"SIGU"});
    // let data = await Student.deleteOne({name:"jhon"});
    // let data = await Student.deleteMany({name:"jhon"},{name:"zyntra-db"});
    let data = await Student.findByIdAndDelete("6a325e12dbf7f3ea5fb923c7")
    
    

    console.log(data);

    res.send("hello") 
    
})



app.listen(3000,()=>{
    console.log("server is running at 3000");
    
})