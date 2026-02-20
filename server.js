const express = require('express')
const USER = require('./Models/userModel')
const FOODITEM = require('./Models/foodModel')
const ConnectDB = require('./Database/dbconnections.js')
const cors = require('cors')

const app = express()

app.use(express.json()) // middleware
app.use(cors()) 


// Database connection
ConnectDB()

app.get("/", function (request, response) {
    response.send("Welcome to BCAQuickBite Backend Server")
})






app.post("/api/user/login", function(request, response){

    console.log('Login Data from Client: ', request.body)

    USER.findOne({email: request.body.email, password: request.body.password })
    .then(function(result){
        console.log("Data in Database: ", result)

        if(result){
            response.status(200).send({message: "Login Successfull",data: result})
        }
        else{
            response.status(202).send({message: "Invalid Credentials"})
        }
    })
    .catch(function(err){
        console.log("Error in Login:", err)
    })
})



app.post("/api/user/register", function (request, response) {

    console.log("Data from Register Form: ", request.body)

    USER.findOne({ email: request.body.email })
    .then(function (result) {
        if (result) {
            response.status(203).json({message: "User Account Already Exist!"})
        }
        else {

            USER.insertOne(request.body)
                .then(function (res) {
                    console.log("User data is inserted successfully: ", res)
                    response.status(200).json({message: "User Registered Successfully"})
                })
                .catch(function (err) {
                    console.log("Error while inserting user data: ", err)
                })

        }
    })
        .catch(function(){
            console.log("Some Error in REgister")
        })



})

app.post("/api/food/addFoodItem", function (request, response) {
    console.log("Data from Add Food Item Form: ", request.body)

    FOODITEM.insertOne(request.body)
        .then(function (res) {
            console.log("Food Item data is inserted successfully: ", res)
            response.status(200).json({message: "Inserted data successfully"})
        })
        .catch(function(err){
            console.log("Error in Adding Food Item: ", err)
            response.send("Error in Adding Food Item")
        })
})

 app.get("/api/food", function(request, response){

    FOODITEM.find()
    .then(function(result){
        response.status(200).json(result)
    })
    .catch(function(err){
        console.log("Error in fetching food items: ", err)
        response.json({message: "Error fetching food items", error: err})
    })
})

const PORT = 8000
app.listen(PORT, function (error) {
    console.log(`Your Server is running in http://localhost:${PORT}`)
})