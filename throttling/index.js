//Throttling means limiting how many times a function can run within a certain time.
//"I will update every 1 sec"
let counter = 0;
function scroll() {
  console.log("scrolling...", counter++);
}

const throttle = function (fn, delay) {
  let last = 0;
  return function () {
    let context = this;
    let args = arguments;
    let now = Date.now();
    if (now - last < delay) return;
    last = now;
    fn.apply(this, arguments);
  };
};

const betterFunction = throttle(scroll, 1000);

window.addEventListener("scroll", betterFunction);
