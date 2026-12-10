function maybeFail(shouldFail) {
    let promise = new Promise((resolve, reject) => {
        shouldFail ? reject("failed") : resolve("ok")
    })

    promise
        .then(value => console.log(value))
        .catch(error => console.log(error))
}

maybeFail(true)