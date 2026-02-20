const mongoose = require("mongoose");

const foodSchema =  mongoose.Schema({
  name: String,
  description: String,
  price: String,
  category: String,
  image: String,                                                                                                                                                                                                                                                                                                                                                                                                             
  
});

const FOODITEM = mongoose.model("food", foodSchema);

module.exports = FOODITEM;
