const express = require("express");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection
mongoose
  .connect(
    "mongodb+srv://arnavarya:arnav12345@0.hvcrl3y.mongodb.net/CollageDB"
  )
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.log("MongoDB Connection Error:", err);
  });

// Student Schema
const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    minlength: 3,
    required: true,
  },

  age: {
    type: Number,
    min: 18,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },
});

// Student Model
const Student = mongoose.model("Student", studentSchema);

// Home Page
app.get("/", (req, res) => {
  res.render("home.ejs");
});

// Show All Students
app.get("/getdata", async (req, res) => {
  try {
    const allstudent = await Student.find();
    res.render("student.ejs", { allstudent });
  } catch (error){
    console.log(error);
    res.send("Error fetching students");
  }
});

// Insert Form
app.get("/insertdata", (req, res) => {
  res.render("form.ejs");
});

// Create Student
app.post("/createdata", async (req, res) => {
  try {
    const { name, age, email } = req.body;

    // Check duplicate email
    const existingStudent = await Student.findOne({ email });

    if (existingStudent) {
      return res.send("❌ Email already exists!");
    }

    await Student.create({
      name,
      age,
      email,
    });

    res.redirect("/getdata");
  } catch (error) {
    console.log(error);
    res.status(500).send(error.message);
  }
});

// Delete Student
app.get("/delete/:userid", async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.userid);
    res.redirect("/getdata");
  } catch (error) {
    console.log(error);
    res.send("Error deleting student");
  }
});

// Edit Form
app.get("/edit/:userid", async (req, res) => {
  try {
    const data = await Student.findById(req.params.userid);

    if (!data) {
      return res.send("Student not found");
    }

    res.render("edit.ejs", { data });
  } catch (error) {
    console.log(error);
    res.send("Error fetching student");
  }
});

// Update Student
app.post("/update/:userid", async (req, res) => {
  try {
    const { email } = req.body;

    const existingStudent = await Student.findOne({
      email,
      _id: { $ne: req.params.userid },
    });

    if (existingStudent) {
      return res.send("❌ Email already exists!");
    }

    await Student.findByIdAndUpdate(
      req.params.userid,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.redirect("/getdata");
  } catch (error) {
    console.log(error);
    res.send(error.message);
  }
});

// Server
app.listen(3000, () => {
  console.log("Server running at port 3000");
});