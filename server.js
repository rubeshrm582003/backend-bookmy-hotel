const mongoose = require('mongoose')
const app = require('./app')
const Hotel = require('./models/hotel')

// const dns = require('dns')
// dns.setServers(['8.8.8.8', '8.8.4.4']);

const connectionString = "mongodb+srv://rubeshrm:B8tzUOi8buyUa4km@cluster0.lmim0rx.mongodb.net/bookMyHotel?appName=Cluster0";
mongoose.connect(connectionString)
    .then((conn) => {
        console.log("Database connected")
    })
    .catch((err) => {
        console.log(err);
    })


const port = 3000;
app.listen(port, 'localhost', () => {
    console.log("Express js server started")
});

module.exports = app;
