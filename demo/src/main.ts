//array
let numbers: number[];
//object
let student: { id: number; name: string };
//type alias
type Student = { id: number; name: string };
type numbersArr = number[];
let newStudent: Student;
//union type
let score: number | string;
score = 10;
score = "Ten";
//intersection type
type Subject = {
  subjectName: string;
  score: number;
};
type StudentWithSubject = Student & Subject;
let st: StudentWithSubject;
st = {
  id: 1,
  name: "an",
  subjectName: "Math",
  score: 10,
};
//type guard
let total = score + 6;