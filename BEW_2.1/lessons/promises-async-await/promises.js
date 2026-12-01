const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        let age = 25
        if (age < 21) {
            reject("You may not enter the bar")
        } else {
            resolve("You may enter the bar")
        }
    }, 1000)
})

console.log(promise)

// need to use then() and catch()
promise
    .then(value => console.log(value)) // handle resolve 
    .catch(error => console.log('Error: ', error)) // handle reject
    .finally(() => console.log("Promise settled!")) // logged no matter if its resolved or rejected 


// promise chaining
let promiseChain = new Promise((resolve, reject) => {
    setTimeout(() => {
        // resolve(1);
        reject("Promise chain error testing")
    }, 2000);
});

promiseChain
    .then(value => {
        console.log(value); // 1
        return value + 1; // Pass the updated value to the next then
    })
    .then(value => {
        console.log(value); // 2
        return value + 5; 
    })
    .then(value => {
        console.log(value); // 3
    })
    .catch(error => console.log("Error: ", error))