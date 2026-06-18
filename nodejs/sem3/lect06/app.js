const express = require("express");
const app = express();
const fs = require("fs");
const PORT = 3000;

app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req,res,next)=>{
    Console.log("params",req.params);
    Console.log("query",req.query);
    Console.log("body",req.body);
    Console.log("url",req.url);
    next();
    
});

app.get("/", (req, res) => {
    res.send("home route page");
});

app.post("/register", (req, res) => {
    console.log(req.body);

    // Append form data to file
    fs.appendFileSync(
        "data.json",
        JSON.stringify(req.body) + "\n",
        "utf-8"
    );

    res.send("Registration completed...");
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});