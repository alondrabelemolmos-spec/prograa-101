import {
  addTwoNumbers,
  dividesTwoNumber,
  substractTwoNumbers,
  timesTwoNumbers,
} from "../helpers/math-helpers";

let number1: number = 10;
let numer2: number = 20;

let total1: number = addTwoNumbers(number1, numer2);
let total2: number = substractTwoNumbers(number1, numer2);
let total3: number = timesTwoNumbers(number1, numer2);
let total4: number = dividesTwoNumber(number1, numer2);

console.log("Add:", total1);
console.log("substract:", total2);
console.log("times:", total3);
console.log("divide:", total4);

//substract two numbers -
//timesTwoNumbers*
//divideTwoNumbers/
