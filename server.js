const express = require('express')
const {connectDB} = require('./db/connection')
const dotenv = require('dotenv')
const morgan = require('morgan')
const productRoutes = require('./routes/producttRoutes')

dotenv.config() 

//We add connectDB to server.js to establish a MongoDB connection when the server starts, ensuring the app can access the database before handling requests.
connectDB()

//I wanna use Express
const app = express()

//this is the port well use
const PORT = 4000

//This just means our server can understand messages sent in JSON
app.use(express.json())

//telling Morgan write every visit
app.use(morgan('dev'))


//made a route letting user know they're in home page
app.get('/', (req, res) => {
    res.send('Welcome to our product app!')
})

//settin up route to connect it to the productRoute in the routes file
app.use('/products', productRoutes)

//made a port letting user know youre connected to the port
app.listen(PORT, () => {
    console.log(`Server is listening on port: ${PORT}`);
})