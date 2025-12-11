function outside() {
  let outVar = "outside variable";

  return function inside() {
    console.log(outVar);
  };
}

const inner = outside();
inner();

//save the outside function and can use after the end of its fucntions executing
