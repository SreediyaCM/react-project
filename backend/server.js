const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

const app = express();


// Middleware
app.use(cors());

app.use(express.json());


// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/studentdb")
.then(() => {

    console.log("MongoDB Connected");

})
.catch((err) => {

    console.log(err);

});


// Schema
const studentSchema = new mongoose.Schema({

    name: String,

    email: String,

    dept: String,

    address: String,

    phno: String

});


// Model
const Student = mongoose.model(
    "Student",
    studentSchema
);



// Home Route
app.get("/", (req, res) => {

    res.send("Server Running");

});



// Add Student API
app.post("/api/students", async (req, res) => {

    try {

        const student = new Student(req.body);

        await student.save();

        res.status(201).json({

            message: "Student Added"

        });

    } catch(error) {

        res.status(500).json({

            message: error.message

        });

    }

});



// Get Students API
app.get("/api/students", async (req, res) => {

    try {

        const students = await Student.find();

        res.json(students);

    } catch(error) {

        res.status(500).json({

            message: error.message

        });

    }

});



// Delete Student API
app.delete("/api/students/:id", async (req, res) => {

    try {

        await Student.findByIdAndDelete(req.params.id);

        res.json({

            message: "Student Deleted"

        });

    } catch(error) {

        res.status(500).json({

            message: error.message

        });

    }

});



app.listen(5000, () => {

    console.log("Server Started");

});
