// In your config/connection.js file, establish a connection to your MongoDB Atlas database using Mongoose.

const mongoose = require('mongoose')
const dotenv = require('dotenv')



//dotenv.config() reads a .env file, parses its contents, and loads the key-value pairs into Node.js's process.env so you can access them via process.env.VARIABLE_NAME throughout your application.
dotenv.config()



//connect to your MongoDB Atlas URI via mongoose.connect with proper options, log a success message on mongoose.connection.once('connected') or once('open') and log errors on mongoose.connection.on('error')



//function called connectDB. 
// async part means it’s gonna takes a sec, waiting for the database to talk back
const connectDB = async() => {
    //gotta have a try/ catch in case it doesnt connect
    try {

        //Mongoose to connect to our database. The await is like saying to wait for this to finish before moving on
        // process.env.MONGO_URI is basically the secret address for the database
        await mongoose.connect(process.env.MONGO_URI)
        console.log("yay, we are connected to our DB!");
        
    } catch (error) {
        console.log("Oh no, connection to DB failed!");
    }
}

module.exports = {connectDB}