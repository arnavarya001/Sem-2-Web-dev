const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/collegeDB")
.then(() => {
    console.log("MongoDB Connected Successfully");

    app.listen(3000, () => {
        console.log("Server is running at port 3000");
    });
})
.catch((err) => {
    console.log("MongoDB Connection Error:");
    console.log(err);
});

// Schema
const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
});

// Model
const Student = mongoose.model("Student", studentSchema);

// Home Route
app.get("/", (req, res) => {
    res.render("home");
});

// Get All Students
app.get("/getdata", async (req, res) => {
    try {
        const allstudent = await Student.find();
        console.log(allstudent);

        res.render("student", { allstudent });
    } catch (err) {
        console.log(err);
        res.send("Error fetching data");
    }
});

// Form Page
app.get("/insertdata", (req, res) => {
    res.render("form");
});

// Create Student
app.post("/createdata", async (req, res) => {
    try {
        console.log(req.body);

        const data = await Student.create(req.body);
        console.log(data);

        res.send("Data saved successfully");
    } catch (err) {
        console.log("ERROR:");
        console.log(err);

        res.send("Something went wrong");
    }
});