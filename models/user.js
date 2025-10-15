const mongoose = require('mongoose');

mongoose.connect(`mongodb://127.0.0.1:27017/miniproject`);

const userSchema = mongoose.Schema({
    username: {
        type: String
    },
    name: String,
    email: String,
    age: Number,
    password: String,
    profilepic: {
        type: String,
        default: "default.png"
    },
    posts: [
        {
            type: mongoose.Schema.Types.ObjectId, 
            ref: "post"
        }
    ]
});

// creating model
const User = mongoose.model("User", userSchema);

// export model
module.exports = User;