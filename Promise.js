const promise = new promise((resolve, reject) => {
  const success = "true";

  if (success) {
    resolve("success");
  } else {
    reject("failed");
  }
});

promise
  .then((message) => {
    console.log(message); ///if fullfiled
  })
  .catch((message) => {
    console.log(message); //if rejected
  });
