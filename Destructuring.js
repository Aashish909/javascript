//Arrya destructuring
const fruit = ["mango", "apple", "berry"];

const [firstFruit, secondFruit] = fruit;

console.log(firstFruit, secondFruit);

//object destructuring
const person = {
  name: "John",
  age: 30,
  city: "New York",
};

const { name, age, city } = person;

console.log(name, age, city);
