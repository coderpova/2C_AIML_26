const express = require('express') // fetch express

const app = express(); // express add in app 

//middleware
app.use(express.json());

// temporary student data
let students =[
    {id: 1, name: "naman", course: "CSE"},
    {id:2, name:"neha",course: "medical"},
    {id: 3,name:"Naina", course: "Btech"}

];

//1. get fetch all student

app.get('/students', (req, res)=>{ // req- request , res- response
    res.json(students);
});


// 2. POST - Add a new student
app.post('/students', (req, res) => {

    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        course: req.body.course
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

app.listen(3000,()=>{
    console.log("server running on port 3000");
});


// 3. PUT - Update student details
app.put('/students/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    student.name = req.body.name;
    student.course = req.body.course;

    res.json({
        message: "Student updated successfully",
        student: student
    });
});

// 4. DELETE - Delete a student
app.delete('/students/:id', (req, res) => {

    const id = parseInt(req.params.id);

    students = students.filter(s => s.id !== id);

    res.json({
        message: "Student deleted successfully",
        students: students
    });
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});


