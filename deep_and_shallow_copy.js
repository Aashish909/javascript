//Shallow copy - copies top level elements only, not nested elements it is fast
//Deep copy - copies nested elements as well,, it is slow

// const original = [1, 2, [3, 4]];
// const shallow = [...original];

// shallow[2][0] = 99;

// console.log("orignal", original);
// console.log("shallow", shallow);

// ----------SHALLOW----------------

const person = {
  name: "John",
  address: {
    city: "New York",
  },
};
const shallow = { ...person };
shallow.address.city = "Delhi";
console.log(person.address.city);

//------------DEEP------------------

const person2 = {
  name: "John",
  address: {
    city: "New York",
  },
};

// const deep = JSON.parse(JSON.stringify(person2));
const deep = structuredClone(person2);
deep.address.city = "Delhi";
console.log(person2.address.city);

// const shallow = {...person};
// const deep = JSON.parse(JSON.stringify(person));
