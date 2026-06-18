const express = required("express");
const app = express();
const PORT = 4000;
//inbuild middleware
app.use(express.json());
//custom middleware
app.use((req,res)=>{
    console.log("this is custom middleware");
    
})

app.get("/", (req, res) => {
    res.send('hello from server ')
    });
app.listen(PORT, () => console.log("server running on port " + PORT));
