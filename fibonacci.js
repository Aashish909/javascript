let x = 0,
  y = 1;
for (let i = 0; i < 10; i++) {
  console.log(x);
  let z = x + y;
  x = y;
  y = z;
}
