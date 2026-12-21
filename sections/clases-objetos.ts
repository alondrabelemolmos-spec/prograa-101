/* console.log("Hola mundo"); */

class Car {
  readonly brand: string;
  public doors: number;
  public fuelTank: number;
  public isRunning: boolean;
  public type: string;
  private readonly createdAt: number;

  constructor(brand: string, type: string) {
    this.brand = brand;
    this.doors = 4;
    this.fuelTank = 0;
    this.isRunning = false;
    this.type = type;

    this.createdAt = 12345;
  }

  turnOn() {
    //encender el carro
    if (this.isRunning) {
      console.log("el carro ya estaba encendido... se daño en carro");
      return;
    }
    if (this.fuelTank <= 0) {
      // validar que tenga gasolina
      console.log("el carro no tiene gasolina");
      return;
    }
  }

  fillTank(gas: number) {
    if (gas <= 0) {
      // aqui validamos que el valor sea positivo
      console.log("el gas tiene que ser positivo");
      return; // evita que se siga ejecutando elprograma
    }
    let newFuelTank = this.fuelTank + gas; // sumamos en gas actual mas el que se le arega
    if (newFuelTank >= 100) {
      //  validamos que si el nuevo valor que sumanos es mayor a 100 entonces resea el valor de fueltank a 100
      this.fuelTank = 100;
    } else {
      this.fuelTank = newFuelTank; // si es menor a 100 entonces el valor que tiene newfueltank se lo asigamos a nuestra variable this.fueltank
    }
  }
}

let myToyota = new Car("mazda", "sedan");
myToyota.fillTank(40);
myToyota.fillTank(40);
console.log(myToyota);
