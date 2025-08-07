"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function printStaffInfo(staff) {
    console.log(`Name: ${staff.name} (${staff.age} tuổi), ID: ${staff.employeeId} - Room: ${staff.department}`);
}
let member = {
    name: "THD",
    age: 19,
    employeeId: 1,
    department: "None",
};
printStaffInfo(member);
//# sourceMappingURL=main.js.map