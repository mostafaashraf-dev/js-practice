import { students } from "./data";
import { getAverageGrade, getPassedStudents,getTopStudent,countByCity } from "./stats";

const passedStudentsNames=getPassedStudents(students).map((names)=>names.name)
console.log('Passed: '+passedStudentsNames.join(', '))

const averageGrade=getAverageGrade(students)
console.log('Average: '+averageGrade.toFixed(2))
const topStudent = getTopStudent(students);
console.log(`Top student: ${topStudent.name} (${topStudent.grade})`);

const lines = Object.entries(countByCity(students)).map(([city, count]) => `${city}: ${count}`);
console.log(lines.join("\n"));
