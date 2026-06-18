const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb+srv://arnavarya:arnav12345@0.hvcrl3y.mongodb.net/CollageDB")
  .then(() => {
    console.log("mongo db local wala connect");
  })
  .catch((err) => {
    console.log("error aa gya bhai", err);
  });

const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
});

const Student = mongoose.model("Student", studentSchema, "student");

app.get("/student", (req, res) => {
    res.render("student");
});

app.get("/", async (req, res) => {
    try {
        let allstudent = await Student.find({ age: { $lt: 20 } });
        res.render("student", { allstudent });
    } catch (err) {
        res.send(err.message);
    }
});

app.post("/createdata", async (req, res) => {
    try {
        console.log(req.body);

        let data = await Student.create(req.body);

        console.log(data);

        res.send("Data saved successfully");
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.listen(3000, () => {
    console.log("server is running at 3000");
});