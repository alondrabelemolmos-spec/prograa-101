//console.log("Hola mundo");


//let flowers:string[] = ['Girasol','Rosa','Lirio','Clavel','Tulipan','Orquidea','Margarita','Dalia','Hibisco'];
/* 
for(let i=0 ;i<flowers.length;i++){
  console.log(flowers[i]);
} 
 */
export let employees:String[]=['Alondra','Angelica','Levi','Walter','Danny','Chase'];
let salaries:number[]=[1000,2000,3000,4000,5000,6000];

for (let i=0;i<employees.length && i<salaries.length;i++){
    console.log(employees[i],'has a salary of',salaries[i]);
  }
//}

/* 
imrprime 
let days:String[]=["Lunes","Martes","Miercoles","Jueves","Viernes","Sabado","Domingo"];
for( let i=0;i <days.length;i++){
if(days[i]== 'Miercoles' ){
  console.log(days[i],'es el dia de la semana');
}
  } */
 //cambia el valor de un arreglo de mascotas a uno que se le indique
/* let pets: String[] = ["Perro", "Gato", "Conejo", "Pez", "Hamster", "Tortuga"];
for (let i = 0; i < pets.length; i++) {
  if (pets[i] == "Gato") {
    pets[i] = "Michi";
    console.log(pets[i]);
  } else if (pets[i] == "Perro") {
  }else if(pets[i] == "Conejo"){
    pets[i] = "Conejito";
    console.log(pets[i]);
  }
}
 */
//Agrega Pan al final de una lista de compras y muestra la nueva lista.
/* let groseries:String[]=["Leche","Huevos","Frutas","Verduras"];
groseries.push("Pan");
for(let i=0;i<groseries.length;i++){
  console.log(groseries[i]);
}
 */
//sumar lo gastado en la lista de compras y mostrar el total gastado
/* let expenses: number[] = [120,50,80,200];
let total=0;
for(let i=0;i<expenses.length;i++){
total +=expenses [i];

}
console.log('Total gastado hasta ahora: $',total); */

//verificar si el numero 5 existe en un array de numeros de loteria y muestra el mensaje correspondiente
/* et numerosLoteria: number[] = [12, 4, 39, 27,5];
let numeroBuscado: number = 5;
for (let i = 0; i < numerosLoteria.length; i++) {
  if (numerosLoteria[i] === numeroBuscado) {
    console.log( "El numero",numeroBuscado,"existe en el array de numeros de loteria y se encuentra en la posicion",numerosLoteria.indexOf(numeroBuscado),
    );
  }
}
 */