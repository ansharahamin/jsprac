// Qno6
// a) Take three subjects from user
// var subject1=prompt("Enter 1st subject:")
// var subject2=prompt("Enter 2nd subject:")
// var subject3=prompt("Enter 3rd subject:")

// b) Total marks per subject
// var totalMarksPerSubject = 100;

// // c & d) Take obtained marks for each subject
// var obtained_marks1=+prompt("Enter Your Obtained marks of " + subject1 + ":")

// var obtained_marks2=+prompt("Enter Your Obtained marks of " + subject2 + ":" )
// var obtained_marks3=+prompt("Enter Your Obtained marks of " + subject3 + ":" )

// var firstSubPercent=(obtained_marks1/totalMarksPerSubject)*100
// var secondSubPercent=(obtained_marks2/totalMarksPerSubject)*100
// var thirdSubPercent=(obtained_marks3/totalMarksPerSubject)*100


// e) Calculate total and percentage
// var total_obtained=obtained_marks1+obtained_marks2+obtained_marks3

// var total_marks= totalMarksPerSubject *3
// var percentage= (total_obtained/total_marks)*100

// var grade=""
// if(percentage>=80&&percentage<=100){
//     grade="A+"
// }else if(percentage>=70 &&percentage<=80){
//     grade="A"
// }else if(percentage>=60&&percentage<=70){
//     grade="B"
// }else if(percentage>=50&&percentage<=60){
//     grade="C"
// }else if(percentage>=40&&percentage<=50){
//     grade="D"
// }else if(percentage>=0&&percentage<=40){
//     grade="Fail"
// }else {
//     grade = "Invalid marks";
//     alert("Percentage entered is invalid. Please check the input.");
// }
// user table

// document.write("<table border = '1' cellpadding= '10'>")
// document.write("<tr><th>Subjects</th>,<th>Total marks</th>,<th>obtained marks</th>,<th>Percentage</th>, ")
// document.write("<tr><td>" + subject1+ "</td>"+"<td>"+ totalMarksPerSubject +"</td>"+"<td>"+ obtained_marks1 + "</td>"+ "<td>"+firstSubPercent.toFixed(2)+"%</td></tr>")
// document.write("<tr><td>" + subject2+ "</td>"+"<td>"+ totalMarksPerSubject +"</td>"+"<td>"+ obtained_marks2 + "</td>"+ "<td>"+secondSubPercent.toFixed(2)+"%</td></tr>")
// document.write("<tr><td>" + subject3+ "</td>"+"<td>"+ totalMarksPerSubject +"</td>"+"<td>"+ obtained_marks3 + "</td>"+ "<td>"+thirdSubPercent.toFixed(2)+"%</td></tr>")
// document.write("<tr><th colspan='1'>GrandTotal</th><th>" + total_marks + "</th><th colspan='1'>Total Obtained</th><th colspan='1'>" + total_obtained + "</th></tr>");
// document.write("<tr><th colspan='2'>Percentage</th><th colspan='3'>" + percentage.toFixed(2) + "%</th></tr>");
// document.write("<tr><th colspan='2'>grade</th><th colspan='3'>" +grade + "</th></tr>");
// document.write("</table>");

var user = prompt("Enter your name")||"no"
console.log(user);
var age = prompt("Enter your age")||"no"
console.log(user);

