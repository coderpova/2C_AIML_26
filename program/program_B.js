
const EventEmitter = require('events');

// Create a single EventEmitter object
const exam = new EventEmitter();

// 1. Exam Started
exam.on('examStarted', () => {
    console.log("\nExamination Started!");
    console.log("All students are requested to start their exam.");
});

// 2. Answer Submitted
exam.on('answerSubmitted', (rollno, answer) => {
    console.log("\nAnswer Submitted Successfully");
    console.log("Roll Number:", rollno);
    console.log("Answer:", answer);
});

// 3. Time Warning
exam.on('timeWarning', () => {
    console.log("\nWarning! Only 5 minutes remaining.");
});

// 4. Exam Completed
exam.on('examCompleted', () => {
    console.log("\nExamination Completed!");
    console.log("Time is over. No more answers can be submitted.");
});

// 5. Exam Submitted
exam.on('examSubmitted', (rollno) => {
    console.log("\nExam Submitted Successfully!");
    console.log("Student Roll Number:", rollno);
});

// Trigger all events
exam.emit('examStarted');

exam.emit('answerSubmitted', 123, 'EventEmitter is used to handle events.');

exam.emit('timeWarning');

exam.emit('examCompleted');

exam.emit('examSubmitted', 123);
