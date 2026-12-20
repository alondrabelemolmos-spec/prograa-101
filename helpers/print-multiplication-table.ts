export function multiplicationTable(base: number, limit: number = 10) {
    if(limit <=0){
        console.log("El limite debe ser mayor a 0");
       // throw new Error("El limite debe ser mayor a 0");
    }
    for (let i = 1; i <= limit; i++) {
    console.log(base, "X", i, "=", base * i);
  }
}


