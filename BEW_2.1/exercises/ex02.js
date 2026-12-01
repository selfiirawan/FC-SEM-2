function step1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(1);
    }, 1000);
  });
}

function step2(value) {
  return new Promise((resolve) => {
    resolve(value + 2);
  });
}

function step3(value) {
  return new Promise((resolve) => {
    resolve(value * 3);
  });
}

step1()
  .then((result1) => {
    console.log(result1);
    return step2(result1);
  })
  .then((result2) => {
    console.log(result2);
    return step3(result2);
  })
  .then((result3) => {
    console.log(result3);
  });
