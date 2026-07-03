const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: {
    type: String,
    required: true,
    select: false
},
    mobileNumber: String,
    version: {
        type: Number,
        default: 1,
    },
    role: { type: require("mongoose").Schema.Types.ObjectId, ref: "UserRole", },
},{
    timestamps: true,
    collection: 'users',
});

const user = mongoose.model('user', userSchema);
module.exports = user;