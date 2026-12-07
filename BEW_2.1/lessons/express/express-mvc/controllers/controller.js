exports.homePage = (req, res) => {
    res.send("Welcome to home page")
}

exports.aboutPage = (req, res) => {
    res.send("Welcome to about page")
}

/*
    === Terminologies ===
    - exports -> export singular function
    - exports.functionName -> functionName serves as the function's name
*/