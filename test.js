
const EventEmitter = require('events');

// Create custom EventEmitter object
const attendance = new EventEmitter();

// Counters
let presentCount = 0;
let absentCount = 0;

// Event 1: Student Present
attendance.on('studentPresent', (name, rollNo, subject) => {
    presentCount++;

    console.log("\n--- Student Attendance Details ---");
    console.log("Name:", name);
    console.log("Roll Number:", rollNo);
    console.log("Subject:", subject);
    console.log("Status: Present");
});

// Event 2: Student Absent
attendance.on('studentAbsent', (name, rollNo) => {
    absentCount++;

    console.log("\n--- Absent Notification ---");
    console.log("Name:", name);
    console.log("Roll Number:", rollNo);
    console.log("Status: Absent");
});

// Event 3: Attendance Summary
attendance.on('attendanceSummary', () => {
    console.log("\n--- Attendance Summary ---");
    console.log("Total Present Students:", presentCount);
    console.log("Total Absent Students:", absentCount);
});

// Trigger events
attendance.emit('studentPresent', 'Rahul', 101, 'JavaScript');
attendance.emit('studentPresent', 'Aman', 102, 'JavaScript');

attendance.emit('studentAbsent', 'Priya', 103);

// Display summary
attendance.emit('attendanceSummary');

