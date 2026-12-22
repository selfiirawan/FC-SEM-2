const jwt = require("jsonwebtoken")
const User = require("../models/User")
// require("dotenv").config()

module.exports = async (req, res, next) => {
    try {
        const token = req.headers.authorization.split(" ")[1]
        // the code above (line 7) is to access the authorization field in the request headers 
        // then split the value into 2 parts -> Bearer and <token>
    
        // check on Postman, under Request -> Headers, open up the hidden headers
        // will see a key called Authorization
        // it has a value of 'Bearer <your_token>' with the space in between (from .split)
        
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        // jwt.token is to decode our token
        // must supplement the JWT_SECRET to make sure that this token did come from the same application
        // basically its to make sure that this token comes from you and not from someone else

        const user = await User.findById(decoded.userId)
        // inside your decoded var, there's a userId inside, so you can use that to identify your User ...
        // ... by calling Mongoose to get the data from mongoDB ...
        // ... match by user's ID 

        if (!user) {
            throw new Error("No user found")
        }
        req.user = user
        // append the user object into your request -> so that it can be used in the "next()" function

        next()
    } catch (err) {
        res.status(401).json({ error: "Not authorized" })
    }
}