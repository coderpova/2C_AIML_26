const EventEmitter = require('events')
const attendence = new EventEmitter();

let presentcounter =0;
let absentcounter =0;

// 1. student present

attendence.on('studentpresent',(name,rollno,subject)=>{
    presentcounter++;

    console.log("\n-------student present----------")
    console.log('Name: ',name);
    console.log('Roll no: ',rollno);
    console.log('subject: ',subject);
    console.log("attendence: Present");
})

// 2. absent student
attendence.on('studentabsent',(name,rollno)=>{
    absentcounter++;

    console.log("/n---------------student absents---------------");
    console.log('Name: ',name);
    console.log('Rollno: ',rollno);
    console.log("attendence: absent");
})

// 3. attendece summery

attendence.on('attendecesummary',()=>{
    console.log("\n-----attendence summary---------");
    console.log('Total present Student: ',presentcounter);
    console.log('Total Absent Student: ',absentcounter);
    console.log('Total Stduent: ',presentcounter+absentcounter);
})

//4. triger krna 

attendence.emit('studentpresent','Naman',123,'python');
attendence.emit('studentpresent','Nikit',125,'hava baji');

attendence.emit('studentabsent','nitin',129);

attendence.emit('attendecesummary');
