//I will update after user stop typing

let counter = 0;
const getData = () => {
  console.log("data fetched", counter++);
};

const debounce = function (fn, delay) {
  let timer;
  return function () {
    let context = this;
    let args = arguments;
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(context, args);
    }, delay);
  };
};

const betterFunction = debounce(getData, 500);

//use in search ,, scroll
