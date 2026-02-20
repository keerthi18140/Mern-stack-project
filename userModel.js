const mongoose = require("mongoose");

const userSchema =  mongoose.Schema({
  fullname: String,
  email: String,
  password: String,
});

const USER = mongoose.model("users", userSchema);

module.exports = USER;
