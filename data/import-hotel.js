const mongoose = require('mongoose')
const fs = require('fs')
const Hotel = require('./../models/hotel')
//connect the database 


const dns = require('dns')
dns.setServers(['8.8.8.8', '8.8.4.4']);

const connectionString = "mongodb+srv://rubeshrm:B8tzUOi8buyUa4km@cluster0.lmim0rx.mongodb.net/bookMyHotel?appName=Cluster0";
mongoose.connect(connectionString)
    .then((conn) => {
        console.log("script database is connected")
    })
    .catch((err) => {
        console.log("database is not conected ")
    })

//Read the file
const hotels = JSON.parse(fs.readFileSync('./data/hotels.json', 'utf-8'))

//Delete all the documents from the collection

const deleteDocuments = async () => {
    try {
        await Hotel.deleteMany({})
        console.log("Collection Data Deleted successfully")
    } catch (error) {
        console.log("Deleted fail")
    }
}


//Import all the data into collection

const importDocuments = async () => {
    try {
        await Hotel.create(hotels)
        console.log("Data are imported successfully")
    } catch (error) {
        console.log(error.message)
    }
    process.exit();
}


if (process.argv[2] === '--delete') {
    console.log("deleteDocuments")
    deleteDocuments()
}

if (process.argv[2] === '--import') {
    importDocuments()
}

console.log(process.argv)
