type Student = {
  name: string;
  age: number;
  email: string;
};
function introduce(student: Student): void {
  console.log(
    `Tên tôi là ${student.name}, tôi ${student.age} tuổi và email của tôi là ${student.email}.`
  );
}
let student: Student = {
  name: "THD",
  age: 19,
  email: "THD@gmail.com",
};
introduce(student);
