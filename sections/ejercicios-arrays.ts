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