export function greet(name: string = "Mundo") {
  console.log("Hola " + name);
}

function addTwoNumbers(number1: number, number2: number) {
  return number1 + number2;
}
let total: number = addTwoNumbers(20, 20);
console.log("Total:", total);

//let firtName = "Juan";
//greet(firtName);
