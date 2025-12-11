//CAll - function borrowiing with passing argument as a refrenece pointing to object
let name = {
  fname: "john",
  lname: "doe",
};

let printFullName = function (hometown, state) {
  console.log(`${this.fname} ${this.lname} from ${hometown}`, state);
};

printFullName.call(name, "chandani chowk", "delhi");

let name2 = {
  fname: "ram",
  lname: "sharma",
};

printFullName.call(name2, "mumbai", "maharashtra");

// APPLY - function borrowiing with passing argument as an array

printFullName.apply(name2, ["mumbai", "maharashtra"]);

//BIND  - its like CALL but it keeps the copy and returns a new function which invoke later

let printMyName = printFullName.bind(name2, "ranchi", "maharashtra");
printMyName();
