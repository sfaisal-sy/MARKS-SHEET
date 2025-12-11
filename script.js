let rollNumber = document.getElementById('rNumber');
let studentName = document.getElementById('studentName');
let totalMarks = document.getElementById('totalMarks');
let obtainMarks = document.getElementById('obtainMarks');
let percentAge = document.getElementById('percentAge');
let grade = document.getElementById('grade');
let remarks = document.getElementById('remarks');


let rnumber = parseInt(prompt('ENTER ROLL NUMBER'));

let sname = prompt('Enter Student Name');
let math = parseInt(prompt('Enter Math Marks'))
let english = parseInt(prompt('Enter English Marks'))
let urdu = parseInt(prompt('Enter urdu Marks'))

rollNumber.textContent = rnumber;
studentName.textContent = sname;

obtainMarks.textContent = math + english + urdu;
let receivedMarks = math + english + urdu;

totalMarks = 300;

percentAge.textContent = receivedMarks/totalMarks*100;

let receivedPercentage = receivedMarks/totalMarks*100;

if(receivedPercentage >= 80){
    grade.textContent = 'A-one';
    remarks.textContent = 'EXECELENT';
} else if (receivedPercentage >= 70 ) {
    grade.textContent = 'A';
    remarks.textContent = 'GOOD';
} else if (receivedPercentage >= 60) {
    grade.textContent = 'B';
    remarks.textContent = 'You need to improve'

} else {
    grade.textContent = 'FAIL';
    remarks.textContent = 'SORRY'
}