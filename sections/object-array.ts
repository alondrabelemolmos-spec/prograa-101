export interface Person {
  name: String;
  age: number;
  isActive: boolean;
}

let alondra: Person = {
  name: "Alondra",
  age: 25,
  isActive: true,
};

let angelica: Person = {
  name: "Angelica",
  age: 30,
  isActive: false,
};

let riche: Person = {
  name: "Riche",
  age: 35,
  isActive: true,
};

let people: Person[] = [alondra, angelica, riche];
for (let i = 0; i < people.length; i++) {
  let person = people[i];
  console.log(person.name, "is", person.age, "years old and is active:", person.isActive);
}