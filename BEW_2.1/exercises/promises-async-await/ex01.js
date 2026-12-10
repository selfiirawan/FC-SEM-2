function delay(ms) {
  const delay = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("done");
    }, ms);
  });

  delay.then((value) => console.log(value));
}

delay(2000)