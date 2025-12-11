// function func2() {
//   console.log("Function 2 executed");
// }

// function funct1(a){
//     console.log("Function 1 executed");
//     a()
// }

// funct1(func2)

//---------------------------------------------------------------

function fetch(callback) {
  setTimeout(() => {
    const data = "data fetched";
    callback(data);
  }, 2000);
}

fetch((result) => {
  console.log(result);
});
