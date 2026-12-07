

import type { Student } from "./types";
export function getPassedStudents(students :Student[]):Student[] {
    const passedStudents=students.filter((student)=>student.grade>=50)
return passedStudents
}
export function getAverageGrade(students:Student[]):number{

    const totalGrades=students.reduce((acc,item)=>acc+item.grade,0)
    const numberOfStudents=students.length
    if(numberOfStudents===0){
    return 0
    }else{
        const averageGrade=totalGrades/numberOfStudents
        return averageGrade
    }
}

export function getTopStudent(students : Student[]):Student{
    const topStudent= students.reduce((acc,student)=>acc.grade>student.grade ?acc:student)
    return topStudent
}

export function countByCity(students:Student[]):Record<string,number>{
    const numOfCities=students.reduce((num,student)=>{
        num[student.city]=(num[student.city]||0)+1;
        return num
    },{} as Record<string, number>)
    return numOfCities
}