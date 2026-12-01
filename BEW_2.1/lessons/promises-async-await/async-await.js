/*
    what is async/await 

    - syntactic sugar over Promises -> basically makes Promises easier 
    - no new functionality, just simpler usages
*/

async function asyncFunction() {
  // let promise = new Promise((resolve, reject) => {
  //     setTimeout(() => {
  //         // resolve("Promise resolved")
  //         reject("Promise rejected")
  //     }, 2000)
  // })
  let promise1 = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Promise 1 completed");
    }, 2000);
  });

  let promise2 = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Promise 2 completed")
    //   reject("Promise 2 error");
    }, 1000);
  });

  try {
    // 'await' waits for the promise to be resolved
    let result1 = await promise1; // essentially acts like .then()
    let result2 = await promise2; // essentially acts like .then()

    console.log(result1); // "Promise 1 resolved"
    console.log(result2); // "Promise 2 resolved"

    let combinedPromise = await Promise.all([promise1, promise2])
    console.log(combinedPromise)
  } catch (error) {
    console.log("Error: ", error);
  }
}

asyncFunction();
