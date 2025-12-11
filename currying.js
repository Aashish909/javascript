// Currying is when you break down a function that takes multiple arguments into a series of functions that each take only one argument.

function sum(a, b) {
  return a + b;
}

sum(3, 4); // 7

//now we will curry this function, which take only one argument

function add(a) {
  return function (b) {
    return a + b;
  };
}

add(3)(4); // 7
