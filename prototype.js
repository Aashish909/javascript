//it is a mechanism in which JS objects inherit properties and methods from other objects

const arr = ["abhay", "jerry"];
console.log(arr.__proto__);
console.log(arr.__proto__ == Array.prototype);
console.log(arr.__proto__.__proto__.__proto__); //become null
const obj = {
  name: "ram",
  city: "mumbai",
  getIntro: function () {
    console.log(`my name is ${this.name} and i live in ${this.city}`);
  },
};
console.log(obj.__proto__);
console.log(obj.__proto__.__proto__.__proto__); //become null

function funct1() {
  console.log("hello");
}
console.log(funct1.__proto__);
console.log(funct1.__proto__.__proto__.__proto__); //beccome object

//and its called protype chaining
