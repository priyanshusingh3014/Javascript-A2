// Q1.
// function grades(marks) {

// switch (true) {
//     case (marks <= 10):
//         return "E";

//     case (marks >= 11 && marks <= 20):
//         return "D";

//     case (marks >= 21 && marks <= 30):
//         return "C";

//     case (marks >= 31 && marks <= 40):
//         return "B";

//     case (marks >= 41 && marks <= 50):
//         return "A";

//     default:
//         console.log("Invalid marks");
// }
// }
// console.log(grades(40));
// console.log(grades(8));


// Q2.
// function getValue(value) {
//     switch (true) {
//         case (value=="P" || value=="p"):
//             return "PrepBytes"
//         case (value=="Z" || value=="z"):
//             return "Zenith"
//         case (value=="E" || value=="e"):
//             return "Expert Coder"
//         case (value=="D" || value=="d"):
//             return "Data Structure"
//         default:
//             console.log("Invalid input")
//     }
// }
// console.log(getValue("d"))


// Q3.
// function Max_out_of_three(A, B, C) {
//     if(A>B && A>C)
//         return "A is greater"
//     if(B>A && B>C)
//         return "B is greater"
//     if(C>A && C>B)
//         return "C is greater"

// }
// console.log(Max_out_of_three(2,5,3))


// Q4.
// function findSndSmallest(X, Y, Z) {
//     if ((X > Y && X < Z) || (X > Z && X < Y)) {
//         return X;
//     } else if ((Y > X && Y < Z) || (Y > Z && Y < X)) {
//         return Y;
//     } else {
//         return Z;
//     }
// }
// console.log(findSndSmallest(2, 9, 23));  // Output: 9


// Q5.
// function Triangle_check(A, B, C) {
//     if(A+B+C<90)
//         return "Acute"
//     else if(A+B+C>90)
//         return "Obtuse"
//     else if(A+B+C==90)
//         return "Right angled triangle"

// }
// console.log(Triangle_check(30,30,60))
