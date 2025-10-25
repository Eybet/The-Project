
const mongoose= require("mongoose")

const userSchema = new mongoose.Schema({

    username: {
        type: String,
        required : true,
        minLength : 5,
        maxLength : 15,
    },
    email: {
        type: String,
        required: true,
        unique: true,

    },
    password: {
        type: String,
        required: true,
        minLength: 8,
    },

})

module.exports = mongoose.model("user", userSchema)