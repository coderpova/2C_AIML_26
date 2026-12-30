const express = require("express");
const app = express();

app.use(express.json());

let student ={

}

app.get('/students',(req,res)=>{
    res.json()
})


app.post('/students',(req,res)=>{
    const new student
})