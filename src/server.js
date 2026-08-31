const express = require('express');

const app = express();

app.listen(5000, () => {
    console.log("Server running on port 5000");
})

app.get('/hello', (req, res)=>{
    console.log("Hello world");
})

app.use(express.json());
app.post('/saveStudent',(req,res)=>{

    const student = req.body;

    console.log(student);

    res.status(201).json({
        message: "Student received",
        data: student
    });
        // res.send("Student saved");


})