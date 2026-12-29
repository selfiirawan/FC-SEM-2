const { Schema, model } = require("mongoose")
const bcrypt = require("bcrypt")

const userSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true,
        lowercase: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    }
})

userSchema.pre("save", function() {
    if (!this.isModified("password")) {
        return
    }

    this.password = bcrypt.hashSync(this.password, 10)
})

userSchema.methods.comparePassword = function(password) {
    return bcrypt.compareSync(password, this.password)
}

const User = model("User", userSchema)
module.exports = User