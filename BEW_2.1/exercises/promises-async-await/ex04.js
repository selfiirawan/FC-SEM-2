async function run() {
  const step1 = () => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve(1);
      }, 1000);
    });
  };

  const step2 = (value) => {
    return new Promise((resolve, reject) => {
      resolve(value + 2);
    });
  };

  const step3 = (value) => {
    return new Promise((resolve, reject) => {
      resolve(value * 3);
    //   reject("error in step 3")
    });
  };

  try {
    const a = await step1();
    console.log(a);

    const b = await step2(a);
    console.log(b);

    const c = await step3(b);
    console.log(c);

    return (c)
  } catch (error) {
    console.log("Error: ", error);
  }
}

run().then((result) => console.log("Final result: ", result))
