import { students } from "./data";
import type { Student, ToDo } from "./type";

const names = students.map((item) => item.name);
console.log(names);

const sucsess = students.filter((item) => item.grade >= 50);
console.log(sucsess);

const search = students.find((item) => item.name === "Omar");
console.log(search);

const total = students.reduce((acc, item) => acc + item.grade, 0);
console.log(total);

const data = students.map((item) => item.name + ": " + item.grade);
console.log(data.join("\n"));

const { name, city } = students[3];
console.log(name, city);

const spread = { ...students[1], grade: 50 };
console.log(students[1].grade, spread.grade);

const sort = students.toSorted((a, b) => b.grade - a.grade);
console.log(sort);
console.log(students);

const citys = new Set(students.map((item) => item.city));
console.log(citys);

const Nodata = students.map(
  (item) => item.name + ": " + (item.phone ?? "NoPhone"),
);
console.log(Nodata.join("\n"));

async function getpost() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts/1",
    );
    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    const post = await response.json();
    console.log(`${post.title}`);
  } catch (error) {
    console.error("Something went wrong:", error);
  }
}
//getpost()

const Passed = students
  .filter((item) => item.grade >= 50)
  .map((item) => item.name);
console.log(Passed.join("\n"));

const divide = new Set(students.map((item) => item.id));
const average =
  students.reduce((acc, item) => acc + item.grade, 0) / divide.size;
console.log(average.toFixed(2));

const StudByCity = students.reduce(
  (acc, item) => {
    acc[item.city] = (acc[item.city] || 0) + 1;
    return acc;
  },
  {} as Record<string, number>,
);

console.log(StudByCity);

const SucGroup = Object.groupBy(students, (item) => {
  if (item.grade >= 50) return "passed";
  else return "failed";
});
console.log(SucGroup);

const findstudent = students.findIndex((item) => item.name === "Youssef");
if (findstudent != -1) {
  const newstudent = { ...students[findstudent], grade: 55 };

  const updatedata = students.with(findstudent, newstudent);

  console.log(updatedata);
  console.log(students);
} else {
  console.log("Student not found");
}

async function getcompleted(): Promise<ToDo[]> {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/todos?userId=1",
  );
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  const data = await response.json();
  const iscomplete = data.filter((item) => item.completed === true);
  return iscomplete;
}

try {
  const data = await getcompleted();
  console.log(data.length);
} catch (error) {
  console.error("notfound", error);
}

function getStudentById(students: Student[], id: number): Student | undefined {
  return students.find((item) => item.id === id);
}
console.log(getStudentById(students, 9)?.name);
console.log(getStudentById(students, 3)?.name);
