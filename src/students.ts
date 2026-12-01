
import { students } from "./data";



const names = students.map((item)=>item.name)
console.log(names)

const sucsess =students.filter((item)=>item.grade>=50)
console.log(sucsess)

const search=students.find((item)=>item.name==="Omar")
console.log(search)

const total=students.reduce((acc,item)=>acc+item.grade,0)
console.log(total)

const data=students.map((item)=>item.name+': ' +item.grade)
console.log(data.join('\n'))

const {name,city}=students[3]
console.log(name,city)

const spread={...students[1],grade :50}
console.log(students[1].grade,spread.grade)

const sort =students.toSorted((a,b)=>b.grade-a.grade)
console.log(sort)
console.log(students)

const citys = new Set(students.map((item)=>item.city))
console.log(citys)

const Nodata=students.map((item)=>item.name+': '  +(item.phone ??"NoPhone"))
console.log(Nodata.join('\n'))

async function getpost() {
 try{
    
   
    const response =await fetch("https://jsonplaceholder.typicode.com/posts/1")
       if(!response.ok){throw new Error(`Request failed: ${response.status}`);}

    const post = await response.json()
    console.log(`${post.title}`)

}catch (error){
   console.error("Something went wrong:", error);}
}
getpost()