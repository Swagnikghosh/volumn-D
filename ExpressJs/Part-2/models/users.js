const mongoose = require("mongoose");


const userSchema = mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String },
  email: { type: String, required: [true, "email is required"] },
  password: { type: String, required: [true, "password is required"] },
  userType: { type: String, required: true, enum: ['user', 'host'], default: 'user' },
  favourites:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:'Home'
  }]
});


module.exports = mongoose.model('User', userSchema)