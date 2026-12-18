console.log("Hola mundo");
// ahora vamos a hablar sobre el ciclo for
 export let limit: number = 10;
for (let i = 1; i <= 10; i++) {
  if (i === 5) {
    continue;
  }
  console.log("let i=", i);
  if (i === 5) {
    break;
  }
}
