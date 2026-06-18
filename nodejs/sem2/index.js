const fs = require("fs")

// fs.writeFile("/Users/arnavarya/Desktop/untitled folder/Mirai/web_devloment/nodejs/index.js",)         //absolute path
// fs.writeFile("nodejs/index.js",)      //relative path
console.log("start");
// to write in file => this overwite the data
fs.writeFile("nodejs/first.txt","hello this is line 1","utf-8",(err)=>{
    console.log(err);
    
})     

fs.readFile("nodejs/first.txt","utf-8",(err,data)=>{
    console.log(data);
})
 
// to write in file => this adds the data at last position
fs.appendFile("nodejs/first.txt","\nhello this is line 2","utf-8",(err)=>{
    console.log(err);
    
})     
console.log("end");

