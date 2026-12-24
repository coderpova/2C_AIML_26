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


// 3 PUT update student details

app.put('/students/:id')


