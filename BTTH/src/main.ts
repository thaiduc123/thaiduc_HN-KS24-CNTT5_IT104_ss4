type Subject = {
  subjectName: string;
  score: number | string;
};
type Student = {
  name: string;
  age: number;
  subjects: Subject;
};

let students: Student[] = [];

function addStudent(student: Student): void {
  students.push(student);
}

function updateStudent(name: string, newName: string, newAge: number): void {
  let student = students.find((student) => student.name === name);
  if (student) {
    student.name = newName;
    student.age = newAge;
  } else {
    console.log("Khong tim thay");
  }
}

function deleteStudent(name: string): void {
  let deleteIndex = students.findIndex((student) => student.name === name);
  if (deleteIndex != -1) {
    students.splice(deleteIndex, 1);
  } else {
    console.log("Khong tim thay");
  }
}

function convert(score: string): number {
  switch (score) {
    case "A":
      return 10;
    case "B":
      return 8;
    case "C":
      return 6;
    case "D":
      return 4;
    default:
      return 0;
  }
}
function avg(student: Student): number {
  let total = student.subjects.reduce((acc, subject) => {
    if (typeof subject.score === "number") {
      return acc + subject.score;
    } else {
      return acc + convert(subject.score);
    }
  }, 0);
  return total / student.subjects.length;
}