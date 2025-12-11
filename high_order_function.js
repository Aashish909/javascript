function fun() {
  console.log("fun");
}

function higherOrderFunction(fun) {
  console.log("higher order function");
  fun();
}

higherOrderFunction(fun);

//higher order function is a function that takes a function as an argument and return a function

// example = map, filter, reduce.....
