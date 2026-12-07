let movieName="Titanic"
let year=2000
let iswatched=true
let rating:number |null =4.2 

const movie="Titanic"
const years=2000
const iswatch=true
const rate =null

type Movie ={
    readonly id:number;
    title:string;
    year:number;
    genres: Array<string>;
    rating ?:number;
    director:{
        name:string;
        country:string;
    }
}
const movies :Movie[]=[
    {id:1,
    title:"Sharks",
    year:2000,
    genres:['action'],
    director:{
        name:'Mostafa',
        country:'Eypt'
    }},
    {id:2,
    title:"moon",
    year:2001,
    genres:['science'],
    rating:4.5,
    director:{
        name:'Claud',
        country:'Egypt'
    }},
    {id:3,
    title:"AI War",
    year:2003,
    genres:['science'],
    rating:4.5,
    director:{
        name:'Ai',
        country:'UK'
    }},
    {id:4,
    title:"Coding",
    year:2004,
    genres:['Programing'],
    rating:4.9,
    director:{
        name:'Programmer',
        country:'US'
    }},
]
// movies[0].id=5
// console.log(movies[0].id)

//excess property check
// const buymovie :Movie={id:6,title:'test',year:2010,genres:['test2'],rating:5,director:{name:'t1',country:'t2'},brand:"general"}

const draft={id:6,title:'test',year:2010,genres:['test2'],rating:5,director:{name:'t1',country:'t2'},brand:"general"}


const copy:Movie=draft
console.log(copy)

const movieYears :[string,number][]=movies.map((movie)=>[movie.title,movie.year])
console.log(movieYears)
console.log(movieYears[0]);    // ["Sharks", 2000]
console.log(movieYears[0][0]); // "Sharks"
console.log(movieYears[0][1]); // 2000

function getAverageRating(movies :Movie[]):number |null{
    const hasRate=movies.filter((movie)=>movie.rating!==undefined)
    if(hasRate.length===0)
    return null
    
        const average=hasRate.reduce((acc,item)=>acc+(item.rating ?? 0),0)/hasRate.length
    return average
    

}
console.log(getAverageRating(movies)?.toFixed(2)?? 'No Rating')
const movieTitles :Array <string>= [];
movieTitles.push("Titanic"); // ✓
// movieTitles.push(5);         // ✗ خط أحمر

