const mongoose = require('mongoose')

const mongoURL = 'mongodb://localhost:27017/BCAQuickBite'
const ConnectDB = function () {
    console.log("Connecting to MongoDB database...")
}

mongoose.connect(mongoURL)


.then(function(){
    console.log("connected to MongoDB database successfully")
})
.catch(function(error){
    console.log("error while connecting to database", error)
})


module.exports = ConnectDB;