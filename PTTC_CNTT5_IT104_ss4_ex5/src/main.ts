type Person = {
  name: string;
  age: number;
};

type Employee = {
  employeeId: number;
  department: string;
};

type StaffMember = Person & Employee;
function printStaffInfo(staff: StaffMember): void {
  console.log(
    `Name: ${staff.name} (${staff.age} tuổi), ID: ${staff.employeeId} - Room: ${staff.department}`
  );
}
let member: StaffMember = {
  name: "THD",
  age: 19,
  employeeId: 1,
  department: "None",
};

printStaffInfo(member);
