// ==============  1. Object   ==================

// let student1 = {
//     studId: 12,
//     studName: "Dhananjay",
//     studeAddress: 'Pune'
// }

// console.log(student1);
// console.log(typeof student1);

// console.log(student1.studId);

// let student2 = student1;       // when one object assigns to other then only address is assign not data so 2 variable pointing to same object
// student2.studName = "Kunal";

// console.log(student1);      // { studId: 12, studName: 'Kunal', studeAddress: 'Pune' }
// console.log(student2);      // { studId: 12, studName: 'Kunal', studeAddress: 'Pune' }




let str1 = "Prem";
let str2 = str1;

str2 = "Dhananjay";

console.log(str1 == str2);   // false