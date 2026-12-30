const EventEmitter = require("events");

const exam = new EventEmitter();

exam.on('examStarted',() =>{
    console.log("Examination has Started.Good Luck!!");
})

exam.on('answerSubmitted',(roll_No,answer) => {
console.log(`RollNo: ${roll_No}`)
console.log(`Answer: ${answer}`);
})

exam.on('timeWarning',() => {
    console.log("Warning: Only 5 Minutes remaining ")
})

exam.on('examCompleted',() => {
    console.log("Examination has been completed. Thank you!");
})

// Triggering events
exam.emit('examStarted');

exam.emit('answerSubmitted', 123, "Option A");

exam.emit('timeWarning');

exam.emit('examCompleted');